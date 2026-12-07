import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * The site is a single-page app, so navigating to /pricing from halfway down
 * the homepage would otherwise land the reader in the middle of the new page.
 * Reset to the top on every path change, and honour in-page anchors
 * (e.g. /pricing#payments) once the target section has rendered.
 */
export default function RouteScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // The target may still be inside a lazy chunk, so retry briefly instead of
      // giving up (and dumping the reader at the top) on the first attempt.
      let attempts = 0;
      let cancelled = false;

      const tryScroll = () => {
        if (cancelled) return;
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        attempts += 1;
        if (attempts >= 8) {
          window.scrollTo(0, 0);
          return;
        }
        window.setTimeout(tryScroll, 100);
      };

      const timer = window.setTimeout(tryScroll, 80);

      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    }

    // CSS sets scroll-behavior: smooth globally; suppress it for the jump.
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    const frame = window.requestAnimationFrame(() => {
      root.style.scrollBehavior = previous;
    });

    return () => {
      window.cancelAnimationFrame(frame);
      root.style.scrollBehavior = previous;
    };
  }, [pathname, hash]);

  return null;
}
