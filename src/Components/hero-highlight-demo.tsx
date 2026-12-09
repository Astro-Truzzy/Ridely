import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Band, Eyebrow } from "./UI/rd";

/* Wireframe fan: home screen front-facing in the centre, parcel-size tilted
 behind on the left, pick-up tilted behind on the right. */
const IMG = "/Web%20Images/mockups";
const homeScreen = `${IMG}/home-screen.webp`;
const parcelSize = `${IMG}/parcel-size.webp`;
const pickUp = `${IMG}/pick-up.webp`;

const features = [
  "Live GPS tracking — watch your rider move in real time",
  "Instant delivery confirmations sent straight to your phone",
  "Manage multiple shipments from one clean dashboard",
  "24/7 support with lightning-fast response times",
];

export default function HeroHighlightDemo() {
  return (
    <Band tone="paper" texture="wash" className="overflow-hidden py-16 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-14 px-4 md:px-8 lg:flex-row lg:gap-20">
        {/* Copy */}
        <div className="w-full lg:w-[46%]">
          <Eyebrow index="02">The app</Eyebrow>

          <h2 className="rd-h2 mt-4 text-3xl text-ink sm:text-4xl lg:text-[2.6rem]">
            Built for simplicity.
            <br />
            <span className="text-muted">Designed for speed.</span>
          </h2>

          <p className="rd-body mt-5 max-w-lg text-base text-muted md:text-[1.05rem]">
            The Ridely app puts the entire delivery experience in your pocket.
            From booking a pickup to signing off on delivery — it&apos;s
            intuitive, fast, and built for Nigerian streets.
          </p>

          <ul className="mt-8 divide-y divide-line border-y border-line">
            {features.map((feature, i) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                viewport={{ once: true, margin: "-80px" }}
                className="flex items-start gap-3 py-3.5"
              >
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-tint text-blue">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="rd-body text-sm text-ink-2">{feature}</span>
              </motion.li>
            ))}
          </ul>

          <a href="#Waitlist" className="rd-btn rd-btn--primary mt-8">
            Get early access
          </a>
        </div>

        {/* Phone stack */}
        <div className="relative flex h-[380px] w-full max-w-md items-center justify-center md:h-[520px] lg:w-[54%]">
          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-6 h-40 rounded-[999px] blur-2xl"
            style={{ background: "rgba(11,14,19,0.10)" }}
          />

          <motion.div
            initial={{ opacity: 0, x: 88, y: 50, rotate: 22 }}

            whileInView={{ opacity: 1, x: 88, y: -26, rotate: 22 }}

            transition={{ delay: 0.35, duration: 0.7, type: "spring", bounce: 0.2 }}
            viewport={{ once: true }}
            className="absolute z-0"
            style={{ width: "206px" }}
          >
            <img
              src={pickUp}
              alt="Rider pickup screen"
              loading="lazy"
              className="h-auto w-full drop-shadow-[0_18px_38px_rgba(11,14,19,0.16)]"
              draggable={false}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -88, y: 56, rotate: -22 }}

            whileInView={{ opacity: 1, x: -88, y: -20, rotate: -22 }}

            transition={{ delay: 0.25, duration: 0.7, type: "spring", bounce: 0.2 }}
            viewport={{ once: true }}
            className="absolute z-10"
            style={{ width: "206px" }}
          >
            <img
              src={parcelSize}
              alt="Parcel size selection screen"
              loading="lazy"
              className="h-auto w-full drop-shadow-[0_18px_38px_rgba(11,14,19,0.16)]"
              draggable={false}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 94 }}

            whileInView={{ opacity: 1, y: 24 }}

            transition={{ delay: 0.15, duration: 0.7, type: "spring", bounce: 0.2 }}
            viewport={{ once: true }}
            className="relative z-20"
            style={{ width: "238px" }}
          >
            <img
              src={homeScreen}
              alt="Ridely app home screen"
              loading="eager"
              className="h-auto w-full drop-shadow-[0_28px_50px_rgba(11,14,19,0.22)]"
              draggable={false}
            />
          </motion.div>
        </div>
      </div>
    </Band>
  );
}
