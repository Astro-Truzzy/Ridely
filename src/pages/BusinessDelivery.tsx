import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import CtaBand, { RelatedLinks } from "../Components/Page/CtaBand";
import FaqAccordion from "../Components/Page/FaqAccordion";
import WaitlistButton from "../Components/Page/WaitlistButton";
import { SecondaryLink } from "../Components/Page/buttons";
import { ChipList, FeatureGrid, StepList } from "../Components/Page/blocks";
import { pageMeta } from "../Lib/pages";
import {
  Seo,
  breadcrumbSchema,
  faqSchema,
  servicePageSchema,
  webPageSchema,
} from "../Lib/seo";

const PATH = "/business-delivery";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Ridely for Business", path: PATH },
];

const faqItems = [
  {
    question: "Who is Ridely for Business designed for?",
    answer:
      "Shops, pharmacies, food vendors, salons, electronics dealers and online sellers who send more than a handful of parcels a week. If delivery currently runs through WhatsApp voice notes and a rider you know personally, this is the version that scales past that.",
  },
  {
    question: "Can I book several deliveries at once?",
    answer:
      "Yes. Bulk booking lets you enter multiple drop-offs on one request instead of creating each delivery separately. Riders can be assigned across the batch, and you see the status of every parcel on one screen.",
  },
  {
    question: "How does business billing work?",
    answer:
      "Business accounts can be invoiced monthly instead of paying per trip. Each delivery is still priced individually and recorded against your account, so the invoice reconciles line by line against the trips you can see in your dashboard.",
  },
  {
    question: "Do you support scheduled daily pickups?",
    answer:
      "That is the point of the business account. Instead of remembering to book at 4pm every day, you set the pickup window once and the request repeats. You can pause it on a quiet day without cancelling the account.",
  },
  {
    question: "Can a business use its own riders with Ridely?",
    answer:
      "Fleet owners with several bikes are part of the plan — the aim is to let a fleet plug into the same dispatch, tracking and record-keeping that individual riders use. That capability is being built, and fleet conversations are happening ahead of launch.",
  },
  {
    question: "Is there a minimum volume?",
    answer:
      "No minimum to open a business account, but the pricing advantage and the monthly invoice make most sense from roughly a few deliveries a week upward. Below that, the standard per-trip booking is usually simpler.",
  },
];

const businessTypes = [
  "Food vendors and restaurants",
  "Pharmacies",
  "Fashion and thrift sellers",
  "Salons and beauty shops",
  "Phone and electronics dealers",
  "Online sellers on Instagram and WhatsApp",
  "Printers and stationery shops",
  "Spare parts dealers",
];

