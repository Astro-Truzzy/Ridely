import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import CtaBand from "../Components/Page/CtaBand";
import { pageMeta } from "../Lib/pages";
import { blogPosts, formatPostDate, postPath } from "../Lib/blog";
import { Seo, breadcrumbSchema, webPageSchema } from "../Lib/seo";

const PATH = "/blog";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Blog", path: PATH },
];

export default function BlogIndex() {
  const [activeTag, setActiveTag] = useState<string>("All");

  const tags = useMemo(() => {
    const set = new Set<string>();
    blogPosts.forEach((post) => post.tags.forEach((tag) => set.add(tag)));
    return ["All", ...Array.from(set)];
  }, []);

  const posts = useMemo(
    () =>
      activeTag === "All"
        ? blogPosts
        : blogPosts.filter((post) => post.tags.includes(activeTag)),
    [activeTag],
  );

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={PATH}
        jsonLd={[
          webPageSchema({ path: PATH, title: meta.title, description: meta.description }),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="Blog"
        title={
          <>
            Notes from <span className="text-muted">the Ridely team</span>
          </>
        }
        intro={
          <p>
            Company milestones, product thinking and practical guides to sending
            parcels around Port Harcourt. We publish when there is something worth
            saying, not on a schedule.
          </p>
        }
        crumbs={crumbs}
      />

      <PageSection>
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter posts by topic"
        >
          {tags.map((tag) => {
            const isActive = tag === activeTag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                aria-pressed={isActive}
                className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-ink bg-ink text-on-ink"
                    : "border-line bg-card text-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {posts.length === 0 ? (
          <p className="text-sm text-muted">
            No posts tagged “{activeTag}” yet.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rd-card rd-card--lift group flex flex-col overflow-hidden"
              >
                <Link
                  to={postPath(post)}
                  className="block overflow-hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img
                    src={post.image}
                    alt=""
                    width={1200}
                    height={630}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-grow flex-col p-6">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-blue-tint px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-blue"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="rd-h3 mt-3 text-xl text-ink transition-colors group-hover:text-blue">
                    <Link to={postPath(post)}>{post.title}</Link>
                  </h2>
                  <p className="rd-body mt-3 flex-grow text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex justify-between border-t border-line pt-4 text-sm text-muted">
                    <span>By {post.author}</span>
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  </div>
                  <Link
                    to={postPath(post)}
                    className="rd-link mt-4 inline-flex items-center gap-1 text-sm font-semibold"
                  >
                    Read more →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </PageSection>

      <CtaBand
        title="Be first in Port Harcourt"
        copy="Launch updates, coverage and early access go out to the waitlist before they appear on the site."
        actionLabel="Join the waitlist"
        secondary={{ label: "How it works", to: "/how-it-works" }}
      />
    </>
  );
}