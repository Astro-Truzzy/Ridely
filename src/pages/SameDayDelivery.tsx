import { Clock, FileCheck, Pill, RefreshCw } from "lucide-react";
import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import CtaBand, { RelatedLinks } from "../Components/Page/CtaBand";
import FaqAccordion from "../Components/Page/FaqAccordion";
import WaitlistButton from "../Components/Page/WaitlistButton";
import { SecondaryLink } from "../Components/Page/buttons";
import { FeatureGrid, StepList } from "../Components/Page/blocks";
import { pageMeta } from "../Lib/pages";
import {
  Seo,
  breadcrumbSchema,
  faqSchema,
  servicePageSchema,
  webPageSchema,
} from "../Lib/seo";

const PATH = "/same-day-delivery";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Same-day delivery", path: PATH },
];

const useCases = [
  {
    title: "Documents that cannot wait",
    body: "Signed contracts, bank instructions, land papers and transcripts. The kind of paperwork that loses a whole day if it misses a deadline.",
    icon: <FileCheck className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Pharmacy and medical supplies",
    body: "Prescriptions and supplies that need to reach a patient today, collected from the pharmacy counter and handed straight to the person who needs them.",
    icon: <Pill className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Food that should not sit around",
    body: "Restaurant orders, cakes and cooked food packed for transport. A shorter trip is the difference between lunch and a story about lunch.",
    icon: <Clock className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Swaps and returns",
    body: "Online sellers in Port Harcourt deal with size swaps and returns every week. Book the pickup, get the item back the same day, close the order.",
    icon: <RefreshCw className="h-4 w-4" aria-hidden="true" />,
  },
];

const faqItems = [
  {
    question: "What does same-day delivery actually mean at Ridely?",
    answer:
      "It means the parcel is collected and delivered within the same working day inside Port Harcourt. Most trips finish in under 30 minutes once a rider is assigned, but ordering at 6pm for a cross-town drop means the honest answer is 45 minutes to an hour, not fifteen.",
  },
  {
    question: "How quickly can a rider reach my pickup point?",
    answer:
      "Pickup time depends on how many riders are near you and how far the nearest one has to travel. In the coverage zone the rider is usually on the way within minutes of you confirming the booking, and you can watch them approach on the live map.",
  },
  {
    question: "Can I schedule a delivery for later today?",
    answer:
      "Yes. You can book a pickup for a specific time instead of right now, which is what most businesses do for the 4pm–7pm rush. The quote is locked when you confirm the booking, not when the rider arrives.",
  },
  {
    question: "What slows a same-day delivery down?",
    answer:
      "Three things: distance, traffic and a recipient who cannot be reached. Aba Road and Olu Obasanjo Road are slow at peak hours, and a rider standing at a gate waiting for someone to pick up a phone is time nobody can drive back. Give a reachable number and a clear landmark.",
  },
  {
    question: "Is same-day more expensive than a normal delivery?",
    answer:
      "The trip is priced the same way as any other Ridely delivery — distance first, then parcel size. There is no separate 'express' surcharge buried in the total. You see the full quote before you confirm.",
  },
];

