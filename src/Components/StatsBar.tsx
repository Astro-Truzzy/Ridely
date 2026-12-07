import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Band, Eyebrow } from "./UI/rd";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface StatItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  isDecimal?: boolean;
  note: string;
}

const STATS: StatItem[] = [
  {
    value: 32,
    suffix: "%",
    label: "Average savings",
    note: "Against traditional courier rates on comparable routes.",
  },
  {
    value: 4.9,
    suffix: "★",
    label: "Beta release rating",
    note: "From early riders and customers across three cities.",
    isDecimal: true,
  },
];

/**
 * Figures strip. Sits on ink so it continues the frozen hero's ground, then
 * dissolves into paper at its bottom edge — the hand-off between the dark
 * opening and the light body happens over ~120px, not on a hard line.
 */
const StatsBar = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const counters = gsap.utils.toArray<HTMLElement>(".stat-counter");

      counters.forEach((el) => {
        const end = parseFloat(el.dataset.value || "0");
        const isDecimal = el.dataset.decimal === "true";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: end,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = isDecimal
              ? obj.val.toFixed(1)
              : Math.round(obj.val).toLocaleString();
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef}>
      <Band tone="ink" className="pt-16 pb-0 md:pt-20">
        <div aria-hidden="true" className="rd-tex rd-tex--ink-dots" />

        <div className="relative z-1 mx-auto max-w-6xl px-4 md:px-8">
          <div className="grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-16">
            <Eyebrow tone="onink">The numbers so far</Eyebrow>

            <div className="grid gap-10 sm:grid-cols-2 sm:gap-0">
              {STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`flex flex-col ${
                    index > 0 ? "sm:border-l sm:border-white/10 sm:pl-10" : "sm:pr-10"
                  }`}
                >
                  <p className="rd-num text-[2.75rem] font-semibold leading-none text-on-ink sm:text-[3.25rem]">
                    {stat.prefix}
                    <span
                      className="stat-counter"
                      data-value={stat.value}
                      data-decimal={stat.isDecimal ? "true" : "false"}
                    >
                      0
                    </span>
                    <span className="text-blue">{stat.suffix}</span>
                  </p>
                  <p className="rd-h3 mt-3 text-sm text-on-ink">{stat.label}</p>
                  <p className="rd-body mt-1.5 max-w-[15rem] text-[0.8rem] leading-relaxed text-on-ink-muted">
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dissolve into the light body. */}
        <div
          aria-hidden="true"
          className="mt-14 h-24 w-full"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, var(--paper) 92%)",
          }}
        />
      </Band>
    </div>
  );
};

export default StatsBar;
