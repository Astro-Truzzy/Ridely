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
  webPageSchema,
} from "../Lib/seo";

const PATH = "/app";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "The Ridely app", path: PATH },
];

const faqItems = [
  {
    question: "Is the Ridely app available now?",
    answer:
      "Not yet. The app is being finished alongside the Port Harcourt launch, and the waitlist gets access before the public release. Everyone on the list is contacted first when the build is ready for their city.",
  },
  {
    question: "Do I need the app to receive a package?",
    answer:
      "No. The sender books and pays in the app; the recipient only needs a phone number and an address. They get a call or message when the rider is close, which matters for customers who are not going to install another app.",
  },
  {
    question: "Does the app track me all the time?",
    answer:
      "Location is used during an active delivery so the map can show where the parcel is. It is not a background tracker following you around the city between trips, and the privacy policy sets out what is stored and for how long.",
  },
  {
    question: "Will it work on a low-end Android phone?",
    answer:
      "That is the target. Ridely is being built for the phones people actually carry in Port Harcourt — modest storage, patchy data and long stretches on 3G. The app is designed to stay usable when the signal drops, not just on a flagship on Wi-Fi.",
  },
  {
    question: "How will riders use the app?",
    answer:
      "Riders get their own side of the app: incoming requests with the pickup and drop-off, the payout shown before accepting, turn-by-turn navigation, and a trip history that reconciles against their earnings.",
  },
];

export default function AppPage() {
  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={PATH}
        jsonLd={[
          webPageSchema({ path: PATH, title: meta.title, description: meta.description }),
          faqSchema(faqItems),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="The app"
        title={
          <>
            One app from{" "}
            <span className="text-muted">&ldquo;send this&rdquo; to &ldquo;it arrived&rdquo;</span>
          </>
        }
        intro={
          <p>
            Sending a parcel should not require three phone calls and a favour
            from somebody's cousin. The Ridely app is where a delivery starts,
            where you watch it happen, and where the record of it stays. Here is
            what it does — and what it deliberately does not do.
          </p>
        }
        crumbs={crumbs}
        actions={
          <>
            <WaitlistButton label="Get early access" role="customer" />
            <SecondaryLink to="/how-it-works">How a delivery works</SecondaryLink>
          </>
        }
      />

      <PageSection
        title="What the app handles"
        intro="The screen you keep open during a delivery, and the one you never have to open afterwards."
      >
        <FeatureGrid
          columns={3}
          items={[
            {
              id: "live-gps",
              title: "Live GPS tracking",
              body: "Watch the rider move from your pickup point to the recipient on a real map, not a status that says 'in transit' for forty minutes.",
            },
            {
              id: "notifications",
              title: "Pickup and drop-off notifications",
              body: "The recipient is told when the rider is close, so nobody is standing at a gate wondering. The sender gets the same updates.",
            },
            {
              id: "price-before-booking",
              title: "Price before booking",
              body: "The full quote appears before you confirm. No estimate that grows when the rider sees the size of the parcel.",
            },
            {
              id: "order-history",
              title: "Order history",
              body: "Every past delivery with its trip ID, recipient and price — which is also what support needs if something goes wrong later.",
            },
            {
              id: "saved-addresses",
              title: "Saved addresses",
              body: "Home, shop, office and the three customers you deliver to every week, saved so repeat bookings are two taps instead of retyping a landmark.",
            },
            {
              id: "receipts",
              title: "Receipts and records",
              body: "A proof-of-delivery record for each trip. Useful for businesses reconciling a month of deliveries against an invoice.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="tracking"
        tone="raised"
        title="Tracking, without the guesswork"
        intro="The live map is the feature customers ask about first, so it is worth being precise about what it shows."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              When a rider accepts a trip, a tracking session opens for that
              delivery. Both the sender and the recipient see the rider's live
              position, the route to the drop-off and an updated arrival estimate.
              The session closes when the parcel is handed over and the delivery
              is confirmed.
            </p>
            <p>
              That is also the honest limit of it. Live tracking shows a rider's
              position during a trip — it is not a guarantee of a specific arrival
              minute, because traffic along Aba Road does not read the estimate.
            </p>
          </div>
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              For recipients who are not app users, the same tracking information
              arrives as a link or message. The parcel does not become untraceable
              just because the person receiving it prefers phone calls to apps.
            </p>
            <Callout title="Location, only while it matters">
              Ridely uses location data to run an active delivery and to show the
              rider's position to the people waiting for the parcel. It is not
              used to follow anyone around the city between trips. The{" "}
              <a href="/privacy-policy" className="rd-link font-semibold">
                privacy policy
              </a>{" "}
              explains what is collected.
            </Callout>
          </div>
        </div>
      </PageSection>

      <PageSection
        id="rider-app"
        title="The other half of the app"
        intro="A delivery platform only works if the rider's screen is as good as the customer's."
      >
        <StepList
          steps={[
            {
              title: "Requests that make sense",
              body: "A rider sees the pickup, the drop-off and the payout before accepting. No accepting a trip and finding out the destination afterwards.",
            },
            {
              title: "Navigation built for a bike",
              body: "Turn-by-turn routing to both ends of the trip, with the recipient's number a tap away when a gate is hard to find.",
            },
            {
              title: "Earnings that reconcile",
              body: "Completed trips, payouts and deductions in one place, so the week's total is a number the rider can check instead of take on trust.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        tone="raised"
        title="Launching in Port Harcourt first"
        intro="The app opens with the Port Harcourt launch. Joining the waitlist is how you get in before the public release."
      >
        <p className="rd-body text-sm leading-relaxed text-muted">
          Building for one city first is deliberate. It lets us tune rider
          matching, pickup estimates and the coverage map against real streets
          before adding Lagos or Abuja traffic to the problem. When the app opens
          in your area, you will hear about it first — along with the launch
          pricing and the coverage map.
        </p>
      </PageSection>

      <PageSection title="App questions">
        <FaqAccordion items={faqItems} />
      </PageSection>

      <PageSection tone="raised" title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/how-it-works",
              title: "How to send a package",
              description: "The full flow: booking, packaging, handover and tracking.",
            },
            {
              to: "/pricing",
              title: "Pricing and payment",
              description: "What the quote includes and how payment is handled.",
            },
            {
              to: "/ride-with-ridely",
              title: "Ride with Ridely",
              description: "The rider side of the platform, and how to join the fleet.",
            },
            {
              to: "/faq",
              title: "Help centre",
              description: "Answers on tracking, claims and prohibited items.",
            },
          ]}
        />
      </PageSection>

      <CtaBand
        title="Get the app before the public"
        copy="Join the waitlist and we will send your early-access invite, the launch rate card and the Port Harcourt coverage map."
        actionLabel="Join the waitlist"
        role="customer"
        secondary={{ label: "Talk to the team", to: "/contact" }}
      />
    </>
  );
}
