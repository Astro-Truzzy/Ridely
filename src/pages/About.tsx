import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import CtaBand, { RelatedLinks } from "../Components/Page/CtaBand";
import { FeatureGrid } from "../Components/Page/blocks";
import { pageMeta } from "../Lib/pages";
import {
  Seo,
  breadcrumbSchema,
  organizationSchema,
  webPageSchema,
} from "../Lib/seo";
import trustPhoto from "../assets/Images/Trust.jpg";
import lilyPhoto from "../assets/Images/Lily.jpg";
import teamPhoto from "../assets/Images/Hackathonteam.jpg";

const PATH = "/about";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: PATH },
];

const team = [
  {
    name: "Williams Trust",
    role: "Founder",
    bio: "Set the direction for Ridely and led the team through the Techstars Hackathon. Spends most of his time on the question every delivery startup eventually has to answer: how do you make a parcel trackable without making the rider's job harder?",
    photo: trustPhoto,
  },
  {
    name: "Lily Aikhomu",
    role: "Business strategy",
    bio: "Works on how Ridely earns and who it serves first — pricing structure, business accounts and the partnerships that put parcels on the platform before launch.",
    photo: lilyPhoto,
  },
  {
    name: "Unity Ekeoba",
    role: "Full-stack engineering",
    bio: "Built the first working version of the Ridely experience from an empty folder, and now works on the booking, tracking and rider-side systems.",
    photo: null,
  },
];

const timeline = [
  {
    date: "May 2025",
    title: "The Techstars Hackathon",
    body: "The team entered with an idea for tracked last-mile delivery and left with second place, a working prototype and judges asking how it would scale beyond one city.",
  },
  {
    date: "May 2025",
    title: "A prototype in three hours",
    body: "Registration, package booking, distance-based pricing and a working dashboard were built inside a single afternoon. It was rough, but it proved the core loop could exist.",
  },
  {
    date: "2025 – 2026",
    title: "Beyond the demo",
    body: "The hackathon build became a real product: rider verification, a proper coverage model, and the tracking flow that had only been a slide in the pitch.",
  },
  {
    date: "2026",
    title: "Preparing the Port Harcourt launch",
    body: "Rider onboarding, the waitlist and the first business conversations — with Port Harcourt as the launch city because it is home, not because it was an easy market.",
  },
];

