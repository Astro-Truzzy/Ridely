import sitePages from "../content/site-pages.json";

export interface SitePage {
  path: string;
  title: string;
  description: string;
  summary: string;
  changefreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
}

const pages = (sitePages as { pages: SitePage[] }).pages;

/**
 * Metadata for a public route. The manifest in src/content/site-pages.json is
 * the single source of truth — the sitemap, the static route shells and the
 * prerender step all read the same file, so a page's <title> can never drift
 * from what the crawler sees.
 */
export function pageMeta(path: string): SitePage {
  const page = pages.find((entry) => entry.path === path);
  if (!page) {
    throw new Error(
      `[pages] No entry for "${path}" in src/content/site-pages.json`,
    );
  }
  return page;
}

/** Paths that should get a static shell / prerender pass. */
export const publicPaths = pages.map((page) => page.path);
