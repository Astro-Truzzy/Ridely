/* eslint-disable no-console */
/**
 * One-off image compression pass.
 *
 * The Vite build currently ships ~30 MB of images (several single JPEGs are
 * 2 MB+), which wrecks LCP and mobile Core Web Vitals. This script re-encodes
 * oversized JPEG/PNG assets in place at a sane resolution, keeping the same
 * filenames so no imports change.
 *
 * It is intentionally NOT wired into `prebuild` — run it once, review the
 * results, and commit. Every file is tracked by git, so `git checkout -- <file>`
 * restores the original.
 *
 *   node scripts/optimize-images.cjs            # files over 200 KB
 *   node scripts/optimize-images.cjs --max=1600 # custom max width
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const TARGET_DIRS = [
  path.join(ROOT, "src", "assets"),
  path.join(ROOT, "public", "images"),
];
const MIN_BYTES = 200 * 1024;
const MAX_WIDTH = Number(
  (process.argv.find((a) => a.startsWith("--max=")) || "--max=1600").split("=")[1]
);

let sharp;
try {
  sharp = require("sharp");
} catch {
  console.error(
    "[images] sharp is required for this script: npm i -D sharp"
  );
  process.exit(0);
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    if (!/\.(jpe?g|png)$/i.test(entry.name)) return [];
    return [full];
  });
}

function formatKb(bytes) {
  return `${Math.round(bytes / 1024)} KB`;
}

(async () => {
  const files = TARGET_DIRS.flatMap(walk);
  let saved = 0;

  for (const file of files) {
    const before = fs.statSync(file).size;
    if (before < MIN_BYTES) continue;

    try {
      const image = sharp(file, { failOn: "none" });
      const meta = await image.metadata();
      const needsResize = (meta.width || 0) > MAX_WIDTH;

      let pipeline = image;
      if (needsResize) {
        pipeline = pipeline.resize({
          width: MAX_WIDTH,
          withoutEnlargement: true,
        });
      }

      const ext = path.extname(file).toLowerCase();
      const buffer =
        ext === ".png"
          ? await pipeline.png({ compressionLevel: 9, palette: true }).toBuffer()
          : await pipeline.jpeg({ quality: 80, mozjpeg: true }).toBuffer();

      if (buffer.length >= before) {
        console.log(`[images] keep  ${formatKb(before)}  ${path.relative(ROOT, file)}`);
        continue;
      }

      fs.writeFileSync(file, buffer);
      saved += before - buffer.length;
      console.log(
        `[images] ${formatKb(before)} -> ${formatKb(buffer.length)}  ${path.relative(ROOT, file)}`
      );
    } catch (error) {
      console.warn(`[images] skipped ${path.relative(ROOT, file)}: ${error.message}`);
    }
  }

  console.log(`[images] total saved: ${(saved / 1024 / 1024).toFixed(1)} MB`);
})();
