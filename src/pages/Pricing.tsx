import { Link } from "react-router-dom";
import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import CtaBand, { RelatedLinks } from "../Components/Page/CtaBand";
import FaqAccordion from "../Components/Page/FaqAccordion";
import WaitlistButton from "../Components/Page/WaitlistButton";
import { SecondaryLink } from "../Components/Page/buttons";
import { Callout, FeatureGrid } from "../Components/Page/blocks";
import { pageMeta } from "../Lib/pages";
import {
  includedInEveryTrip,
  paymentMethods,
  rateCards,
} from "../content/pricing";
import {
  Seo,
  breadcrumbSchema,
  faqSchema,
  servicePageSchema,
  webPageSchema,
} from "../Lib/seo";

const PATH = "/pricing";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Pricing", path: PATH },
];

const faqItems = [
  {
    question: "How much does a delivery cost in Port Harcourt?",
    answer:
      "The quote is built from the distance between pickup and drop-off, the size of the parcel, and any waiting time at either end. It is shown in full before you confirm the booking, and that number does not change when the rider arrives.",
  },
  {
    question: "Is there a hidden surcharge for certain areas?",
    answer:
      "No zone surcharge. A long trip costs more than a short one because it is further, not because of the neighbourhood's name. If a destination is outside the coverage zone, the app says so instead of quietly adding a fee.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "Cash on delivery, debit and credit cards, bank transfer and mobile money. Business accounts can also be billed monthly, so a shop sending twenty parcels a week gets one invoice instead of twenty separate payments.",
  },
  {
    question: "What does the standard protection policy cover?",
    answer:
      "Every delivery is covered under our standard protection policy, which applies to items declared at booking. Items deliberately left undeclared, prohibited goods and cash are not covered. If something arrives damaged or does not arrive, report it through support with the trip ID so the claim can be traced.",
  },
  {
    question: "Do I pay extra for live tracking?",
    answer:
      "No. Tracking is part of the service, not an add-on. Every trip includes a live map for the sender and a notification for the recipient.",
  },
  {
    question: "Can I get a refund if a delivery fails?",
    answer:
      "If Ridely cannot complete a delivery for a reason on our side, the trip is not charged in full — the outcome depends on how far the parcel travelled and whether it was returned. The terms of service set out the details, and support will walk you through the specific trip.",
  },
];

