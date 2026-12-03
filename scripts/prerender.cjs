/* eslint-disable no-console */
/**
 * Post-build prerender.
 *
 * The marketing site is a client-side React app, so `dist/index.html` ships an
 * empty <div id="root">. Google *can* render JS, but it is slow and best-effort,
 * and every social/link-preview crawler (WhatsApp, LinkedIn, X, Facebook) does
 * not run JS at all. This step loads each public route in headless Chrome after
 * the Vite build and writes the fully-rendered HTML to dist/<route>/index.html,
 * so every route returns real, indexable markup with its own title/description.
 *
 * Puppeteer is optional: if it is not installed the script logs a warning and
 * leaves the SPA build untouched instead of failing the deploy.
 */
const fs = require("fs");
const http = require("http");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const PORT = 4179;
const ORIGIN = `http://127.0.0.1:${PORT}`;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function readRoutes() {
  const blogFile = path.join(ROOT, "src", "content", "blog.json");
  const { posts } = JSON.parse(fs.readFileSync(blogFile, "utf8"));
  return [
    "/",
    "/privacy-policy",
    ...posts.map((post) => `/blog/${post.slug}`),
  ];
}

function startServer() {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    let filePath = path.join(DIST, urlPath);

    // Prevent path traversal outside dist/
    if (!filePath.startsWith(DIST)) {
      res.statusCode = 403;
      return res.end("Forbidden");
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    // SPA fallback: unknown paths are handled by the client router.
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      filePath = path.join(DIST, "index.html");
    }

    const ext = path.extname(filePath).toLowerCase();
    res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(PORT, "127.0.0.1", () => resolve(server));
  });
}

function loadPuppeteer() {
  try {
    return require("puppeteer");
  } catch {
    try {
      return require("puppeteer-core");
    } catch {
      return null;
    }
  }
}

async function main() {
  if (!fs.existsSync(DIST)) {
    console.warn("[prerender] dist/ not found — run `vite build` first. Skipping.");
    return;
  }

  const puppeteer = loadPuppeteer();
  if (!puppeteer) {
    console.warn(
      "[prerender] puppeteer is not installed — skipping prerender.\n" +
        "            Run `npm i -D puppeteer` to enable static HTML for every route."
    );
    return;
  }

  const routes = readRoutes();
  const server = await startServer();
  const executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      executablePath: executablePath || undefined,
      args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
    });
  } catch (error) {
    server.close();
    console.warn(
      `[prerender] could not launch Chrome (${error.message}). Skipping prerender.`
    );
    return;
  }

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // Don't let analytics or third-party calls stall the prerender.
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    const url = request.url();
    const isThirdParty =
      !url.startsWith(ORIGIN) &&
      !url.startsWith("data:") &&
      !url.startsWith("blob:");
    if (isThirdParty) request.abort();
    else request.continue();
  });

  let written = 0;

  for (const route of routes) {
    try {
      await page.goto(`${ORIGIN}${route}`, {
        waitUntil: "networkidle0",
        timeout: 45000,
      });

      await page.waitForFunction(
        () => {
          const root = document.querySelector("#root");
          return !!root && root.children.length > 0;
        },
        { timeout: 20000 }
      );

      // Scroll through the page so scroll-triggered animations and any
      // intersection-based content are in their final state, then return.
      await page.evaluate(async () => {
        await new Promise((resolve) => {
          let y = 0;
          const step = 600;
          const timer = setInterval(() => {
            window.scrollBy(0, step);
            y += step;
            if (y >= document.body.scrollHeight) {
              clearInterval(timer);
              resolve();
            }
          }, 60);
        });
        window.scrollTo(0, 0);
      });

      // Let React commit effect-driven updates (helmet tags, animations).
      await new Promise((resolve) => setTimeout(resolve, 800));

      const html = await page.content();
      const outDir =
        route === "/"
          ? DIST
          : path.join(DIST, route.replace(/^\/+/, "").replace(/\/+$/, ""));
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
      written += 1;
      console.log(`[prerender] ${route} -> ${path.relative(ROOT, outDir)}/index.html`);
    } catch (error) {
      console.warn(`[prerender] ${route} failed: ${error.message}`);
    }
  }

  await browser.close();
  server.close();
  console.log(`[prerender] done — ${written}/${routes.length} routes written.`);
}

main().catch((error) => {
  console.error("[prerender] unexpected error:", error);
  process.exitCode = 0; // never block a deploy on prerender
});
