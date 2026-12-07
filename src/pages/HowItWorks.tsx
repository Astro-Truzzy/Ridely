import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import CtaBand, { RelatedLinks } from "../Components/Page/CtaBand";
import FaqAccordion from "../Components/Page/FaqAccordion";
import WaitlistButton from "../Components/Page/WaitlistButton";
import { SecondaryLink } from "../Components/Page/buttons";
import { Callout, ChipList, StepList } from "../Components/Page/blocks";
import { pageMeta } from "../Lib/pages";
import { Seo, breadcrumbSchema, faqSchema, webPageSchema } from "../Lib/seo";

const PATH = "/how-it-works";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "How it works", path: PATH },
];

const faqItems = [
  {
    question: "How do I track my parcel?",
    answer:
      "Open the delivery in the Ridely app and the live map shows where the rider is. The recipient gets the same updates without needing an account — they receive a call or message when the rider is close.",
  },
  {
    question: "Can I send a parcel to someone in another city?",
    answer:
      "Not yet. Port Harcourt is the launch city. Intercity routes to Lagos and Abuja open afterwards, and the waitlist decides which route opens first.",
  },
  {
    question: "What if the recipient refuses the parcel?",
    answer:
      "The rider logs the refusal with the reason, and the trip stays open for support to resolve. You are contacted about what to do next: return it to you, hold it for collection, or rebook with a different recipient.",
  },
  {
    question: "Can I send cash through Ridely?",
    answer:
      "No. Cash is prohibited and not covered by the protection policy. If a payment needs to change hands at delivery, use the in-app payment or a bank transfer rather than putting cash in the parcel.",
  },
];

const prohibited = [
  "Cash and negotiable instruments",
  "Live animals",
  "Firearms, ammunition and weapons",
  "Flammable liquids and gas cylinders",
  "Corrosive or toxic chemicals",
  "Drugs and controlled substances",
  "Perishables that cannot survive the trip",
  "Anything illegal under Nigerian law",
];