export default function Pricing() {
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
            name: "Ridely delivery pricing",
            description:
              "Distance-based delivery pricing for Port Harcourt, with the full quote shown before a booking is confirmed.",
            serviceType: "Courier delivery pricing",
          }),
          faqSchema(faqItems),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="Pricing"
        title={
          <>
            What a delivery costs,{" "}
            <span className="text-muted">before you book it</span>
          </>
        }
        intro={
          <p>
            Nobody likes finding out the price after the parcel has left. Ridely
            quotes the actual route up front, shows the total before you confirm,
            and charges that number. This page explains how the quote is built,
            what is included, and how payment and protection work.
          </p>
        }
        crumbs={crumbs}
        actions={
          <>
            <WaitlistButton label="Get launch pricing" />
            <SecondaryLink to="/delivery-benin-city">What we deliver</SecondaryLink>
          </>
        }
      />

      <PageSection
        title="How a quote is built"
        intro="Four things move the number. Nothing else is added at the door."
      >
        <FeatureGrid
          columns={4}
          items={[
            {
              title: "Distance",
              body: "The route between pickup and drop-off, calculated on the map rather than guessed from the neighbourhood. This is the biggest part of most quotes.",
            },
            {
              title: "Parcel size",
              body: "An envelope, a shopping bag and a carton are different jobs on a motorcycle. Tell us which one you are sending when you book.",
            },
            {
              title: "Waiting time",
              body: "If the rider has to stand at the gate while the parcel is taped shut or the recipient finishes a call, the clock is running. Ready parcels keep the price down.",
            },
            {
              title: "Extra stops",
              body: "A second pickup or a second drop-off on the same trip is real distance and real time. It is added to the quote up front, not discovered halfway.",
            },
          ]}
        />
      </PageSection>

      {rateCards.length > 0 ? (
        <PageSection
          id="rates"
          tone="raised"
          title="Delivery rates"
          intro="Indicative prices for the most common trip lengths in Port Harcourt. Your exact quote is confirmed on the booking screen."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rateCards.map((card) => (
              <div
                key={card.name}
                className="rounded-2xl p-5"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--line)",
                }}
              >
                <p className="rd-eyebrow">
                  {card.name}
                </p>
                <p className="rd-display mt-2 text-2xl text-ink">{card.price}</p>
                <p className="rd-body mt-2 text-sm leading-relaxed text-muted">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>
        </PageSection>
      ) : (
        <PageSection id="rates" tone="raised" title="Delivery rates">
          <Callout title="Rate card published at launch">
            We are still confirming the final rate card for Port Harcourt, so rather
            than publish numbers we might have to change, we are keeping the quote
            engine as the source of truth. Join the waitlist and the launch rate
            card is the first thing we send you.
          </Callout>
          <p className="rd-body mt-4 text-sm leading-relaxed text-muted">
            For business accounts with regular volume, pricing is agreed per
            account rather than per trip — see{" "}
            <Link to="/business-delivery" className="rd-link font-semibold">
              Ridely for Business
            </Link>
            .
          </p>
        </PageSection>
      )}

      <PageSection
        title="Included in every delivery"
        intro="These are not premium features. They are the baseline."
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {includedInEveryTrip.map((item) => (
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
      </PageSection>

      <PageSection
        id="payments"
        tone="raised"
        title="How you pay"
        intro="However the person paying prefers to settle it, the trip record shows that it was settled."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paymentMethods.map((method) => (
            <div
              key={method.name}
              id={method.id}
              className="scroll-mt-28 rounded-2xl p-5"
              style={{
                background: "var(--card)",
                border: "1px solid var(--line)",
              }}
            >
              <h3 className="rd-h3 text-base text-ink">{method.name}</h3>
              <p className="rd-body mt-2 text-sm leading-relaxed text-muted">
                {method.detail}
              </p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        id="insurance"
        title="Protection when something goes wrong"
        intro="Every delivery is covered under Ridely's standard protection policy. It is not insurance you buy separately, and it is not a promise to refund anything that goes missing — it is a defined policy, and the details matter."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-ink">Declare what matters.</strong> Cover
              applies to the value you declare at booking. A laptop declared as a
              "small parcel" is not covered as a laptop, and that is true of every
              courier that asks you to declare value — the declaration is the
              whole basis of the cover.
            </p>
            <p>
              <strong className="font-semibold text-ink">Prohibited items are not covered.</strong>{" "}
              Cash, live animals, hazardous materials and illegal goods cannot be
              sent, so they are outside the policy by definition.
            </p>
          </div>
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-ink">Report it with the trip ID.</strong>{" "}
              Damage or loss should be reported to support as soon as you notice
              it, quoting the trip ID from the app. The record of pickup
              condition, route and handover is what the claim is checked against.
            </p>
            <p>
              <strong className="font-semibold text-ink">What the claim covers.</strong> The
              policy settles the declared value of the item, not consequential
              losses — a delayed contract is not covered as a lost contract. The{" "}
              <Link to="/terms" className="rd-link font-semibold">
                terms of service
              </Link>{" "}
              set out the limits.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection tone="raised" title="Pricing questions">
        <FaqAccordion items={faqItems} />
      </PageSection>

      <PageSection title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/delivery-benin-city",
              title: "Dispatch riders in Port Harcourt",
              description: "What we carry, where we ride and how a booking works.",
            },
            {
              to: "/same-day-delivery",
              title: "Same-day delivery",
              description: "When the parcel cannot wait until tomorrow, and what changes the arrival time.",
            },
            {
              to: "/business-delivery",
              title: "Business pricing and billing",
              description: "Bulk pickups, monthly invoicing and merchant onboarding for regular senders.",
            },
            {
              to: "/faq",
              title: "Help centre",
              description: "Answers on tracking, claims, prohibited items and rider onboarding.",
            },
          ]}
        />
      </PageSection>

      <CtaBand
        title="Know the price before the parcel moves"
        copy="Join the waitlist and we will send the Port Harcourt rate card, the coverage map and early access before the public launch."
        actionLabel="Join the waitlist"
        secondary={{ label: "Read the terms", to: "/terms" }}
      />
    </>
  );
}
