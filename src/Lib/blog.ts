import blogData from "../content/blog.json";

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  /** ISO date, e.g. "2025-05-10" */
  date: string;
  image: string;
  tags: string[];
}

export const blogPosts = blogData.posts as BlogPost[];

/** Look a post up by SEO slug, or by its legacy numeric id (/blog/1). */
export function findPost(param: string | undefined): BlogPost | undefined {
  if (!param) return undefined;
  return (
    blogPosts.find((p) => p.slug === param) ??
    blogPosts.find((p) => String(p.id) === param)
  );
}

/** The canonical, keyword-bearing path for a post. */
export function postPath(post: BlogPost): string {
  return `/blog/${post.slug}`;
}

export function formatPostDate(iso: string): string {
  // Parse as UTC so the build machine's timezone can't shift the day back.
  const date = new Date(`${iso}T00:00:00Z`);
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
