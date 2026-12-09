import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Band, SectionHeading } from "./UI/rd";

gsap.registerPlugin(ScrollTrigger);

const IMG = "/Web%20Images/mockups";

const STEPS = [
  {
    img: `${IMG}/home-screen.webp`,
    tag: "Book",
    title: "Book in seconds",
    desc: "Drop a pin, confirm the address, and the request goes live instantly. No calls, no forms, no waiting on hold.",
  },
  {
    img: `${IMG}/parcel-size.webp`,
    tag: "Size",
    title: "Pick your parcel size",
    desc: "Small, medium, or large — the fare updates as you choose, so the price you see is the price you pay.",
  },
  {
    img: `${IMG}/pick-up.webp`,
    tag: "Pickup",
    title: "A rider is assigned",
    desc: "The nearest available rider accepts in seconds and heads straight to your pickup point.",
  },
  {
    img: `${IMG}/confirm-booking.webp`,
    tag: "Confirm",
    title: "Confirm and pay",
    desc: "Review the fare, pay by card, transfer, or cash, and lock the delivery in with a single tap.",
  },
  {
    img: `${IMG}/live-tracking.webp`,
    tag: "Track",
    title: "Track it live",
    desc: "Follow the rider on the map in real time, with an ETA that recalculates as they move.",
  },
  {
    img: `${IMG}/chat.webp`,
    tag: "Chat",
    title: "Stay in touch",
    desc: "Message or call your rider directly from the app until the parcel is in the right hands.",
  },
];

const N = STEPS.length;
const ADVANCE_MS = 4200;

/** Shortest signed distance from the focused step, so the carousel wraps. */
function wrap(i: number, focus: number) {
  let d = i - focus;
  if (d >= N / 2) d -= N;
  if (d < -N / 2) d += N;
  return d;
}

type Pose = {
  x: number;
  y: number;
  z: number;
  rotY: number;
  scale: number;
  opacity: number;
  blur: number;
};

/**
 * Coverflow pose for a slot `d` steps from focus. Depth is carried by z, scale
 * and a touch of defocus together — one of the three alone reads as a flat
 * slide rather than a device receding into space.
 */
function poseFor(d: number, stageW: number): Pose {
  const abs = Math.abs(d);
  const sign = d === 0 ? 0 : Math.sign(d);
  const unit = stageW * 0.255;

  if (abs === 0) {
    return { x: 0, y: 0, z: 0, rotY: 0, scale: 1, opacity: 1, blur: 0 };
  }
  if (abs === 1) {
    return {
      x: sign * unit,
      y: 8,
      z: -110,
      rotY: -sign * 34,
      scale: 0.84,
      opacity: 1,
      blur: 0.5,
    };
  }
  if (abs === 2) {
    return {
      x: sign * unit * 1.78,
      y: 18,
      z: -260,
      rotY: -sign * 50,
      scale: 0.68,
      opacity: 1,
      blur: 1.2,
    };
  }
  return {
    x: sign * unit * 2.4,
    y: 26,
    z: -380,
    rotY: -sign * 58,
    scale: 0.58,
    opacity: 0,
    blur: 2,
  };
}

/** Paint order: the focused phone sits on top, nearer slots over farther ones. */
function applyDepth(slots: HTMLElement[], focus: number) {
  slots.forEach((slot, i) => {
    const d = wrap(i, focus);
    slot.style.zIndex = String(100 - Math.abs(d) * 10);
  });
}