export default function About() {
  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={PATH}
        jsonLd={[
          webPageSchema({ path: PATH, title: meta.title, description: meta.description }),
          organizationSchema(),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="About Ridely"
        title={
          <>
            We are building the delivery layer{" "}
            <span className="text-muted">Nigerian streets deserve</span>
          </>
        }
        intro={
          <p>
            Ridely is a last-mile delivery company from Port Harcourt. We started
            with a question that anyone who has sent a parcel in Nigeria has asked
            at least once: where is it right now, and who do I call if it does not
            arrive? Everything we build is an attempt to answer that properly.
          </p>
        }
        crumbs={crumbs}
      />

      <PageSection
        id="story"
        title="How this started"
        intro="Not in a boardroom, and not with a market study."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              Ridely began at the Techstars Hackathon in 2025. The team had a day
              to build something worth showing, and picked a problem they had
              lived: moving a parcel across a Nigerian city without handing it to
              a stranger and hoping.
            </p>
            <p>
              The first working version took about three hours — registration,
              package booking, distance-based pricing and a dashboard. It earned
              second place, but more usefully it proved that the core loop was
              small enough to build and important enough to keep building.
            </p>
          </div>
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              What followed was less glamorous: rider verification, the coverage
              model, a tracking flow that survives a dropped signal, and the
              pricing logic that makes a quote trustworthy. A hackathon demo and a
              delivery company are separated by about a year of that work.
            </p>
            <p>
              We are launching in Port Harcourt first. Not because it is a
              convenient test market, but because it is where the team is from and
              where we can be held to the promise in person.
            </p>
          </div>
        </div>
        <figure className="rd-card mt-8 overflow-hidden">
          <img
            src={teamPhoto}
            alt="The Ridely team at the Techstars Hackathon"
            width={1200}
            height={800}
            loading="lazy"
            className="h-auto w-full object-cover"
          />
          <figcaption className="border-t border-line px-4 py-3 text-xs text-muted">
            The Ridely team at the Techstars Hackathon, where the first prototype
            placed second.
          </figcaption>
        </figure>
      </PageSection>

      <PageSection
        id="mission"
        tone="raised"
        title="What we are trying to do"
        intro="The mission is narrow on purpose. A delivery company that tries to solve everything solves nothing."
      >
        <FeatureGrid
          columns={3}
          items={[
            {
              title: "Make a parcel traceable",
              body: "From the moment it is collected to the moment it is handed over, somebody should be able to say where it is without guessing.",
            },
            {
              title: "Make the price honest",
              body: "The quote is the price. No renegotiation at the door, no zone surcharge that appears after the fact, no number that depends on who you spoke to.",
            },
            {
              title: "Make the rider accountable — and protected",
              body: "Verification, a trip record and a support line cut both ways: customers can trust the rider, and the rider is not left defending themselves alone.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="timeline"
        title="The story so far"
        intro="Short, because the company is young, and honest about which parts were demos and which parts are real."
      >
        <ol className="relative space-y-6 border-l border-line pl-6">
          {timeline.map((item) => (
            <li key={item.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue"
                              />
              <p className="rd-eyebrow">
                {item.date}
              </p>
              <h3 className="rd-h3 mt-1 text-base text-ink">{item.title}</h3>
              <p className="rd-body mt-1 text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection id="team" tone="raised" title="The team" intro="Small, and close to the work.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((person) => (
            <article
              key={person.name}
              className="rd-card overflow-hidden"
              style={{
                background: "var(--card)",
                border: "1px solid var(--line)",
              }}
            >
              {person.photo ? (
                <img
                  src={person.photo}
                  alt={person.name}
                  width={400}
                  height={400}
                  loading="lazy"
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div
                  className="flex h-52 w-full items-center justify-center text-3xl font-extrabold"
                  style={{
                    background: "var(--paper-3)",
                    color: "var(--ink-2)",
                  }}
                  aria-hidden="true"
                >
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
              )}
              <div className="p-5">
                <h3 className="rd-h3 text-base text-ink">{person.name}</h3>
                <p className="rd-eyebrow">
                  {person.role}
                </p>
                <p className="rd-body mt-3 text-sm leading-relaxed text-muted">
                  {person.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection title="Where we are going" intro="The plan, in the order it has to happen.">
        <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
          <p>
            <strong className="font-semibold text-ink">Port Harcourt first.</strong> Fix the
            coverage, rider matching and pickup estimates against real streets
            before adding more cities. A second city launched badly is worse than
            a first city launched well.
          </p>
          <p>
            <strong className="font-semibold text-ink">Then intercity.</strong> Lagos, Abuja
            and Port Harcourt are the corridors our users ask about most. They
            open when there is a handover partner and a record at both ends, not
            when the marketing page is ready.
          </p>
          <p>
            <strong className="font-semibold text-ink">Then density.</strong> The long-term
            win is not more cities, it is more riders per street, shorter pickup
            times and a delivery record that a business can build on.
          </p>
        </div>
      </PageSection>

      <PageSection tone="raised" title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/delivery-benin-city",
              title: "Delivery in Port Harcourt",
              description: "What we move, where we ride and how a booking works.",
            },
            {
              to: "/ride-with-ridely",
              title: "Ride with Ridely",
              description: "Join the rider fleet and see how trips and payouts work.",
            },
            {
              to: "/contact",
              title: "Contact the team",
              description: "Support, partnerships, press or a question about the launch.",
            },
            {
              to: "/blog",
              title: "The Ridely blog",
              description: "Milestones, updates and practical delivery guides.",
            },
          ]}
        />
      </PageSection>

      <CtaBand
        title="Follow the launch"
        copy="Port Harcourt opens first. Join the waitlist and you will hear about coverage, pricing and early access before the public launch."
        actionLabel="Join the waitlist"
        secondary={{ label: "Read the blog", to: "/blog" }}
      />
    </>
  );
}
