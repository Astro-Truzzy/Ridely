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

const PATH = "/ride-with-ridely";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Ride with Ridely", path: PATH },
];

const faqItems = [
  {
    question: "How much can a Ridely rider earn?",
    answer:
      "Earnings depend on how many trips you accept and how far they are, so we are not going to publish a number that assumes a perfect week. Each request shows its payout before you accept, and your weekly total is the sum of the trips you actually chose to take.",
  },
  {
    question: "Do I need my own motorcycle?",
    answer:
      "Yes — riders ride their own bike. Fuel is the rider's cost, which is why the payout on each trip is shown up front rather than discovered at settlement. Fleet owners with several bikes can join through the business side.",
  },
  {
    question: "What documents do I need to join?",
    answer:
      "You will need a valid means of identification, your phone number, and the details of the motorcycle you ride. Verification happens during onboarding, and the exact document list is confirmed with you before you start.",
  },
  {
    question: "Can I choose my own hours?",
    answer:
      "Yes. You go online when you want to work and offline when you are done. There is no shift roster and no penalty for a slow week — though riders who stay online during the lunch and evening peaks naturally see more requests.",
  },
  {
    question: "How do riders get paid?",
    answer:
      "Earnings are recorded per trip in the app and settled on a schedule confirmed during onboarding, with the trip history available so the total can be checked. Business deliveries paid on account are recorded the same way.",
  },
  {
    question: "What happens if a customer accuses a rider of something?",
    answer:
      "Every trip has a record: pickup condition, route, timestamps and the handover confirmation. That is what a dispute is checked against — not one person's word against another's. Riders are also covered by the same safety process as customers.",
  },
];

export default function RideWithRidely() {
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
        eyebrow="Ride with Ridely"
        title={
          <>
            Ride on your own schedule,{" "}
            <span className="text-muted">for customers who are verified</span>
          </>
        }
        intro={
          <p>
            Ridely is onboarding dispatch riders in Port Harcourt. You ride your own
            bike, choose when to go online, and see the payout for every trip
            before you accept it. The customers on the other side are verified
            accounts with a delivery record — not a stranger's phone number and a
            vague address.
          </p>
        }
        crumbs={crumbs}
        actions={
          <>
            <WaitlistButton label="Apply to ride" role="rider" />
            <SecondaryLink to="/business-delivery">Fleet owners</SecondaryLink>
          </>
        }
      />

      <PageSection
        id="benefits"
        title="What riding with Ridely actually is"
        intro="No daily target set by someone in an office, and no waiting at a park for a passenger who may not come."
      >
        <FeatureGrid
          columns={3}
          items={[
            {
              title: "You choose the hours",
              body: "Go online when it suits you. Morning runs before your other work, the lunch rush, or a full day — the app does not schedule your life for you.",
            },
            {
              title: "The payout is shown first",
              body: "Before you accept a request you see the pickup, the drop-off and what the trip pays. No accepting blind and finding out the destination afterwards.",
            },
            {
              title: "Verified customers",
              body: "Trips come from accounts with a booking history, and every handover is recorded. That record protects the rider as much as the customer.",
            },
            {
              title: "Navigation and support",
              body: "Routing to both ends of the trip, the recipient's number a tap away, and a support line for the trips that go sideways.",
            },
            {
              title: "A record of your work",
              body: "Completed trips, payouts and deductions in one place, so your week is a number you can check rather than take on trust.",
            },
            {
              title: "A fleet that knows the city",
              body: "Ridely starts in Port Harcourt because it is home. The routing, coverage and support are built around these streets, not borrowed from Lagos.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="requirements"
        tone="raised"
        title="What you need to join"
        intro="The bar is simple: be old enough, be reachable, and ride a bike you are legally allowed to ride."
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "18 years or older",
            "A smartphone that can run the rider app",
            "A motorcycle you ride yourself",
            "A valid means of identification",
            "A phone number that reaches you on trip days",
            "A bank account or wallet for settlements",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl px-4 py-3 text-sm"
              style={{
                background: "var(--card)",
                border: "1px solid var(--line)",
                color: "#c4c4d0",
              }}
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                style={{ background: "var(--blue-tint)", color: "var(--blue)" }}
              >
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Callout title="Documents are confirmed at onboarding">
            The final document checklist is verified with you before your first
            trip. We do not ask riders to upload documents to a form and then
            disappear — onboarding is a conversation with a person.
          </Callout>
        </div>
      </PageSection>

      <PageSection
        id="how-to-join"
        title="How to join the fleet"
        intro="Four steps from application to your first delivery."
      >
        <StepList
          steps={[
            {
              title: "Join the rider waitlist",
              body: "Use the form, choose the rider option and tell us your city and phone number. That puts you in the onboarding queue for Port Harcourt.",
            },
            {
              title: "Verification",
              body: "We confirm your identity and your bike details, and talk through how trips, payouts and support work. Questions are welcome here — it is cheaper than learning on a live delivery.",
            },
            {
              title: "App setup",
              body: "Install the rider app, complete your profile and go through the short trip walkthrough: accepting, pickup confirmation, handover and closing a delivery.",
            },
            {
              title: "First trips",
              body: "New riders start with nearby trips and build from there. The first week is watched by the team, and anything confusing gets fixed rather than left to become a habit.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="safety"
        tone="raised"
        title="Safety is not a poster"
        intro="A rider alone on a bike at 8pm is the part of this business that cannot be hand-waved."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-ink">Recorded trips.</strong> Every
              delivery has a pickup time, route and handover confirmation. If a
              rider is accused of something, the record is the first thing
              checked — and it protects a rider who did the job properly.
            </p>
            <p>
              <strong className="font-semibold text-ink">Verified senders.</strong> Requests
              come from accounts with a history, and repeat problem accounts are
              removed from the platform rather than given another chance at
              another rider's expense.
            </p>
          </div>
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-ink">A line to call.</strong> Support
              exists for the trip that is going wrong right now — a recipient who
              will not come out, an address that does not exist, a customer
              refusing the parcel. Riders should not have to solve that alone.
            </p>
            <p>
              <strong className="font-semibold text-ink">Ride to the conditions.</strong> A
              late parcel is a support ticket. A rider in a hospital bed is a
              different conversation. The platform does not reward speed at the
              cost of the person on the bike, and the arrival estimates account
              for real traffic rather than pushing riders to beat them.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection title="Rider questions">
        <FaqAccordion items={faqItems} />
      </PageSection>

      <PageSection tone="raised" title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/business-delivery",
              title: "Fleet owners and business accounts",
              description: "Running several bikes, or sending regular deliveries from a shop.",
            },
            {
              to: "/delivery-benin-city",
              title: "How delivery works for customers",
              description: "What riders carry, the coverage area and the booking flow.",
            },
            {
              to: "/pricing",
              title: "Pricing and protection",
              description: "How trips are priced and what the protection policy covers.",
            },
            {
              to: "/contact",
              title: "Ask a question",
              description: "Talk to the team about onboarding, documents or fleet partnerships.",
            },
          ]}
        />
      </PageSection>

      <CtaBand
        title="Join the Port Harcourt rider fleet"
        copy="Tell us you want to ride and we will walk you through verification, the app and your first trips. No shift roster, no park queue."
        actionLabel="Apply to ride"
        role="rider"
        secondary={{ label: "Contact the team", to: "/contact" }}
      />
    </>
  );
}
