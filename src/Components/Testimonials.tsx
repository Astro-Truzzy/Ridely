import { useRef } from "react";
import { Star } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Band, SectionHeading } from "./UI/rd";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Ridely saved my business! I sent 15 packages in one day and tracked every single one. My customers were blown away by the updates.",
    name: "Chioma A.",
    title: "Port Harcourt business owner",
    initials: "CA",
  },
  {
    quote:
      "The rider was at my door in 20 minutes. Absolutely incredible service! I've tried other couriers and nothing comes close to this speed.",
    name: "Emeka O.",
    title: "Port Harcourt",
    initials: "EO",
  },
  {
    quote:
      "32% cheaper than my previous courier and 3x more reliable. The real-time tracking is phenomenal. I'm never going back.",
    name: "Fatima B.",
    title: "Port Harcourt customer",
    initials: "FB",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = containerRef.current?.querySelectorAll(".testimonial-card");
      if (!cards) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      <Band tone="tint" className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <SectionHeading
            index="04"
            eyebrow="Customer stories"
            title="What people actually say after the third delivery."
            intro="Real experiences from real people across Nigeria."
          />

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="testimonial-card rd-card rd-card--lift flex flex-col p-6 opacity-0 md:p-7"
              >
                <div className="flex gap-0.5" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className="h-3.5 w-3.5 fill-blue text-blue"
                    />
                  ))}
                </div>

                <blockquote className="rd-body mt-5 flex-1 text-[0.95rem] leading-relaxed text-ink-2">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span
                    aria-hidden="true"
                    className="rd-num flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-paper-3 text-xs font-semibold text-ink-2"
                  >
                    {t.initials}
                  </span>
                  <span>
                    <span className="rd-h3 block text-sm text-ink">
                      {t.name}
                    </span>
                    <span className="block text-xs text-muted">{t.title}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Band>
    </div>
  );
}
