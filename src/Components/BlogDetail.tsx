// BlogDetail.tsx
import { useEffect, useState, type FormEvent } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";
import { blogPosts, findPost, formatPostDate, postPath } from "../Lib/blog";
import { SITE_URL } from "../Lib/site";
import { Seo, articleSchema, breadcrumbSchema } from "../Lib/seo";

// Helper function to create share URLs
const createShareUrl = (platform: string, url: string, title: string) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  switch (platform) {
    case "twitter":
      return `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    default:
      return "#";
  }
};

const field =
  "rd-inset w-full px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted-2 focus:border-blue-line focus:ring-2 focus:ring-blue/15";

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = findPost(id);

  const [comments, setComments] = useState<{ name: string; comment: string }[]>(
    [],
  );
  const [commentInput, setCommentInput] = useState({ name: "", comment: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!post) {
    return (
      <>
        <Seo
          title="Post Not Found | Ridely Blog"
          description="The article you are looking for does not exist."
          noindex
        />
        <div className="rd-band rd-band--paper flex min-h-[60vh] flex-col items-center justify-center p-10 text-center">
          <h2 className="rd-display text-2xl text-ink">Post Not Found</h2>
          <p className="rd-body mb-6 mt-3 text-muted">
            Sorry, the blog post you are looking for does not exist.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="rd-btn rd-btn--primary"
          >
            Back to Home
          </button>
        </div>
      </>
    );
  }

  const postIndex = blogPosts.findIndex((p) => p.id === post.id);
  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : undefined;
  const nextPost =
    postIndex >= 0 && postIndex < blogPosts.length - 1
      ? blogPosts[postIndex + 1]
      : undefined;

  // Related posts (exclude current post, show max 2)
  const relatedPosts = blogPosts
    .filter(
      (p) => p.id !== post.id && p.tags?.some((tag) => post.tags?.includes(tag)),
    )
    .slice(0, 2);

  const canonicalPath = postPath(post);
  const currentUrl = `${SITE_URL}${canonicalPath}`;
  const displayDate = formatPostDate(post.date);

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (commentInput.name.trim() && commentInput.comment.trim()) {
      setComments([...comments, { ...commentInput }]);
      setCommentInput({ name: "", comment: "" });
    }
  };

  return (
    <>
      <Seo
        title={`${post.title} | Ridely Blog`}
        description={post.excerpt}
        path={canonicalPath}
        image={post.image}
        type="article"
        publishedTime={post.date}
        modifiedTime={post.date}
        author={post.author}
        jsonLd={[
          articleSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/#Blogs" },
            { name: post.title, path: canonicalPath },
          ]),
        ]}
      />
      <div className="rd-band rd-band--paper min-h-screen px-4 py-10">
        <motion.section
          className="rd-panel mx-auto my-6 max-w-4xl p-6 md:p-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={post.image}
            alt={post.title}
            width={1200}
            height={630}
            className="mb-8 h-64 w-full rounded-[14px] object-cover md:h-96"
          />
          <h1 className="rd-display mb-4 text-3xl text-ink md:text-4xl">
            {post.title}
          </h1>
          <div className="rd-eyebrow mb-8 flex flex-col gap-1 md:flex-row md:justify-between">
            <span>By {post.author}</span>
            <span>
              <time dateTime={post.date}>{displayDate}</time>
            </span>
          </div>
          <article className="rd-body mb-10 whitespace-pre-line text-base leading-relaxed text-ink-2 md:text-lg">
            {post.content}
          </article>

          {/* Pagination - Next/Previous */}
          <div
            className="mt-10 flex justify-between pt-6"
            style={{ borderTop: "1px solid var(--line)" }}
          >
            {prevPost && (
              <Link
                to={postPath(prevPost)}
                className="rd-link text-sm font-medium"
              >
                ← Previous Post
              </Link>
            )}
            {nextPost && (
              <Link
                to={postPath(nextPost)}
                className="rd-link ml-auto text-sm font-medium"
              >
                Next Post →
              </Link>
            )}
          </div>

          {/* Social Sharing */}
          <div className="mb-10 mt-8 pt-8" style={{ borderTop: "1px solid var(--line)" }}>
            <h3 className="rd-h3 mb-4 text-lg text-ink">Share this article</h3>
            <div className="flex flex-wrap gap-4">
              <a
                href={createShareUrl("twitter", currentUrl, post.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
              >
                <FaXTwitter className="text-xl" />
                <span>X (Twitter)</span>
              </a>

              <a
                href={createShareUrl("linkedin", currentUrl, post.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
              >
                <FaLinkedin className="text-xl" />
                <span>LinkedIn</span>
              </a>

              <a
                href={createShareUrl("facebook", currentUrl, post.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
              >
                <FaFacebookSquare className="text-xl" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Comments */}
          <section
            className="mb-10 pt-8"
            style={{ borderTop: "1px solid var(--line)" }}
          >
            <h3 className="rd-h3 mb-4 text-xl text-ink">Comments</h3>

            <form onSubmit={handleCommentSubmit} className="mb-6 space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                className={field}
                value={commentInput.name}
                onChange={(e) =>
                  setCommentInput({ ...commentInput, name: e.target.value })
                }
                required
              />
              <textarea
                placeholder="Your Comment"
                className={`${field} resize-none`}
                rows={3}
                value={commentInput.comment}
                onChange={(e) =>
                  setCommentInput({ ...commentInput, comment: e.target.value })
                }
                required
              />
              <button type="submit" className="rd-btn rd-btn--primary rd-btn--sm">
                Submit Comment
              </button>
            </form>

            <div>
              {comments.length === 0 ? (
                <p className="text-sm text-muted">
                  No comments yet. Be the first to comment!
                </p>
              ) : (
                comments.map((c, i) => (
                  <div
                    key={i}
                    className="mb-4 border-b border-line pb-4"
                  >
                    <p className="rd-h3 text-sm text-ink">{c.name}</p>
                    <p className="rd-body mt-1 whitespace-pre-line text-sm text-muted">
                      {c.comment}
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section
              className="mb-6 pt-8"
              style={{ borderTop: "1px solid var(--line)" }}
            >
              <h3 className="rd-h3 mb-6 text-2xl text-ink">Related Posts</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {relatedPosts.map((related) => (
                  <motion.div
                    key={related.id}
                    whileHover={{ y: -2 }}
                    className="rd-card rd-card--lift overflow-hidden"
                  >
                    <Link to={postPath(related)}>
                      <img
                        src={related.image}
                        alt={related.title}
                        width={600}
                        height={315}
                        loading="lazy"
                        className="mb-0 h-40 w-full object-cover"
                      />
                      <div className="p-4">
                        <h4 className="rd-h3 text-lg text-ink">{related.title}</h4>
                        <p className="rd-body mt-1 text-sm text-muted">
                          {formatPostDate(related.date)}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </section>
          )}
        </motion.section>
      </div>
    </>
  );
};

export default BlogDetail;