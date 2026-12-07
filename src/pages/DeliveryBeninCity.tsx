import {
  FileText,
  Utensils,
  ShoppingBag,
  Wrench,
} from "lucide-react";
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

const PATH = "/delivery-benin-city";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Delivery in Port Harcourt", path: PATH },
];

const areas = [
  "GRA",
  "Ring Road",
  "Woji",
  "Diobu",
  "Trans Amadi",
  "Rumuola",
  "Elelenwo",
  "Rumuomasi",
  "Eldership",
  "Waterlines",
  "Old Aba Road",
  "Olu Obasanjo Road",
  "Rukpokwu",
  "Rumuigbo",
  "Choba",
];

const canCarry = [
  {
    title: "Documents and paperwork",
    body: "Land documents, bank forms, contracts, transcripts and school results — the things you would rather not put in a bus and hope for the best.",
    icon: <FileText className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Food and groceries",
    body: "Restaurant orders, market runs, birthday cakes and the soup your mother insists you collect. Packed properly, moved quickly.",
    icon: <Utensils className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Fashion, cosmetics and online orders",
    body: "Clothing, shoes, wigs, skincare and the returns your customers keep sending back. Ideal for sellers working out of Instagram and WhatsApp.",
    icon: <ShoppingBag className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Spare parts and shop stock",
    body: "Phone screens, vehicle parts, salon supplies and small shop restocks — collected from the market and delivered to the counter.",
    icon: <Wrench className="h-4 w-4" aria-hidden="true" />,
  },
];

const faqItems = [
  {
    question: "Which parts of Port Harcourt will Ridely cover?",
    answer:
      "We are opening with the built-up parts of the city: GRA, Ring Road, Woji, Diobu, Trans Amadi, Rumuola, Elelenwo, Rumuomasi, Eldership, Waterlines, Old Aba Road, Olu Obasanjo Road, Rukpokwu, Rumuigbo and Choba. If you are just outside that ring, join the waitlist and tell us your area — the zones we open first are chosen by where the requests come from.",
  },
  {
    question: "How long does a delivery take inside Port Harcourt?",
    answer:
      "Most trips inside the ring road finish in under 30 minutes, and longer cross-town runs are quoted with a time window when you book. Traffic around Ring Road, Aba Road and the Iwofu junction at peak hours is the main thing that moves that number, which is why the estimate you see is based on the actual route rather than a flat promise.",
  },
  {
    question: "Do you pick up from my house, or do I bring the parcel somewhere?",
    answer:
      "The rider comes to you. You enter the pickup address — home, office, shop or market stall — and hand the parcel over there. There is no depot to visit and no bus park to negotiate with.",
  },
  {
    question: "Can I send something to a recipient who does not have the app?",
    answer:
      "Yes. The recipient only needs a phone number and an address. They get a call or message when the rider is close, and they do not need an account to receive a package.",
  },
  {
    question: "What can't I send?",
    answer:
      "Live animals, hazardous or flammable materials, cash, and anything illegal are not allowed. High-value items should be declared when you book so they are covered properly under the standard protection policy.",
  },
];

