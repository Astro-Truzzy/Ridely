import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import CtaBand, { RelatedLinks } from "../Components/Page/CtaBand";
import FaqAccordion from "../Components/Page/FaqAccordion";
import WaitlistButton from "../Components/Page/WaitlistButton";
import { SecondaryLink } from "../Components/Page/buttons";
import { Callout, FeatureGrid, StepList } from "../Components/Page/blocks";
import { pageMeta } from "../Lib/pages";
import {
  Seo,
  breadcrumbSchema,
  faqSchema,
  servicePageSchema,
  webPageSchema,
} from "../Lib/seo";

const PATH = "/intercity-delivery";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Intercity delivery", path: PATH },
];

const routes = [
  {
    route: "Port Harcourt → Lagos",
    detail:
      "For documents, retail stock and items going to family on the Island or the Mainland. Collection in Port Harcourt, handover in Lagos.",
  },
  {
    route: "Port Harcourt → Abuja",
    detail:
      "For business paperwork, samples and parcels heading to offices and residents in the capital.",
  },
  {
    route: "Lagos → Port Harcourt",
    detail:
      "For stock, spare parts and personal parcels moving south to Rivers State.",
  },
];

const faqItems = [
  {
    question: "Can I send a parcel to Lagos today?",
    answer:
      "Not yet. Intercity is the next service after the Port Harcourt launch, and we are opening requests through the waitlist first. Joining the waitlist puts you in line for the first runs on your route and gets you the launch pricing.",
  },
  {
    question: "How will intercity parcels be tracked?",
    answer:
      "Each parcel gets a trip record that starts at pickup in Port Harcourt and closes when it is handed to the recipient in the destination city. Every handover in between is logged, so the parcel is never 'somewhere on the road' with no record of who last had it.",
  },
  {
    question: "What can I send between cities?",
    answer:
      "Documents, clothing, cosmetics, electronics, spare parts and sealed parcels. Cash, live animals, hazardous materials and anything illegal are not accepted, and high-value items should be declared at booking so they are covered properly.",
  },
  {
    question: "Can the recipient collect from a pickup point instead of their home?",
    answer:
      "Yes. Intercity deliveries can end door-to-door or at a collection point in the destination city, depending on what opens first on that route. You choose when you book, and the price reflects the option you picked.",
  },
  {
    question: "What happens if a parcel is delayed between cities?",
    answer:
      "The trip record shows where the parcel last was, and the team can tell you which handover it is waiting on rather than giving you a guess. If a parcel is lost or damaged in transit, the claim goes through the standard protection policy described on the pricing page.",
  },
];

