/* eslint-disable no-console */
/**
 * Per-route static HTML, without a browser.
 *
 * Vite emits a single dist/index.html for every URL, so `/blog/foo` and
 * `/privacy-policy` were served with the homepage <title>, description and
 * canonical. That is the classic SPA indexation trap: every URL looks like a
 * duplicate of `/`.
 *
 * This step reads the built dist/index.html, rewrites the head tags for each
 * public route, and writes dist/<route>/index.html. Vercel serves those static
 * files before falling back to the SPA rewrite.
 *
 * The <div id="root"> stays empty, so the app still renders client-side — but
 * crawlers that do not execute JS now get the correct title, description,
 * canonical, Open Graph tags and a real <noscript> summary per URL.
 *
 * If scripts/prerender.cjs has already written full HTML for a route (that
 * needs `puppeteer`), this script leaves that file untouched.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const SITE_URL = "https://www.ridelyweb.com";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relativePath), "utf8"));
}

function buildRoutes() {
  const { posts } = readJson("src/content/blog.json");

  return [
    {
      path: "/",
      title: "Ridely — Package Delivery & Rider Tracking in Nigeria",
      description:
        "Send documents, food and parcels across Benin City, Lagos and Abuja with verified riders and live GPS tracking. Transparent pricing, 30-minute deliveries.",
    },
    {
      path: "/privacy-policy",
      title: "Privacy Policy | Ridely Package Delivery",
      description:
        "How Ridely collects, uses, and protects your personal data — including location data used for live delivery tracking.",
    },
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      title: `${post.title} | Ridely Blog`,
      description: post.excerpt,
      image: post.image,
      ogType: "article",
      noscriptTitle: post.title,
      noscriptBody: post.content,
    })),
  ];
}

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    return html;
  }
  return html.replace(pattern, replacement);
}

function render(html, route) {
  const canonical = `${SITE_URL}${route.path}`;
  const socialImage = `${SITE_URL}${route.image || "/og-image.jpg"}`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);

  let out = html;

  out = replaceTag(out, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);

  out = replaceTag(
    out,
    /<meta\s+name="description"[\s\S]*?\/?>/,
    `<meta name="description" content="${description}" />`
  );

  out = replaceTag(
    out,
    /<link\s+rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${canonical}" />`
  );

  out = replaceTag(
    out,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${route.ogType || "website"}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:url"[^>]*>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:title"[\s\S]*?\/?>/,
    `<meta property="og:title" content="${title}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:description"[\s\S]*?\/?>/,
    `<meta property="og:description" content="${description}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${socialImage}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
    `<meta property="og:image:alt" content="${title}" />`
  );

  out = replaceTag(
    out,
    /<meta\s+name="twitter:title"[\s\S]*?\/?>/,
    `<meta name="twitter:title" content="${title}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:description"[\s\S]*?\/?>/,
    `<meta name="twitter:description" content="${description}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${socialImage}" />`
  );

  const noscriptHeading = escapeHtml(route.noscriptTitle || route.title);
  const noscriptText = escapeHtml(
    (route.noscriptBody || route.description).slice(0, 1200)
  );

  out = replaceTag(
    out,
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>
      <div style="max-width: 720px; margin: 0 auto; padding: 40px 20px; font-family: system-ui, sans-serif; color: #111">
        <h1>${noscriptHeading}</h1>
        <p>${noscriptText}</p>
        <p>
          Ridely — fast, trackable package delivery across Nigeria. Enable JavaScript
          to use the app, or reach us at
          <a href="mailto:Ridely.inc@gmail.com">Ridely.inc@gmail.com</a>.
        </p>
      </div>
    </noscript>`
  );

  return out;
}

function main() {
  const shellPath = path.join(DIST, "index.html");
  if (!fs.existsSync(shellPath)) {
    console.warn("[route-html] dist/index.html not found — run `vite build` first.");
    return;
  }

  const shell = fs.readFileSync(shellPath, "utf8");
  let written = 0;

  for (const route of buildRoutes()) {
    if (route.path === "/") continue; // the Vite shell already targets "/"

    const outDir = path.join(DIST, route.path.replace(/^\/+/, ""));
    const outFile = path.join(outDir, "index.html");

    if (fs.existsSync(outFile)) {
      console.log(`[route-html] keep ${route.path} (already prerendered)`);
      continue;
    }

    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(outFile, render(shell, route), "utf8");
    written += 1;
    console.log(`[route-html] wrote ${route.path}/index.html`);
  }

  console.log(`[route-html] done — ${written} route shell(s) written.`);
}

main();
