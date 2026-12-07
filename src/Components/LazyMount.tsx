import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

type LazyMountProps = {
  children: ReactNode;
  rootMargin?: string;
  minHeight?: string | number;
  className?: string;
};

/**
 * Crawlers and prerenderers (Puppeteer, Googlebot, social unfurlers) never
 * scroll the page, so IntersectionObserver-gated content is invisible to them.
 * In that case render children immediately.
 */
function shouldBypassLazyMount(): boolean {
  if (typeof navigator === "undefined") return true;
  const ua = navigator.userAgent || "";
  return (
    navigator.webdriver === true ||
    /bot|crawler|spider|crawling|prerender|headless|facebookexternalhit|slack|twitterbot|linkedinbot|whatsapp/i.test(
      ua
    )
  );
}

export default function LazyMount({
  children,
  rootMargin = "200px",
  minHeight,
  className,
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(shouldBypassLazyMount);
  /* A link like /#testimonials points into gated content, so a deep link has to
     mount immediately — otherwise there is nothing at that anchor to scroll to. */
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) setVisible(true);
  }, [hash]);

  useEffect(() => {
    if (visible) return;

    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, visible]);

  return (
    <div
      ref={ref}
      className={className}
      style={minHeight !== undefined ? { minHeight } : undefined}
    >
      {visible ? children : null}
    </div>
  );
}
