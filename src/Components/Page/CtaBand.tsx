import { Link } from "react-router-dom";
import { useWaitlistModal } from "../../context/WaitlistModalContext";
import type { WaitlistRole } from "../../Lib/waitlist";
import { Eyebrow } from "../UI/rd";

interface CtaBandProps {
  title: string;
  copy: string;
  actionLabel?: string;
  role?: WaitlistRole;
  secondary?: { label: string; to: string };
}

/**
 * Closing call to action for every inner page. Deliberately the only dark band
 * on a light page: it closes the scroll the way a title page closes a report,
 * and it hands straight into the dark footer without a visible seam.
 */
export default function CtaBand({
  title,
  copy,
  actionLabel = "Join the waitlist",
  role,
  secondary,
}: CtaBandProps) {
  const { open } = useWaitlistModal();

  return (
    <section className="rd-band rd-band--ink px-6 py-20 md:py-24">
      <div aria-hidden="true" className="rd-tex rd-tex--ink-dots" />
      <div className="relative z-1 mx-auto max-w-5xl">
        <div className="grid items-end gap-10 md:grid-cols-[1.15fr_auto]">
          <div>
            <Eyebrow tone="onink">Next step</Eyebrow>
            <h2 className="rd-h2 mt-4 max-w-2xl text-3xl text-on-ink md:text-[2.6rem]">
              {title}
            </h2>
            <p className="rd-body mt-4 max-w-xl text-base text-on-ink-muted md:text-lg">
              {copy}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <button
              type="button"
              onClick={() => open(role)}
              className="rd-btn rd-btn--onink"
            >
              {actionLabel}
            </button>
            {secondary ? (
              <Link
                to={secondary.to}
                className="rd-btn border border-white/25 bg-transparent text-on-ink hover:border-white/60"
              >
                {secondary.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

interface RelatedItem {
  to: string;
  title: string;
  description: string;
}

/**
 * Sibling links. Every service page gets 2–4 of these so the crawler (and the
 * reader) can move between related intent clusters without the homepage.
 */
export function RelatedLinks({ items }: { items: RelatedItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className="rd-card rd-card--lift group flex flex-col p-5 md:p-6"
        >
          <h3 className="rd-h3 text-base text-ink transition-colors group-hover:text-blue">
            {item.title}
          </h3>
          <p className="rd-body mt-2 flex-1 text-sm text-muted">
            {item.description}
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue">
            Read more
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
