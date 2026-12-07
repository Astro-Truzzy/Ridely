import {
  Banknote,
  DoorOpen,
  MapPin,
  Navigation,
  Package,
  ShieldCheck,
} from "lucide-react";
import { Band, SectionHeading } from "./UI/rd";

const SERVICES = [
  {
    icon: MapPin,
    title: "Book a delivery",
    desc: "Request in seconds, delivered in minutes.",
    cta: "Book delivery",
  },
  {
    icon: DoorOpen,
    title: "Doorstep delivery",
    desc: "Send parcels directly to the recipient's doorstep with live updates.",
    cta: "Book delivery",
  },
  {
    icon: ShieldCheck,
    title: "Package insurance",
    desc: "Protect valuable shipments against loss and damage in transit.",
    cta: "Get protected",
  },
  {
    icon: Package,
    title: "Bulk delivery",
    desc: "Dispatch multiple packages for businesses with one coordinated flow.",
    cta: "Scale dispatch",
  },
  {
    icon: Banknote,
    title: "Flexible payments",
    desc: "Pay with card, transfer, or cash using secure checkout options.",
    cta: "Choose payment",
  },
  {
    icon: Navigation,
    title: "Real-time tracking",
    desc: "Track rider location and delivery progress from pickup to drop-off.",
    cta: "Track now",
  },
];

/**
 * Services. Deliberately image-free: six cards on paper with one hairline and
 * one icon tile each. It reads as a product surface rather than a gallery, and
 * it keeps the section weightless between the app showcase and the stories.
 */
const PrioritySec = () => {
  return (
    <Band
      id="Services"
      tone="tint"
      texture="iso"
      seam
      className="py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Services"
            title="Everything a delivery needs to work."
            intro="Book a rider, track your parcel, and get it to the doorstep — all from the Ridely app."
          />
          <p className="rd-body hidden max-w-[13rem] text-sm text-muted md:block">
            Six services, one app, one rider network.
          </p>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.title} className="bg-card">
                <a
                  href="#Waitlist"
                  className="group flex h-full flex-col p-6 transition-colors duration-300 hover:bg-paper-2 md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-paper-2 text-ink transition-colors duration-300 group-hover:border-blue-line group-hover:bg-blue-tint group-hover:text-blue">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span className="rd-eyebrow opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Open
                    </span>
                  </div>

                  <h3 className="rd-h3 mt-6 text-[1.05rem] text-ink">
                    {service.title}
                  </h3>
                  <p className="rd-body mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {service.desc}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-blue">
                    {service.cta}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Band>
  );
};

export default PrioritySec;
