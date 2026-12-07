import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

/* ---------------------------------------------------------------------------
   Reveal — scroll-in transition driven by CSS classes, one observer per node.
   Falls back to visible immediately when the reader prefers reduced motion.
   --------------------------------------------------------------------------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`rd-reveal ${className}`}
      style={{ "--rd-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Band — a full-bleed section that blends into its neighbours. Tone picks the
   surface ramp; texture adds the non-flat backdrop layer.
   --------------------------------------------------------------------------- */
export type BandTone = "paper" | "tint" | "deep" | "ink";
export type BandTexture =
  | "dots"
  | "iso"
  | "grid"
  | "hatch"
  | "wash"
  | "ink-dots"
  | "none";

export function Band({
  id,
  tone = "paper",
  texture = "none",
  seam = false,
  className = "",
  innerClassName = "",
  children,
}: {
  id?: string;
  tone?: BandTone;
  texture?: BandTexture;
  seam?: boolean;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`rd-band rd-band--${tone} ${seam ? "rd-seam" : ""} ${className}`}
    >
      {texture !== "none" ? (
        <div aria-hidden="true" className={`rd-tex rd-tex--${texture}`} />
      ) : null}
      <div className={`relative z-1 ${innerClassName}`}>{children}</div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
   Eyebrow — small label with an index number, used above every section title.
   --------------------------------------------------------------------------- */
export function Eyebrow({
  index,
  children,
  tone = "ink",
  className = "",
}: {
  index?: string;
  children: ReactNode;
  tone?: "ink" | "onink";
  className?: string;
}) {
  return (
    <p
      className={`rd-eyebrow flex items-center gap-2.5 ${
        tone === "onink" ? "text-on-ink-muted" : ""
      } ${className}`}
    >
      {index ? (
        <span
          className={`rd-num ${tone === "onink" ? "text-on-ink-muted" : "text-muted-2"}`}
        >
          {index}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className="h-px w-6"
        style={{
          background: tone === "onink" ? "rgba(255,255,255,0.25)" : "var(--line-strong)",
        }}
      />
      {children}
    </p>
  );
}

/* ---------------------------------------------------------------------------
   SectionHeading — title + intro pair on the shared type scale.
   --------------------------------------------------------------------------- */
export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  tone = "ink",
  align = "left",
  className = "",
}: {
  index?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "ink" | "onink";
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow ? (
        <Eyebrow
          index={index}
          tone={tone}
          className={centered ? "justify-center" : ""}
        >
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2
        className={`rd-h2 mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] ${
          tone === "onink" ? "text-on-ink" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`rd-body mt-4 text-base sm:text-lg ${
            tone === "onink" ? "text-on-ink-muted" : "text-muted"
          } ${centered ? "mx-auto" : ""}`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
