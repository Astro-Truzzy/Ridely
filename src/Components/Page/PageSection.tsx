import type { ReactNode } from "react";

type Tone = "paper" | "tint" | "deep" | "ink" | "dark" | "raised";

const TONE_MAP: Record<Tone, "paper" | "tint" | "deep" | "ink"> = {
  paper: "paper",
  tint: "tint",
  deep: "deep",
  ink: "ink",
  dark: "paper",
  raised: "tint",
};

interface PageSectionProps {
  id?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  /**
   * `paper` sits directly on the canvas, `tint` and `deep` are progressively
   * recessed bands, `ink` is the dark closing band. `dark` / `raised` are kept
   * as aliases so callers written against the old palette keep working.
   */
  tone?: Tone;
  centered?: boolean;
  className?: string;
}

export default function PageSection({
  id,
  title,
  intro,
  children,
  tone = "paper",
  centered = false,
  className = "",
}: PageSectionProps) {
  const resolved = TONE_MAP[tone];
  const onInk = resolved === "ink";

  return (
    <section
      id={id}
      className={`rd-band rd-band--${resolved} scroll-mt-28 px-6 py-14 md:py-20 ${className}`}
    >
      <div className="relative z-1 mx-auto max-w-5xl">
        {title ? (
          <h2
            className={`rd-h2 max-w-3xl text-2xl md:text-[2rem] ${
              onInk ? "text-on-ink" : "text-ink"
            } ${centered ? "mx-auto text-center" : ""}`}
          >
            {title}
          </h2>
        ) : null}
        {intro ? (
          <p
            className={`rd-body mt-3 max-w-2xl text-base ${
              onInk ? "text-on-ink-muted" : "text-muted"
            } ${centered ? "mx-auto text-center" : ""}`}
          >
            {intro}
          </p>
        ) : null}
        <div className={title || intro ? "mt-8 md:mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}