export default function HowItWorks() {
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
        eyebrow="How it works"
        title={
          <>
            How to send a package{" "}
            <span className="text-muted">without losing a day</span>
          </>
        }
        intro={
          <p>
            The short version: enter two addresses, confirm the price, hand the
            parcel to a verified rider, and watch it arrive. The long version is
            below, including the part most courier sites skip — what to do when
            the delivery goes wrong.
          </p>
        }
        crumbs={crumbs}
        actions={
          <>
            <WaitlistButton label="Get early access" />
            <SecondaryLink to="/pricing">See pricing</SecondaryLink>
          </>
        }
      />

      <PageSection
        title="The five steps"
        intro="No depot, no park, no queue. The whole thing happens from the phone you are holding."
      >
        <StepList
          steps={[
            {
              title: "Enter the pickup and the drop-off",
              body: "Type both addresses, add the recipient's phone number and a landmark, and describe the parcel. Saved addresses mean a repeat delivery is two taps.",
            },
            {
              title: "Confirm the quote",
              body: "Distance, parcel size and any waiting time produce one number. It is shown before you book, and it is the number you pay.",
            },
            {
              title: "Hand over to the rider",
              body: "The rider comes to the pickup address, checks the parcel and seals or labels it. The condition is recorded at that point, which is what a claim is checked against later.",
            },
            {
              title: "Track the trip",
              body: "Follow the rider on the live map. The recipient gets a call or message when the rider is close, so nobody is standing outside waiting.",
            },
            {
              title: "Confirm the delivery",
              body: "The handover is confirmed in the app, and the trip record — rider, times, price — stays attached to your account.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="packaging"
        tone="raised"
        title="Packaging that survives a motorcycle"
        intro="Most claims trace back to the packaging, not the riding. A few minutes here saves a long conversation later."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-ink">Seal every edge.</strong> A parcel
              that opens in the box is a parcel whose contents can disappear
              without anyone being able to prove what was inside. Tape the seams,
              not just the flap.
            </p>
            <p>
              <strong className="font-semibold text-ink">Label it clearly.</strong> Recipient
              name and phone number on the outside, written in a way that survives
              a light shower. The rider should not have to call you to find out who
              the parcel is for.
            </p>
            <p>
              <strong className="font-semibold text-ink">Use a rigid box for fragile items.</strong>{" "}
              Screens, ceramics and bottles need a box that does not flex. Bubble
              wrap stops a chip; a rigid box stops the bend that causes it.
            </p>
          </div>
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-ink">Food travels upright.</strong> A
              container that is watertight on a table is not necessarily watertight
              leaning into a corner. Double-bag anything liquid.
            </p>
            <p>
              <strong className="font-semibold text-ink">Declare the value.</strong> The
              protection policy works from what you declared at booking. Sending a
              laptop as a "small parcel" saves nothing and costs you the claim.
            </p>
            <p>
              <strong className="font-semibold text-ink">Photograph high-value parcels.</strong>{" "}
              A photo of the sealed parcel before handover is the fastest way to
              settle a disagreement about what was handed over.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection
        id="prohibited"
        title="What you cannot send"
        intro="This list is short and non-negotiable. A rider can refuse a parcel that breaks it, and no refund is owed for a prohibited item."
      >
        <ChipList items={prohibited} />
        <div className="mt-6">
          <Callout title="When in doubt, ask before booking">
            If you are unsure whether an item is allowed, ask through the contact
            page before booking. It is a two-minute question, and the alternative
            is a rider turning up to refuse the parcel.
          </Callout>
        </div>
      </PageSection>

      <PageSection
        id="tracking"
        tone="raised"
        title="Tracking, and what it does not promise"
        intro="Live tracking answers 'where is it'. It does not promise a specific minute, because traffic in Port Harcourt does not read estimates."
      >
        <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
          <p>
            A tracking session opens when a rider accepts the trip and closes when
            the handover is confirmed. Both ends can see the rider's position and
            the route. If the signal drops, the app recovers the position when the
            connection returns rather than showing a frozen dot indefinitely.
          </p>
          <p>
            What tracking will not do is make a six-hour intercity run happen in
            two hours, or turn a rider stuck behind an accident on Aba Road into
            someone who can fly. When the estimate and the map disagree, the map
            is telling the truth.
          </p>
        </div>
      </PageSection>

      <PageSection
        id="problems"
        title="When something goes wrong"
        intro="Every courier has bad days. The difference is what happens next."
      >
        <StepList
          steps={[
            {
              title: "Report it with the trip ID",
              body: "Open the trip in the app and contact support. The trip ID attaches your report to the actual delivery — route, timestamps, rider and handover — instead of a description of it.",
            },
            {
              title: "Keep the packaging",
              body: "Until the claim is resolved, keep the parcel and its packaging as it arrived. It is the evidence the claim is assessed against.",
            },
            {
              title: "Claim through the protection policy",
              body: "Confirmed loss or damage is settled against the value declared at booking. Consequential losses — a missed deadline caused by a late parcel — are not part of the settlement.",
            },
            {
              title: "Dispute the outcome",
              body: "If the resolution does not match the record, ask for it to be reviewed. The trip history is available to both sides, which is the point of keeping it.",
            },
          ]}
        />
      </PageSection>

      <PageSection tone="raised" title="Questions about sending">
        <FaqAccordion items={faqItems} />
      </PageSection>

      <PageSection title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/delivery-benin-city",
              title: "Delivery in Port Harcourt",
              description: "Coverage, parcel types and the doorstep pickup flow.",
            },
            {
              to: "/same-day-delivery",
              title: "Same-day delivery",
              description: "What express means in practice and what changes the arrival time.",
            },
            {
              to: "/pricing",
              title: "Pricing and protection",
              description: "How the quote is built, how to pay and what is covered.",
            },
            {
              to: "/faq",
              title: "Help centre",
              description: "Every common question, grouped by topic.",
            },
          ]}
        />
      </PageSection>

      <CtaBand
        title="Send your first parcel with Ridely"
        copy="Port Harcourt opens first. Join the waitlist for early access, the coverage map and the launch rates."
        actionLabel="Join the waitlist"
        secondary={{ label: "Read the FAQ", to: "/faq" }}
      />
    </>
  );
}
