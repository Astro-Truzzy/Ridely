/* eslint-disable no-console */
/**
 * Pre-build assets that must exist in public/ but are not hand-drawn:
 *   1. ridely-logo.png — referenced by Organization structured data.
 *   2. og-image.jpg    — 1200x630 social card referenced by og:image.
 *
 * Runs from `prebuild`. Every step is best-effort: a missing source file or a
 * missing `sharp` never fails the build.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

function copyLogo() {
  const candidates = [
    "src/assets/Images/ridely-logo-large.png",
    "src/assets/Images/ridely-logo-large-removebg-preview.png",
  ];
  const destination = path.join(PUBLIC, "ridely-logo.png");
  if (fs.existsSync(destination)) return;

  const source = candidates
    .map((relative) => path.join(ROOT, relative))
    .find((absolute) => fs.existsSync(absolute));

  if (!source) {
    console.warn("[build-assets] logo source not found — skipping.");
    return;
  }

  fs.copyFileSync(source, destination);
  console.log("[build-assets] copied ridely-logo.png");
}

function ogImageSvg() {
  // A simple, on-brand card. Rendered to JPEG below so link previews work
  // everywhere (some unfurlers still reject SVG).
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0a0a0f"/>
      <stop offset="100%" stop-color="#12183a"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#175aff"/>
      <stop offset="100%" stop-color="#4d7dff"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1010" cy="140" r="220" fill="#175aff" opacity="0.16"/>
  <circle cx="120" cy="560" r="180" fill="#4d7dff" opacity="0.12"/>
  <rect x="80" y="120" width="72" height="8" rx="4" fill="url(#accent)"/>
  <text x="80" y="230" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="84" font-weight="700" fill="#ffffff">Ridely</text>
  <text x="80" y="310" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="42" font-weight="600" fill="#c9d3ff">Fast, reliable, trackable delivery</text>
  <text x="80" y="392" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#a0a0b0">Send parcels with live rider tracking across Nigeria.</text>
  <g transform="translate(80, 460)">
    <rect width="250" height="64" rx="32" fill="url(#accent)"/>
    <text x="125" y="42" text-anchor="middle" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="26" font-weight="600" fill="#ffffff">ridelyweb.com</text>
  </g>
</svg>`;
}

async function buildOgImage() {
  const destination = path.join(PUBLIC, "og-image.jpg");
  if (fs.existsSync(destination)) {
    console.log("[build-assets] og-image.jpg already exists — leaving it alone.");
    return;
  }

  let sharp;
  try {
    sharp = require("sharp");
  } catch {
    console.warn(
      "[build-assets] sharp not installed — skipping og-image generation.\n" +
        "               Run `npm i -D sharp` or add a 1200x630 public/og-image.jpg manually."
    );
    return;
  }

  try {
    await sharp(Buffer.from(ogImageSvg()))
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(destination);
    console.log("[build-assets] generated og-image.jpg (1200x630)");
  } catch (error) {
    console.warn(`[build-assets] og-image generation failed: ${error.message}`);
  }
}

(async () => {
  copyLogo();
  await buildOgImage();
})();