export default function IntercityDelivery() {
  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={PATH}
        jsonLd={[
          webPageSchema({ path: PATH, title: meta.title, description: meta.description }),
          servicePageSchema({
            path: PATH,
            name: "Intercity courier delivery from Port Harcourt",
            description:
              "Tracked intercity courier routes from Port Harcourt to Lagos and Abuja, with a recorded handover at every stage.",
            serviceType: "Intercity courier delivery",
            areas: ["Port Harcourt", "Lagos", "Abuja"],
          }),
          faqSchema(faqItems),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="Intercity routes"
        title={
          <>
            Send a parcel from Port Harcourt to{" "}
            <span className="text-muted">Lagos or Abuja</span>
          </>
        }
        intro={
          <p>
            Intercity delivery is the next thing we are building. The plan is
            simple and deliberately unglamorous: collect in Port Harcourt, hand over
            at every stage, and keep a record the whole way so nobody has to say
            "it should be on the road". The routes below open with the waitlist
            first.
          </p>
        }
        crumbs={crumbs}
        actions={
          <>
            <WaitlistButton label="Join the intercity waitlist" />
            <SecondaryLink to="/delivery-benin-city">Port Harcourt delivery</SecondaryLink>
          </>
        }
      />

      <PageSection
        id="routes"
        title="Routes opening first"
        intro="These are the three corridors with the most demand from Port Harcourt. Each one opens when there are enough parcels and a reliable handover partner at the other end — not before."
      >
        <div className="rd-card overflow-hidden">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              Intercity routes Ridely is opening from Port Harcourt
            </caption>
            <thead>
              <tr style={{ background: "var(--paper-2)" }}>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Route
                </th>
                <th scope="col" className="hidden px-4 py-3 font-semibold text-ink sm:table-cell">
                  What it is for
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-ink">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {routes.map((row) => (
                <tr key={row.route} style={{ borderTop: "1px solid var(--line)" }}>
                  <th scope="row" className="px-4 py-4 align-top font-semibold text-ink">
                    {row.route}
                  </th>
                  <td className="hidden px-4 py-4 align-top text-muted sm:table-cell">
                    {row.detail}
                  </td>
                  <td className="px-4 py-4 align-top">
                    <span
                      className="inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold"
                      style={{
                        background: "var(--blue-tint)",
                        border: "1px solid var(--blue-line)",
                        color: "var(--blue)",
                      }}
                    >
                      Opening soon
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6">
          <Callout title="Why we are not promising same-day intercity">
            A Port Harcourt–Lagos run is roughly six hours of road before traffic, and
            nobody credible can collect at 9am in Port Harcourt and hand over in
            Lekki at noon. When these routes open, they will be quoted with a
            realistic window instead of a number that makes the booking screen
            look good.
          </Callout>
        </div>
      </PageSection>

      <PageSection
        tone="raised"
        title="What is wrong with the bus park"
        intro="Most parcels between Nigerian cities still travel with a bus company and a phone number written on the box. It is cheap, and it is why so many parcels arrive late, open, or not at all."
      >
        <FeatureGrid
          columns={3}
          items={[
            {
              title: "No record of the handover",
              body: "The parcel is given to a driver or a park agent, and the only proof it existed is a photo on someone's phone. If it goes missing, there is nothing to trace.",
            },
            {
              title: "No idea where it is",
              body: "Between departure and arrival, the parcel is effectively in a black box. The recipient's only option is to keep calling someone who is also guessing.",
            },
            {
              title: "The price is a conversation",
              body: "The fee depends on who you meet and how the parcel looks. There is no quote to hold anyone to, and no receipt that means anything.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="how"
        title="How a Ridely intercity parcel will move"
        intro="The design goal is boring reliability: every stage has a name, a time and a person attached to it."
      >
        <StepList
          steps={[
            {
              title: "Book and quote in Port Harcourt",
              body: "Enter the destination city, the parcel size and whether it ends door-to-door or at a collection point. The quote covers the whole journey, not just the first leg.",
            },
            {
              title: "A rider collects and seals it",
              body: "The parcel is checked at pickup, sealed with a tamper-evident label and logged against your trip. That record is what makes the rest of the chain accountable.",
            },
            {
              title: "Recorded handover at the route hub",
              body: "The parcel moves from the rider to the intercity carrier with a scan at each end. If it is not scanned in, it did not leave.",
            },
            {
              title: "Final-mile delivery in the destination city",
              body: "A local rider takes it from the arrival point to the recipient, who confirms the handover. Door-to-door or collection point, whichever you booked.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        tone="raised"
        title="Questions about intercity"
      >
        <FaqAccordion items={faqItems} />
      </PageSection>

      <PageSection title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/delivery-benin-city",
              title: "Delivery inside Port Harcourt",
              description:
                "What a rider can carry across the city today, and the areas inside the launch coverage zone.",
            },
            {
              to: "/pricing",
              title: "Pricing and protection",
              description:
                "How quotes are built, which payment methods are accepted and what happens if a parcel is damaged.",
            },
            {
              to: "/business-delivery",
              title: "Intercity stock for your business",
              description:
                "Moving retail stock and supplies between cities without relying on a bus park.",
            },
            {
              to: "/contact",
              title: "Talk to the team",
              description:
                "Ask about a specific route, a regular shipment or a partnership on the receiving end.",
            },
          ]}
        />
      </PageSection>

      <CtaBand
        title="Get your route opened first"
        copy="The waitlist decides route order — the corridor with the most requests opens first. Tell us where your parcels go and you will be in the first group we contact."
        actionLabel="Join the intercity waitlist"
        secondary={{ label: "Ask about a route", to: "/contact" }}
      />
    </>
  );
}