export default function BusinessDelivery() {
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
            name: "Ridely for Business",
            description:
              "Bulk pickups, scheduled delivery runs, consolidated billing and delivery records for small businesses in Port Harcourt.",
            serviceType: "Business delivery and courier service",
          }),
          faqSchema(faqItems),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="Ridely for Business"
        title={
          <>
            Delivery that keeps up{" "}
            <span className="text-muted">with your shop</span>
          </>
        }
        intro={
          <p>
            If your deliveries live in a WhatsApp chat, you already know the
            problem: no record of what went out, no way to tell a customer where
            their order is, and a different price every time. Ridely for Business
            moves that onto one account — bulk bookings, scheduled pickups, live
            tracking and a monthly invoice you can actually reconcile.
          </p>
        }
        crumbs={crumbs}
        actions={
          <>
            <WaitlistButton label="Open a business account" />
            <SecondaryLink to="/pricing">See pricing</SecondaryLink>
          </>
        }
      />

      <PageSection
        title="Built for the businesses already moving parcels"
        intro="The launch focus in Port Harcourt is small businesses that send daily, not enterprises with a logistics department."
      >
        <ChipList items={businessTypes} />
      </PageSection>

      <PageSection
        id="bulk"
        tone="raised"
        title="Bulk booking, without the spreadsheet"
        intro="Twenty orders leaving the shop at 3pm should be one task, not twenty."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              Bulk booking accepts a batch of drop-offs and turns it into
              individual trips that riders can accept in parallel. Each parcel
              keeps its own tracking link, so the customer who calls at 4:30pm
              can be answered with a live location instead of "the rider is
              coming".
            </p>
            <p>
              Failed deliveries do not vanish into the batch. A parcel that could
              not be handed over stays visible on the batch with the reason, so a
              shop can decide whether to rebook it tomorrow or ask the customer to
              collect.
            </p>
          </div>
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              Scheduled runs cover the predictable part of the day: the 9am
              pharmacy round, the lunch rush, the 5pm order dump. Set the pickup
              window once and the request repeats until you pause it.
            </p>
            <p>
              Every trip is recorded against the account — rider, pickup time,
              drop-off time, recipient and price. That record is the difference
              between "I think we sent it" and an answer.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection
        title="What the business account includes"
        intro="The tools are the same ones individual customers use, plus the parts a shop actually needs."
      >
        <FeatureGrid
          columns={3}
          items={[
            {
              title: "One dashboard",
              body: "Every active and completed delivery in one list, filterable by rider, date or status. No more scrolling a chat to find last Tuesday's trip.",
            },
            {
              title: "Scheduled pickups",
              body: "Repeat a pickup window daily or on selected days. Pause it when the shop is closed without cancelling the whole arrangement.",
            },
            {
              title: "Monthly invoicing",
              body: "All trips consolidated into one invoice at month end, itemised line by line against the account.",
            },
            {
              title: "Multi-user access",
              body: "The owner, the shop manager and the person at the counter can each book without sharing one login and one password.",
            },
            {
              title: "Proof of delivery",
              body: "A record of who received the parcel and when, attached to the trip. Useful when a customer says it never arrived.",
            },
            {
              title: "Account support",
              body: "A direct line to the team for delivery issues, rather than starting from a general support form.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="onboarding"
        tone="raised"
        title="Merchant onboarding"
        intro="Three steps, and the first one is a conversation rather than a form."
      >
        <StepList
          steps={[
            {
              title: "Tell us what you move",
              body: "Volume, typical destinations, peak times and whether the recipient pays. That decides the pickup plan and whether a monthly account makes sense.",
            },
            {
              title: "Set up the account and pickup windows",
              body: "We configure the account, add the people who will book, and agree the daily or weekly pickup slots before the first parcel moves.",
            },
            {
              title: "Run the first week together",
              body: "The first week is watched closely — pickup times, failed handovers, anything the shop has to chase. The schedule is adjusted from what actually happened, not from the plan.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="billing"
        title="Billing that lines up with your records"
        intro="Per-trip pricing is fine for a customer sending one parcel. For a shop sending twenty a week, it is a bookkeeping problem."
      >
        <p className="rd-body text-sm leading-relaxed text-muted">
          Business accounts are invoiced monthly, with every trip itemised against
          the account. If the shop needs to pay by transfer and the customer pays
          on delivery, both are recorded on the same trip — the invoice shows
          what was billed and what was collected, so the month does not end with a
          reconciliation argument. Read the{" "}
          <a href="/pricing" className="rd-link font-semibold">
            pricing page
          </a>{" "}
          for the payment methods and the protection policy that applies to
          business deliveries.
        </p>
      </PageSection>

      <PageSection
        id="fleet"
        tone="raised"
        title="Fleet owners"
        intro="If you run several bikes and riders, the plan is to plug your fleet into the same dispatch and tracking layer rather than build a parallel system."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              Fleet partners get access to Ridely delivery demand, a shared
              tracking record for every trip, and a settlement that shows what
              each rider earned. The rider keeps the same verification and safety
              standard as the rest of the network — a fleet does not get to skip
              vetting because it brought its own bikes.
            </p>
          </div>
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              Fleet onboarding is being developed alongside the launch. If you
              already run riders in Port Harcourt and want to be part of the first
              group, use the contact page and choose "Business or partnerships" —
              tell us how many bikes and riders you have.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection title="Business questions">
        <FaqAccordion items={faqItems} />
      </PageSection>

      <PageSection tone="raised" title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/pricing",
              title: "Pricing and protection",
              description: "How per-trip quotes are built, how billing works and what the policy covers.",
            },
            {
              to: "/delivery-benin-city",
              title: "Port Harcourt delivery",
              description: "The coverage area, the parcel types we handle and the doorstep pickup flow.",
            },
            {
              to: "/intercity-delivery",
              title: "Intercity routes",
              description: "Moving stock between Port Harcourt, Lagos and Abuja.",
            },
            {
              to: "/contact",
              title: "Talk to the business team",
              description: "Ask about volume pricing, onboarding or a fleet partnership.",
            },
          ]}
        />
      </PageSection>

      <CtaBand
        title="Put your deliveries on one account"
        copy="Tell us what your shop moves in a week and we will set up the pickup plan, the billing and the first week's schedule before launch."
        actionLabel="Open a business account"
        secondary={{ label: "Contact us", to: "/contact" }}
      />
    </>
  );
}
