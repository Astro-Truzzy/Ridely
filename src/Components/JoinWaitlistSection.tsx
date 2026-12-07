import { ArrowRight, ShieldCheck, Users, MapPin } from "lucide-react";
import { Band, Reveal } from "./UI/rd";

interface JoinWaitlistSectionProps {
  onOpenModal: () => void;
}

const trustIndicators = [
  { icon: Users, text: "2,000+ early signups" },
  { icon: ShieldCheck, text: "Verified riders" },
  { icon: MapPin, text: "Launching in Port Harcourt" },
];

/**
 * Early access. A single deep band with a blueprint texture and one bordered
 * panel, rather than animated blobs behind a glowing pill. The panel is the
 * only raised surface here, so the section reads as a decision point.
 */
export default function JoinWaitlistSection({
  onOpenModal,
}: JoinWaitlistSectionProps) {
  return (
    <Band
      id="Waitlist"
      tone="deep"
      texture="none"
      seam
      innerClassName="relative overflow-hidden py-20 md:py-28"
    >
      {/* Section wallpaper — pinned to the right so the phone stays visible */}
      <img
        aria-hidden="true"
        src="/images/Holding Phone.png"
        alt=""
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-none select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-white/25"
      />
      <div className="relative mx-auto max-w-6xl px-4 md:mx-0 md:px-8 lg:pl-12">
        <Reveal>
          <div className="rd-card overflow-hidden">
            <div className="grid md:grid-cols-[1.25fr_auto] md:items-center">
              <div className="p-7 md:p-10">
                <p className="rd-eyebrow">Early access</p>
                <h2 className="rd-display mt-4 text-3xl text-ink sm:text-4xl lg:text-[2.7rem]">
                  Nigeria's delivery network
                  <br />
                  starts with you.
                </h2>
                <p className="rd-body mt-5 max-w-xl text-base text-muted md:text-[1.05rem]">
                  Join the waitlist and be first to book, track, and confirm
                  deliveries on the Ridely app. Customers and riders, in one
                  list.
                </p>

                <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
                  {trustIndicators.map(({ icon: Icon, text }) => (
                    <li
                      key={text}
                      className="flex items-center gap-2 text-sm text-ink-2"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-tint text-blue">
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line bg-paper-2 p-7 md:border-l md:border-t-0 md:p-10">
                <p className="rd-body text-sm text-muted">No cost, no commitment.</p>
                <button
                  type="button"
                  onClick={onOpenModal}
                  className="rd-btn rd-btn--primary mt-4 w-full md:w-auto"
                >
                  Join the waitlist
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
                <p className="rd-body mt-4 text-xs leading-relaxed text-muted">
                  We email once at launch, and once before that. Nothing else.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Band>
  );
}