// Builds public/sitemap.xml from the real page list.
// Run automatically by `npm run build` (postbuild).
const { SitemapStream, streamToPromise } = require("sitemap");
const { readFileSync, writeFileSync } = require("fs");
const { join } = require("path");

const SITE_URL = "https://www.ridelyweb.com";
const OUT_FILE = join(__dirname, "public", "sitemap.xml");

const blogPath = join(__dirname, "src", "content", "blog.json");
const { posts } = JSON.parse(readFileSync(blogPath, "utf8"));
const today = new Date().toISOString().slice(0, 10);

(async () => {
  const sitemap = new SitemapStream({ hostname: SITE_URL });

  sitemap.write({
    url: "/",
    changefreq: "weekly",
    priority: 1.0,
    lastmod: today,
  });

  sitemap.write({
    url: "/privacy-policy",
    changefreq: "yearly",
    priority: 0.3,
    lastmod: today,
  });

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
    `[sitemap] wrote ${posts.length + 2} URLs to public/sitemap.xml`
  );
})();