export default function DeliveryJourney() {
  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const [focus, setFocus] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  const firstRun = useRef(true);

  /* ---------------------------------------------------------- reduced motion */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* ------------------------------------------------- entry, idle drift, setup */
  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const slots = Array.from(stage.querySelectorAll<HTMLElement>(".dj-slot"));
      if (!slots.length) return;

      const W = stage.offsetWidth;
      /* Read the media query directly: this callback runs once on mount, so the
         `reduced` state is still false here even for reduced-motion readers. */
      const still =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const settle = (slot: HTMLElement, i: number, duration: number, delay: number) => {
        const p = poseFor(wrap(i, 0), W);
        gsap.to(slot, {
          x: p.x,
          y: p.y,
          z: p.z,
          rotationY: p.rotY,
          scale: p.scale,
          opacity: p.opacity,
          duration,
          delay,
          ease: "power3.out",
          overwrite: "auto",
        });
        const img = slot.querySelector("img");
        if (img) {
          gsap.to(img, {
            filter: `blur(${p.blur}px)`,
            duration,
            delay,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      };

      slots.forEach((slot, i) => {
        const p = poseFor(wrap(i, 0), W);
        gsap.set(slot, {
          xPercent: -50,
          yPercent: -50,
          x: p.x,
          y: p.y + 70,
          z: p.z - 240,
          rotationY: p.rotY,
          scale: p.scale * 0.92,
          opacity: 0,
        });
        const img = slot.querySelector("img");
        if (img) gsap.set(img, { filter: "blur(5px)" });
      });

      applyDepth(slots, 0);

      if (still) {
        slots.forEach((slot, i) => settle(slot, i, 0, 0));
        return;
      }

      const play = () => {
        slots.forEach((slot, i) => {
          settle(slot, i, 1.2, Math.abs(wrap(i, 0)) * 0.06);
        });
        applyDepth(slots, 0);
      };

      /* A deep link can land with the stage already on screen, where a
         ScrollTrigger would never fire its enter callback. */
      if (stage.getBoundingClientRect().top < window.innerHeight * 0.8) {
        play();
      } else {
        ScrollTrigger.create({
          trigger: stage,
          start: "top 80%",
          once: true,
          onEnter: play,
        });
      }

      /* Idle drift lives on the inner wrapper so it never fights the carousel
         transform on the slot itself. */
      const floats = Array.from(stage.querySelectorAll<HTMLElement>(".dj-float"));
      floats.forEach((el, i) => {
        gsap.to(el, {
          y: -8,
          duration: 2.8 + i * 0.16,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: 0.9 + i * 0.2,
        });
      });
    },
    { scope: stageRef },
  );

  /* ------------------------------------------------------- focus transitions */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (firstRun.current) {
      firstRun.current = false;
      return;
    }

    const slots = Array.from(stage.querySelectorAll<HTMLElement>(".dj-slot"));
    const W = stage.offsetWidth;
    const duration = reduced ? 0 : 0.9;
    applyDepth(slots, focus);

    slots.forEach((slot, i) => {
      const p = poseFor(wrap(i, focus), W);
      gsap.to(slot, {
        x: p.x,
        y: p.y,
        z: p.z,
        rotationY: p.rotY,
        scale: p.scale,
        opacity: p.opacity,
        duration,
        ease: "power3.inOut",
        overwrite: "auto",
      });
      const img = slot.querySelector("img");
      if (img) {
        gsap.to(img, {
          filter: `blur(${p.blur}px)`,
          duration,
          ease: "power3.inOut",
          overwrite: "auto",
        });
      }
    });
  }, [focus, reduced]);

  /* ------------------------------------------------------------ resize reflow */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const W = stage.offsetWidth;
        const slots = Array.from(stage.querySelectorAll<HTMLElement>(".dj-slot"));
        slots.forEach((slot, i) => {
          const p = poseFor(wrap(i, focus), W);
          gsap.set(slot, {
            x: p.x,
            y: p.y,
            z: p.z,
            rotationY: p.rotY,
            scale: p.scale,
            opacity: p.opacity,
          });
        });
      });
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, [focus]);

  /* --------------------------------------------------------- card cross-fade */
  useEffect(() => {
    if (!contentRef.current || reduced) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", overwrite: "auto" },
    );
  }, [focus, reduced]);

  /* ------------------------------------------------------------ auto-advance */
  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setTimeout(() => setFocus((f) => (f + 1) % N), ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [focus, paused, reduced]);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    gsap.killTweensOf(bar);
    if (paused || reduced) {
      gsap.set(bar, { scaleX: 0 });
      return;
    }
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      { scaleX: 1, duration: ADVANCE_MS / 1000, ease: "none" },
    );
  }, [focus, paused, reduced]);

  const go = useCallback((i: number) => setFocus(((i % N) + N) % N), []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(focus + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(focus - 1);
    }
  };

  const step = STEPS[focus];

  return (
    <Band tone="tint" texture="iso" seam className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          index="04"
          eyebrow="App experience"
          title="Every stage. Live on your phone."
          intro="From the first tap to the doorstep — watch the whole delivery happen, screen by screen."
        />

        <div
          className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
          }}
        >
          {/* ------------------------------------------------------- 3D stage */}
          <div
            className="dj-mask"
            role="group"
            aria-roledescription="carousel"
            aria-label="Ridely app delivery stages"
            tabIndex={0}
            onKeyDown={onKeyDown}
          >
            <div ref={stageRef} className="dj-stage">
              <div aria-hidden="true" className="dj-glow" />
              <div aria-hidden="true" className="dj-floor" />

              {STEPS.map((s, i) => (
                <div
                  key={s.tag}
                  className="dj-slot"
                  data-step={i}
                  aria-hidden={i !== focus}
                >
                  <div className="dj-float">
                    <img
                      src={s.img}
                      alt={`${s.title} — Ridely app screen`}
                      width={771}
                      height={1450}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* --------------------------------------------------- explanation */}
          <div className="dj-info">
            <div className="dj-rail" role="tablist" aria-label="Delivery stages">
              {STEPS.map((s, i) => (
                <button
                  key={s.tag}
                  type="button"
                  role="tab"
                  aria-selected={i === focus}
                  aria-label={`${i + 1}. ${s.title}`}
                  onClick={() => go(i)}
                  className={`dj-dot ${i === focus ? "is-on" : ""}`}
                >
                  <span className="rd-num">{String(i + 1).padStart(2, "0")}</span>
                </button>
              ))}
            </div>

            <div className="dj-card rd-card mt-5 p-6 md:p-7">
              <div ref={contentRef} aria-live="polite">
                <div className="flex items-center justify-between gap-4">
                  <span className="rd-eyebrow text-blue">{step.tag}</span>
                  <span className="rd-num text-xs text-muted-2">
                    {String(focus + 1).padStart(2, "0")} /{" "}
                    {String(N).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="rd-h3 mt-3 text-xl text-ink sm:text-2xl">
                  {step.title}
                </h3>
                <p className="rd-body mt-2.5 text-sm text-muted sm:text-[0.95rem]">
                  {step.desc}
                </p>
              </div>

              <div className="dj-progress mt-6" aria-hidden="true">
                <div ref={barRef} className="dj-progress-bar" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Band>
  );
}
