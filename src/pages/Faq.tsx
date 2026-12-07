import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import CtaBand, { RelatedLinks } from "../Components/Page/CtaBand";
import FaqAccordion from "../Components/Page/FaqAccordion";
import { pageMeta } from "../Lib/pages";
import { Seo, breadcrumbSchema, faqSchema, webPageSchema } from "../Lib/seo";

const PATH = "/faq";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Help centre", path: PATH },
];

const sections = [
  {
    id: "sending",
    title: "Sending a package",
    items: [
      {
        question: "What kind of packages can I send with Ridely?",
        answer:
          "Documents, envelopes, small bags and medium boxes — food, cosmetics, clothing, phone accessories and vehicle parts are all normal. Prohibited items are live animals, hazardous or flammable materials, cash and anything illegal.",
      },
      {
        question: "Is there a size or weight limit?",
        answer:
          "Ridely moves parcels by motorcycle, so the practical limit is what can be carried safely in one trip. A carton that needs two hands and a pillion passenger is a different booking. Describe the parcel when you book and the app will tell you if it needs a larger vehicle.",
      },
      {
        question: "How should I package my parcel?",
        answer:
          "Seal it properly and label it with the recipient's name and phone number. For food, use a container that will not leak if the bike leans. For fragile items, wrap in something that absorbs a bump — a phone screen in a paper envelope is a claim waiting to happen.",
      },
      {
        question: "Can someone else hand over the parcel at pickup?",
        answer:
          "Yes, as long as the parcel matches what was booked. The rider records the pickup condition, and the trip is attached to the booking account, not to whoever physically handed it over.",
      },
      {
        question: "Can I send to a recipient without a smartphone?",
        answer:
          "Yes. The recipient needs a phone number and an address, not an account. They get a call or message when the rider is close.",
      },
    ],
  },
  {
    id: "tracking",
    title: "Tracking and delivery",
    items: [
      {
        question: "Can I track my delivery in real time?",
        answer:
          "Yes. Every delivery includes live GPS tracking, so the sender and the recipient can follow the rider from pickup to drop-off. The tracking session opens when a rider accepts the trip and closes when the handover is confirmed.",
      },
      {
        question: "How long does a delivery take?",
        answer:
          "Most trips inside Port Harcourt finish in under 30 minutes once a rider is assigned. Cross-town runs at peak hours take longer, and the estimate you see is based on the actual route rather than a city-wide average.",
      },
      {
        question: "What happens if the recipient is not around?",
        answer:
          "The rider calls the number on the booking. If nobody can receive the parcel, the trip is logged as undelivered with the reason, and support can help you rebook or arrange collection. The parcel does not simply disappear with the rider.",
      },
      {
        question: "Who delivers my package?",
        answer:
          "A verified Ridely rider — checked before joining the fleet, with the trip, route and handover recorded against their account.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payment, pricing and protection",
    items: [
      {
        question: "How much does a delivery cost?",
        answer:
          "The quote is based on distance between pickup and drop-off, parcel size and any waiting time. The full price is shown before you confirm the booking, and it does not change at the door.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "Cash on delivery, debit and credit cards, bank transfer and mobile money. Business accounts can be invoiced monthly instead of paying per trip.",
      },
      {
        question: "Is my package insured?",
        answer:
          "Every delivery is covered under Ridely's standard protection policy, which applies to the value declared at booking. Cash and prohibited items are not covered, and undeclared high-value items are not covered as the item they actually were.",
      },
      {
        question: "Can the recipient pay instead of the sender?",
        answer:
          "Yes. Cash on delivery puts the payment on the recipient, and the rider collects at handover. For business accounts, the account holder can be billed monthly regardless of who receives the parcel.",
      },
    ],
  },
  {
    id: "riders",
    title: "Riders",
    items: [
      {
        question: "How do I become a Ridely rider?",
        answer:
          "Join the rider waitlist, complete verification and go through app setup. You need to be 18 or older, have a smartphone, and ride your own motorcycle. Fleet owners with several bikes join through the business side.",
      },
      {
        question: "Do riders choose their own hours?",
        answer:
          "Yes. You go online when you want to work. There is no shift roster, and the requests you see depend on where you are and how many customers are booking nearby.",
      },
      {
        question: "How do riders get paid?",
        answer:
          "Each trip records its own payout, shown before the rider accepts it. Completed trips are settled on the schedule confirmed during onboarding, and the trip history stays visible in the app.",
      },
      {
        question: "What protects a rider from a false accusation?",
        answer:
          "Every trip carries a record: pickup condition, route, timestamps and the handover confirmation. Disputes are checked against that record, and accounts that repeatedly cause problems are removed from the platform.",
      },
    ],
  },
  {
    id: "problems",
    title: "When something goes wrong",
    items: [
      {
        question: "What do I do if a package is damaged?",
        answer:
          "Report it to support as soon as you notice, quoting the trip ID from the app. The pickup condition recorded by the rider, the route and the handover are what the claim is checked against. Keep the packaging until the claim is resolved.",
      },
      {
        question: "What if a package does not arrive?",
        answer:
          "Open the trip in the app and contact support with the trip ID. The last recorded handover tells the team where the parcel was last seen, which is the difference between a search and a guess. If it is confirmed lost, the claim goes through the protection policy.",
      },
      {
        question: "Can I cancel a delivery after booking?",
        answer:
          "You can cancel before a rider collects. Once the trip is under way, the outcome depends on how far the parcel travelled — a cancellation after pickup is not a full refund, because the work has already been done.",
      },
      {
        question: "How do I report a rider or a customer?",
        answer:
          "Use the contact form and choose the topic that fits, or call the support line. Include the trip ID so the report is attached to the actual delivery rather than a description of it.",
      },
    ],
  },
  {
    id: "partners",
    title: "Business and partners",
    items: [
      {
        question: "Do you work with small businesses?",
        answer:
          "Yes — shops, pharmacies, food vendors and online sellers are a core part of the plan. Business accounts get bulk booking, scheduled pickups, a shared dashboard and monthly invoicing.",
      },
      {
        question: "Can my fleet join Ridely?",
        answer:
          "Fleet owners with several bikes can join through the business side. Fleet riders still go through the same verification and safety standard as everyone else.",
      },
      {
        question: "Is Ridely available outside Port Harcourt?",
        answer:
          "Not yet. Port Harcourt is the launch city, and intercity routes to Lagos and Abuja open after it. The waitlist is how route and area priority is decided.",
      },
    ],
  },
];

const allFaqs = sections.flatMap((section) => section.items);

export default function Faq() {
  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={PATH}
        jsonLd={[
          webPageSchema({ path: PATH, title: meta.title, description: meta.description }),
          faqSchema(allFaqs),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="Help centre"
        title={
          <>
            Answers,{" "}
            <span className="text-muted">without the runaround</span>
          </>
        }
        intro={
          <p>
            Everything customers and riders ask most, grouped by topic. If your
            question is not here, the contact page reaches a person — not a bot
            with three suggested articles.
          </p>
        }
        crumbs={crumbs}
      />

      {sections.map((section, index) => (
        <PageSection
          key={section.id}
          id={section.id}
          tone={index % 2 === 1 ? "raised" : "dark"}
          title={section.title}
        >
          <FaqAccordion items={section.items} />
        </PageSection>
      ))}

      <CtaBand
        title="Still stuck?"
        copy="Send us the question with a trip ID if you have one. A person reads it, and the answer comes from the team that runs the deliveries."
        actionLabel="Join the waitlist"
        secondary={{ label: "Contact support", to: "/contact" }}
      />

      <PageSection title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/how-it-works",
              title: "How to send a package",
              description: "Booking, packaging, handover and tracking, step by step.",
            },
            {
              to: "/pricing",
              title: "Pricing and protection",
              description: "How quotes are built, payment methods and what the policy covers.",
            },
            {
              to: "/terms",
              title: "Terms of service",
              description: "The contractual version of the answers on this page.",
            },
            {
              to: "/contact",
              title: "Contact the team",
              description: "Support, rider onboarding, business accounts and press.",
            },
          ]}
        />
      </PageSection>
    </>
  );
}
