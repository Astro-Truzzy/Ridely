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

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = findPost(id);

  const [comments, setComments] = useState<{ name: string; comment: string }[]>(
    []
  );
  const [commentInput, setCommentInput] = useState({ name: "", comment: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Fake loading delay
    const timeout = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timeout);
  }, [id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (!post) {
    return (
      <>
        <Seo
          title="Post Not Found | Ridely Blog"
          description="The article you are looking for does not exist."
          noindex
        />
        <div
          className="p-10 text-center min-h-[60vh] flex flex-col items-center justify-center"
          style={{ background: "#0a0a0f", color: "#ffffff" }}
        >
          <h2 className="text-2xl font-bold mb-4">Post Not Found</h2>
          <p className="mb-6" style={{ color: "#a0a0b0" }}>
            Sorry, the blog post you are looking for does not exist.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="gradient-blue px-6 py-3 rounded-full font-semibold"
          >
            Back to Home
          </button>
        </div>
      </>
    );
  }

  if (loading) {
    return (
      <div
        className="flex items-center justify-center h-[60vh]"
        style={{ background: "#0a0a0f" }}
      >
        <div
          className="animate-spin rounded-full h-12 w-12 border-t-4 border-opacity-50"
          style={{ borderColor: "#175aff", borderTopColor: "transparent" }}
        />
      </div>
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
      (p) => p.id !== post.id && p.tags?.some((tag) => post.tags?.includes(tag))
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
      <div style={{ background: "#0a0a0f" }} className="min-h-screen py-10 px-4">
      <motion.section
        className="max-w-4xl mx-auto p-6 md:p-10 glass-card rounded-2xl my-6"
        style={{ border: "1px solid rgba(255,255,255,0.08)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <img
          src={post.image}
          alt={post.title}
          width={1200}
          height={630}
          className="w-full h-64 md:h-96 object-cover rounded-xl mb-8"
        />
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {post.title}
        </h1>
        <div
          className="text-sm mb-8 flex flex-col md:flex-row md:justify-between gap-1"
          style={{ color: "#a0a0b0" }}
        >
          <span>By {post.author}</span>
          <span>
            <time dateTime={post.date}>{displayDate}</time>
          </span>
        </div>
        <article
          className="whitespace-pre-line leading-relaxed mb-10 text-base md:text-lg"
          style={{ color: "#d0d0dc" }}
        >
          {post.content}
        </article>

        {/* Pagination - Next/Previous */}
        <div className="flex justify-between mt-10 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {prevPost && (
            <Link
              to={postPath(prevPost)}
              className="font-medium transition-colors hover:text-[#4d7dff]"
              style={{ color: "#175aff" }}
            >
              ← Previous Post
            </Link>
          )}
          {nextPost && (
            <Link
              to={postPath(nextPost)}
              className="font-medium ml-auto transition-colors hover:text-[#4d7dff]"
              style={{ color: "#175aff" }}
            >
              Next Post →
            </Link>
          )}
        </div>

        {/* Social Sharing */}
        <div className="mb-10 mt-8 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <h3 className="text-lg font-semibold mb-4 text-white">Share this article</h3>
          <div className="flex flex-wrap gap-4">
            <a
              href={createShareUrl("twitter", currentUrl, post.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition flex items-center gap-2 hover:text-white"
              style={{ color: "#a0a0b0" }}
            >
              <FaXTwitter className="text-xl" />
              <span>X (Twitter)</span>
            </a>

            <a
              href={createShareUrl("linkedin", currentUrl, post.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition flex items-center gap-2 hover:text-white"
              style={{ color: "#a0a0b0" }}
            >
              <FaLinkedin className="text-xl" />
              <span>LinkedIn</span>
            </a>

            <a
              href={createShareUrl("facebook", currentUrl, post.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition flex items-center gap-2 hover:text-white"
              style={{ color: "#a0a0b0" }}
            >
              <FaFacebookSquare className="text-xl" />
              <span>Facebook</span>
            </a>
          </div>
        </div>

        {/* Comments */}
        <section className="mb-10 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <h3 className="text-xl font-semibold mb-4 text-white">Comments</h3>

          <form onSubmit={handleCommentSubmit} className="mb-6 space-y-3">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#175aff]"
              style={{
                background: "#1a1a2e",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#ffffff",
              }}
              value={commentInput.name}
              onChange={(e) =>
                setCommentInput({ ...commentInput, name: e.target.value })
              }
              required
            />
            <textarea
              placeholder="Your Comment"
              className="w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#175aff]"
              style={{
                background: "#1a1a2e",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#ffffff",
              }}
              rows={3}
              value={commentInput.comment}
              onChange={(e) =>
                setCommentInput({ ...commentInput, comment: e.target.value })
              }
              required
            />
            <button
              type="submit"
              className="gradient-blue px-5 py-2.5 rounded-full font-semibold"
            >
              Submit Comment
            </button>
          </form>

          <div>
            {comments.length === 0 ? (
              <p style={{ color: "#a0a0b0" }}>
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((c, i) => (
                <div
                  key={i}
                  className="mb-4 pb-4"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <p className="font-semibold text-white">{c.name}</p>
                  <p className="whitespace-pre-line mt-1" style={{ color: "#a0a0b0" }}>
                    {c.comment}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mb-6 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <h3 className="text-2xl font-semibold mb-6 text-white">Related Posts</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <motion.div
                  key={related.id}
                  whileHover={{ scale: 1.02 }}
                  className="rounded-xl overflow-hidden transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <Link to={postPath(related)}>
                    <img
                      src={related.image}
                      alt={related.title}
                      width={600}
                      height={315}
                      loading="lazy"
                      className="mb-0 h-40 object-cover w-full"
                    />
                    <div className="p-4">
                      <h4 className="text-lg font-bold text-white">{related.title}</h4>
                      <p className="text-sm mt-1" style={{ color: "#a0a0b0" }}>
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
