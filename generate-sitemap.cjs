// Builds public/sitemap.xml from the route manifest and the blog data.
// Run automatically by `npm run prebuild`.
const { SitemapStream, streamToPromise } = require("sitemap");
const { readFileSync, writeFileSync } = require("fs");
const { join } = require("path");

const SITE_URL = "https://www.ridelyweb.com";
const ROOT = __dirname;
const OUT_FILE = join(ROOT, "public", "sitemap.xml");

const { pages } = JSON.parse(
  readFileSync(join(ROOT, "src", "content", "site-pages.json"), "utf8"),
);
const { posts } = JSON.parse(
  readFileSync(join(ROOT, "src", "content", "blog.json"), "utf8"),
);

const today = new Date().toISOString().slice(0, 10);

(async () => {
  const sitemap = new SitemapStream({ hostname: SITE_URL });

  for (const page of pages) {
    sitemap.write({
      url: page.path,
      changefreq: page.changefreq,
      priority: page.priority,
      lastmod: today,
    });
  }

  for (const post of posts) {
    sitemap.write({
      url: `/blog/${post.slug}`,
      changefreq: "monthly",
      priority: 0.6,
      lastmod: post.date,
      img: [
        {
          url: `${SITE_URL}${post.image}`,
          title: post.title,
          caption: post.excerpt,
        },
      ],
    });
  }

  sitemap.end();

  const xml = (await streamToPromise(sitemap)).toString();
  writeFileSync(OUT_FILE, xml, "utf8");
  console.log(
    `[sitemap] wrote ${pages.length + posts.length} URLs to public/sitemap.xml`
  );
})();
