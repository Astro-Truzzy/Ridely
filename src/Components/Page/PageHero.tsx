import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import { Eyebrow } from "../UI/rd";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  crumbs: Crumb[];
  actions?: ReactNode;
}

/**
 * Inner-page hero. Same paper ground as the homepage body so a landing page
 * reads as a continuation of the site rather than a separate document. The
 * only colour here is the single blue accent; depth comes from the isometric
 * backdrop and one hairline seam, not from glows.
 */
export default function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  actions,
}: PageHeroProps) {
  return (
    <section className="rd-band rd-band--tint relative overflow-hidden px-6 pt-8 pb-14 md:pt-10 md:pb-20">
      <div aria-hidden="true" className="rd-tex rd-tex--iso" />
      <div aria-hidden="true" className="rd-tex rd-tex--wash" />
      <div className="relative z-1 mx-auto max-w-4xl">
        <Breadcrumbs items={crumbs} />
        <div className="mt-5 flex items-center gap-3">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1 className="rd-display mt-4 text-[2.1rem] text-ink sm:text-5xl md:text-[3.4rem]">
          {title}
        </h1>
        <div className="rd-body mt-5 max-w-2xl text-base text-muted md:text-lg">
          {intro}
        </div>
        {actions ? (
          <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
        ) : null}
      </div>
    </section>
  );
}
