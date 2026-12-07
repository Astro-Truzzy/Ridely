// BlogSection.tsx
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { blogPosts, formatPostDate, postPath } from "../Lib/blog";
import { Band, SectionHeading } from "./UI/rd";

const POSTS_PER_PAGE = 2;

const BlogSection = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(blogPosts.length / POSTS_PER_PAGE);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return blogPosts.slice(start, start + POSTS_PER_PAGE);
  }, [currentPage]);

  return (
    <Band id="Blogs" tone="paper" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="05"
            eyebrow="Journal"
            title="Notes from building the delivery network."
            intro="Stories, milestones, and moments from our journey building Nigeria's next-generation delivery platform."
          />

          <Link
            to="/blog"
            className="rd-btn rd-btn--secondary rd-btn--sm self-start md:self-auto"
          >
            All posts
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {paginatedPosts.map((post) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <Link
                to={postPath(post)}
                className="rd-card rd-card--lift flex h-full flex-col overflow-hidden"
              >
                <div className="relative overflow-hidden border-b border-line">
                  <img
                    src={post.image}
                    alt={post.title}
                    width={1200}
                    height={630}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="rd-eyebrow flex items-center gap-2">
                    <span>{formatPostDate(post.date)}</span>
                    <span aria-hidden="true" className="h-px w-3 bg-line-strong" />
                    <span>{post.author}</span>
                  </div>

                  <h3 className="rd-h3 mt-3 text-[1.15rem] text-ink transition-colors group-hover:text-blue">
                    {post.title}
                  </h3>
                  <p className="rd-body mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                    Read article
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {totalPages > 1 ? (
          <div className="mt-10 flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentPage(i + 1)}
                aria-label={`Page ${i + 1}`}
                aria-current={currentPage === i + 1 ? "page" : undefined}
                className={`rd-num h-8 w-8 rounded-full border text-sm font-medium transition-colors ${
                  currentPage === i + 1
                    ? "border-ink bg-ink text-on-ink"
                    : "border-line bg-card text-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </Band>
  );
};

export default BlogSection;