export default function SameDayDelivery() {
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
            name: "Same-day and express delivery in Port Harcourt",
            description:
              "Same-day pickup and delivery inside Port Harcourt, with live tracking and a distance-based quote shown before the booking is confirmed.",
            serviceType: "Same-day courier delivery",
          }),
          faqSchema(faqItems),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="Same-day & express"
        title={
          <>
            Same-day delivery in Port Harcourt,{" "}
            <span className="text-muted">without the waiting</span>
          </>
        }
        intro={
          <p>
            Some parcels cannot sit until tomorrow. A prescription, a signed
            document, a customer's order that has already been paid for — Ridely
            moves those across Port Harcourt today, with a rider you can see on the
            map and a price you agreed to before the trip started.
          </p>
        }
        crumbs={crumbs}
        actions={
          <>
            <WaitlistButton label="Get early access" />
            <SecondaryLink to="/delivery-benin-city">All Port Harcourt delivery</SecondaryLink>
          </>
        }
      />

      <PageSection
        title="When same-day is the whole point"
        intro="Most deliveries can wait a day. These are the ones that cause real damage when they do."
      >
        <FeatureGrid items={useCases} columns={4} />
      </PageSection>

      <PageSection
        id="how"
        tone="raised"
        title="How an express delivery runs"
        intro="There is no dispatch office to call and no queue to join. The speed comes from removing steps, not from driving dangerously."
      >
        <StepList
          steps={[
            {
              title: "Book now, or book for a time",
              body: "Enter the pickup and drop-off. If you choose 'now', the request goes to the nearest available rider. If you choose a time, it is queued so you are not thinking about it at 4:55pm.",
            },
            {
              title: "The nearest rider accepts",
              body: "The request goes to riders around your pickup point, not to a single depot. The one who accepts is the one closest to you, which is what keeps the pickup window short.",
            },
            {
              title: "Pickup, check, go",
              body: "The rider confirms the parcel at pickup — size, condition, and that it is sealed. You both see the same trip details from that moment.",
            },
            {
              title: "Live tracking to the door",
              body: "The recipient sees the rider approaching, gets a notification when they are close, and confirms the handover. If nobody is around, the trip does not quietly disappear — it is logged.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        title="What changes the arrival time"
        intro="We would rather tell you what actually moves the clock than promise a number that ignores Port Harcourt traffic."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-ink">Distance and route.</strong> A trip
              from Diobu to GRA is a different job from Woji to Choba.
              The quote is calculated on the real route, and the estimate you see
              is attached to that route rather than to a city-wide average.
            </p>
            <p>
              <strong className="font-semibold text-ink">Time of day.</strong> Mid-morning
              and early afternoon are the fastest windows. School run, close of
              business and the evening rush around Aba Road and Olu Obasanjo Road all
              add minutes that no rider can drive around.
            </p>
            <p>
              <strong className="font-semibold text-ink">Rider availability.</strong> At
              launch, coverage grows with the number of riders on the road. If
              your area has fewer riders online, the pickup estimate will say so
              instead of pretending otherwise.
            </p>
          </div>
          <div className="rd-body space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="font-semibold text-ink">The recipient.</strong> The single
              most common delay is a rider at a gate, calling a number that nobody
              picks up. Add a landmark in the drop-off notes — "second gate after
              the filling station", not just a street name — and the handover
              takes seconds instead of a phone call.
            </p>
            <p>
              <strong className="font-semibold text-ink">Parcel readiness.</strong> If the
              parcel is still being taped shut when the rider arrives, the trip
              starts late. Have it sealed and labelled before you book, especially
              for business pickups with several parcels going out at once.
            </p>
            <p>
              <strong className="font-semibold text-ink">Payment method.</strong> Cash on
              delivery means the rider waits while the recipient finds change.
              Prepaid trips — card, transfer or mobile money — close faster at the
              door.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection
        tone="raised"
        title="Same-day in the city, tracked between cities"
        intro="Same-day covers Port Harcourt. For Lagos and Abuja, Ridely is opening intercity routes with a handover chain you can follow."
      >
        <p className="rd-body text-sm leading-relaxed text-muted">
          The two services are deliberately separate. A rider cannot make a
          Port Harcourt–Lagos run before lunch, and pretending otherwise is how courier
          companies end up explaining missing parcels. Read the{" "}
          <a
            href="/intercity-delivery"
            className="rd-link font-semibold"
                      >
            intercity delivery page
          </a>{" "}
          for the routes being opened first and how the handover works.
        </p>
      </PageSection>

      <PageSection title="Same-day questions">
        <FaqAccordion items={faqItems} />
      </PageSection>

      <PageSection tone="raised" title="Keep reading">
        <RelatedLinks
          items={[
            {
              to: "/delivery-benin-city",
              title: "Dispatch riders in Port Harcourt",
              description:
                "The full picture: what we carry, which areas we cover and how doorstep pickup works.",
            },
            {
              to: "/pricing",
              title: "How pricing works",
              description:
                "What goes into a quote, how payment works and what the standard protection policy covers.",
            },
            {
              to: "/how-it-works",
              title: "How to send a package",
              description:
                "Packaging, labelling, handover and what to do if a delivery goes wrong.",
            },
            {
              to: "/business-delivery",
              title: "Same-day for your business",
              description:
                "Scheduled runs, bulk pickups and monthly billing for shops and food vendors.",
            },
          ]}
        />
      </PageSection>

      <CtaBand
        title="Book the first same-day run in your area"
        copy="Ridely opens in Port Harcourt first. Join the waitlist to get early access, and we will send the launch rates and coverage map before the public launch."
        actionLabel="Get early access"
        secondary={{ label: "Read the pricing page", to: "/pricing" }}
      />
    </>
  );
}