export default function DeliveryBeninCity() {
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
            name: "Dispatch rider and courier service in Port Harcourt",
            description:
              "Doorstep pickup and delivery of documents, food, parcels and shop stock across Port Harcourt, with live GPS tracking and a price quoted before booking.",
          }),
          faqSchema(faqItems),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="Port Harcourt delivery"
        title={
          <>
            A dispatch rider in Port Harcourt,{" "}
            <span className="text-muted">booked in under a minute</span>
          </>
        }
        intro={
          <p>
            Ridely is a courier and dispatch service built for Port Harcourt
            streets — not a Lagos platform with a Port Harcourt pin dropped on the
            map. Tell us where to pick up and where to drop off, see the full
            price before you confirm, and follow the rider on a live map until
            the parcel is in the right hands.
          </p>
        }
        crumbs={crumbs}
        actions={
          <>
            <WaitlistButton label="Join the Port Harcourt waitlist" />
            <SecondaryLink to="/pricing">See how pricing works</SecondaryLink>
          </>
        }
      />

      <PageSection
        title="What a rider will carry for you"
        intro="If it fits on a motorcycle and it is legal, it is probably a Ridely delivery. These are the four things Port Harcourt sends most."
      >
        <FeatureGrid items={canCarry} columns={4} />
      </PageSection>

      <PageSection
        id="areas"
        tone="raised"
        title="Where we ride in Port Harcourt"
        intro="Our first coverage zone is the built-up city — from GRA and Woji out to Trans Amadi, Rumuola and Elelenwo. If your street is inside that ring, a rider can reach it."
      >
        <ChipList items={areas} />
        <p className="rd-body mt-6 text-sm leading-relaxed text-muted">
          Delivery pricing is based on the distance between pickup and drop-off,
          not on which neighbourhood you are in, so a short trip from Woji to
          Ring Road costs less than a long run from GRA to Choba. There is no
          zone surcharge hiding in the total. Areas beyond the city — and the
          wider Rivers State towns — are not part of the launch
          coverage; they will be added as routes rather than pretending a rider
          can make a two-hour trip before lunch.
        </p>
      </PageSection>

      <PageSection
        id="how"
        title="How a delivery works"
        intro="Four steps, no phone calls to a dispatch office, no haggling at the park."
      >
        <StepList
          steps={[
            {
              title: "Enter the pickup and the drop-off",
              body: "Type both addresses, add the recipient's phone number, and describe the parcel — an envelope, a small bag, a box. Saved addresses make repeat deliveries one tap.",
            },
            {
              title: "See the full quote before you confirm",
              body: "Ridely prices the actual route. The number on the screen is what you pay; there is no renegotiation when the rider arrives.",
            },
            {
              title: "A verified rider collects it",
              body: "Riders are vetted before they join the fleet. You see who is coming, and the parcel is checked at pickup so the condition is clear from the start.",
            },
            {
              title: "Follow it, then sign for it",
              body: "Live GPS tracking shows the rider moving through the city. The recipient gets a notification when the rider is close and confirms the handover in the app.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        id="doorstep"
        tone="raised"
        title="Doorstep pickup, not a walk to the park"
        intro="The usual way to send a parcel in Port Harcourt is to find someone going to the park, hand your package to a stranger, and call the recipient to say it is on the way. It works until it doesn't."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              Bus-park dispatch has three problems that no amount of goodwill
              fixes. There is no record of what was handed over, no way to know
              where the parcel actually is between cities, and nobody accountable
              if it arrives open or does not arrive at all. The price is also a
              conversation, and the number depends on who you happen to meet.
            </p>
            <p>
              Ridely replaces that with a booking: a named rider, a fixed price,
              a live location and a delivery record attached to your phone
              number. If something goes wrong, there is a trip ID to point at
              instead of a description of a man in a yellow shirt.
            </p>
          </div>
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              For businesses, the difference compounds. A pharmacy that sends
              twenty parcels a week cannot keep a mental list of which rider took
              what. Ridely keeps that list for you, and lets you book the next
              delivery without starting from a blank WhatsApp chat.
            </p>
            <p>
              We are opening in Port Harcourt first because it is home. The riders
              know the shortcuts through Diobu at 5pm, the streets around Ring
              Road that flood in the rainy season, and which market gates are
              actually open in the morning.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection
        title="What a delivery costs"
        intro="Distance decides most of the price. Parcel size and any waiting time at pickup make up the rest, and the full number is shown before you book."
      >
        <p className="rd-body text-sm leading-relaxed text-muted">
          A short hop inside GRA is a different job from a cross-town run to
          Choba, and the quote reflects that rather than charging everyone the
          same flat fee. Cards, bank transfer, mobile money and cash are all
          accepted, and business accounts can be billed monthly instead of paying
          per trip. Read the{" "}
          <a
            href="/pricing"
            className="rd-link font-semibold"
                      >
            full pricing explainer
          </a>{" "}
          for what changes the number and what the standard protection policy
          covers.
        </p>
      </PageSection>

      <PageSection
        tone="raised"
        title="Questions people ask before their first ride"
      >
        <FaqAccordion items={faqItems} />
      </PageSection>

      <PageSection title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/same-day-delivery",
              title: "Same-day and express delivery",
              description:
                "When the parcel cannot wait until tomorrow — what express means in practice and how the timing works.",
            },
            {
              to: "/pricing",
              title: "How Ridely pricing works",
              description:
                "Distance bands, parcel size, payment methods and the standard protection policy, explained without fine print.",
            },
            {
              to: "/business-delivery",
              title: "Delivery for your business",
              description:
                "Bulk pickups, scheduled runs and monthly billing for shops, pharmacies and food vendors.",
            },
            {
              to: "/ride-with-ridely",
              title: "Ride with Ridely",
              description:
                "Join the rider fleet in Port Harcourt and earn on trips you choose to accept.",
            },
          ]}
        />
      </PageSection>

      <CtaBand
        title="Be there when Port Harcourt goes live"
        copy="We are onboarding riders and opening the waitlist in launch order. Join now and we will tell you the day your area is switched on — including the first-week delivery pricing."
        actionLabel="Join the waitlist"
        secondary={{ label: "Contact the team", to: "/contact" }}
      />
    </>
  );
}
