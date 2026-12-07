import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import signup from "../../assets/Images/signup.png";
import bookrider from "../../assets/Images/upscalemedia-transformed (1).png";
import details from "../../assets/Images/package-location-3d-icon-download-in-png-blend-fbx-gltf-file-formats--parcel-delivery-tracking-and-navigation-pack-services-icons-7191762-removebg-preview.png";
import otw from "../../assets/Images/delivered-removebg-preview.png";
import { Band, SectionHeading } from "../UI/rd";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STEPS = [
  {
    id: 1,
    img: signup,
    title: "Sign up",
    description:
      "Easily create an account in seconds and access a smooth delivery experience instantly.",
  },
  {
    id: 2,
    img: bookrider,
    title: "Book a rider",
    description:
      "Quickly request a nearby dispatch rider with just a few taps on the app.",
  },
  {
    id: 3,
    img: details,
    title: "Enter details",
    description:
      "Fill in pickup and delivery info, choose parcel size, and get instant cost estimates.",
  },
  {
    id: 4,
    img: otw,
    title: "OTW",
    description:
      "Track your package in real-time and enjoy timely, secure deliveries to your doorstep.",
  },
];

const Process = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".process-card", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef}>
      <Band id="Process" tone="paper" texture="dots" className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              index="01"
              eyebrow="How it works"
              title="Four steps, start to doorstep."
              intro="No phone calls, no guesswork. The whole job fits on one screen."
            />
          </div>

          <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
            {/* Route line behind the cards on wide screens. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-[3.25rem] hidden h-px bg-line lg:block"
            />

            {STEPS.map((step) => (
              <li key={step.id} className="process-card relative">
                <div className="rd-card rd-card--lift group flex h-full flex-col p-5">
                  <div className="flex items-start justify-between">
                    <span
                      aria-hidden="true"
                      className="rd-num flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper-2 text-xs font-semibold text-ink-2"
                    >
                      {String(step.id).padStart(2, "0")}
                    </span>
                    <img
                      src={step.img}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-14 object-contain transition-transform duration-500 group-hover:-translate-y-0.5"
                    />
                  </div>

                  <h3 className="rd-h3 mt-6 text-[1.05rem] text-ink">
                    {step.title}
                  </h3>
                  <p className="rd-body mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Band>
    </div>
  );
};

export default Process;
