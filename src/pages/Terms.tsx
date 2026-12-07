import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import { Callout } from "../Components/Page/blocks";
import { pageMeta } from "../Lib/pages";
import { Seo, breadcrumbSchema, webPageSchema } from "../Lib/seo";

const PATH = "/terms";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Terms of Service", path: PATH },
];

interface TermSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

const sections: TermSection[] = [
  {
    heading: "1. Who these terms are between",
    paragraphs: [
      "These terms are an agreement between you and Ridely (\"Ridely\", \"we\", \"us\"), a delivery business operating from 19 Ewanbor Street, Port Harcourt, Rivers State, Nigeria.",
      "They apply when you use the Ridely website or app to book, send or receive a delivery, when you hold a Ridely business account, and when you ride for Ridely as a delivery partner. By using the service you accept these terms. If you do not accept them, do not use the service.",
    ],
  },
  {
    heading: "2. Using Ridely",
    paragraphs: [
      "You must be at least 18 years old to open an account, book a delivery or ride as a partner. The details you give us must be accurate, and you are responsible for what happens under your account.",
      "You agree not to use Ridely for anything unlawful, to book deliveries for items you are not allowed to send, or to interfere with the platform, the riders or other users.",
    ],
  },
  {
    heading: "3. Bookings and pricing",
    paragraphs: [
      "When you book a delivery, Ridely shows a quote before you confirm. That quote is based on the pickup and drop-off you entered, the parcel size you described and any waiting time included in the booking. The confirmed quote is the price for that trip.",
      "If the parcel is materially different from what was described — heavier, larger, or a different category of item — the rider may decline the trip. A new booking with a corrected description is required.",
      "Prices, coverage areas and available services may change. Changes do not affect a delivery you have already confirmed.",
    ],
  },
  {
    heading: "4. What you may not send",
    paragraphs: [
      "Ridely does not carry cash or negotiable instruments, live animals, firearms or ammunition, flammable or hazardous materials, illegal drugs, or anything unlawful under Nigerian law. Perishable items may be refused where the trip cannot reasonably preserve them.",
      "A rider may inspect a parcel before accepting it. If a prohibited item is found, the trip is cancelled and no refund is due for the cancelled leg.",
    ],
  },
  {
    heading: "5. Pickup and delivery",
    paragraphs: [
      "You are responsible for packaging the parcel so that it survives normal transport, and for providing an accurate address, landmark and reachable phone number for the recipient.",
      "Delivery is complete when the parcel is handed over at the agreed address and the handover is confirmed. If the recipient cannot be reached or refuses the parcel, the trip is recorded as undelivered and we will contact you about the next step.",
      "Estimated arrival times are estimates. They are based on distance, traffic and rider availability, and they are not a guarantee of a specific time.",
    ],
  },
  {
    heading: "6. Riders",
    paragraphs: [
      "Riders are independent delivery partners, not employees of Ridely. Riders choose when to go online and which requests to accept.",
      "Riders must complete identity and vehicle verification, keep their details current, ride legally and safely, and handle parcels with reasonable care. Riders must not open, keep or redirect a parcel, and must follow the handover process recorded in the app.",
      "Ridely may suspend or remove a rider who breaches these terms, fails verification, or is the subject of repeated substantiated complaints.",
    ],
  },
  {
    heading: "7. Payment, cancellation and refunds",
    paragraphs: [
      "Payment can be made by cash on delivery, card, bank transfer or mobile money. Business accounts may be invoiced monthly.",
      "You may cancel a booking before a rider collects the parcel at no charge. Once the parcel is in transit, a cancellation is charged according to the distance already travelled, because the work has already been done.",
      "If Ridely cannot complete a delivery for a reason within our control, the trip is not charged in full. Refunds are returned through the original payment method where possible.",
    ],
  },
  {
    heading: "8. Protection policy and claims",
    paragraphs: [
      "Every delivery is covered under Ridely's standard protection policy. Cover applies to the value you declare when booking. Items that were not declared, prohibited items and cash are not covered.",
      "Loss or damage must be reported to support as soon as reasonably practicable, quoting the trip ID, and the packaging should be kept until the claim is resolved. Claims are assessed against the pickup condition, route and handover record for that trip.",
      "The policy covers the declared value of the item. It does not cover consequential losses — for example, a missed deadline or lost business caused by a late or failed delivery.",
    ],
  },
  {
    heading: "9. Liability",
    paragraphs: [
      "Ridely is responsible for delivering your parcel with reasonable care. Our liability for a delivery is limited to the remedy available under the protection policy for that trip.",
      "We are not liable for losses caused by inaccurate addresses or contact details, parcels that were inadequately packaged, prohibited items, or events outside our reasonable control, including road closures, severe weather, civil disruption or network failure.",
      "Nothing in these terms limits liability that cannot be limited under Nigerian law.",
    ],
  },
  {
    heading: "10. Intellectual property",
    paragraphs: [
      "The Ridely name, logo, website, app and its contents belong to Ridely or its licensors. You may use the service for its intended purpose, but you may not copy, resell, scrape or reverse-engineer the platform without our written permission.",
    ],
  },
  {
    heading: "11. Suspension and termination",
    paragraphs: [
      "We may suspend or close an account that breaches these terms, is used for fraud, repeatedly causes delivery problems, or is required to be restricted by law. Where it is reasonable to do so, we will tell you why.",
      "You may stop using the service at any time. Closing an account does not affect obligations that arose before it closed, including unpaid charges or open claims.",
    ],
  },
  {
    heading: "12. Governing law and disputes",
    paragraphs: [
      "These terms are governed by the laws of the Federal Republic of Nigeria. Disputes will first be raised with our support team so we can resolve them directly. If that fails, the courts of Rivers State have jurisdiction.",
    ],
  },
  {
    heading: "13. Changes to these terms",
    paragraphs: [
      "We may update these terms as the service changes. The date at the top of this page shows the current version. Material changes will be communicated before they take effect where we can reasonably do so.",
    ],
  },
  {
    heading: "14. Contact",
    paragraphs: [
      "Questions about these terms can be sent through the contact page or to Ridely.inc@gmail.com. Our office is at 19 Ewanbor Street, Port Harcourt, Rivers State.",
    ],
  },
];

export default function Terms() {
  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={PATH}
        jsonLd={[
          webPageSchema({ path: PATH, title: meta.title, description: meta.description }),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        intro={
          <p>
            The agreement between you and Ridely when you book a delivery,
            receive a package, hold a business account or ride as a delivery
            partner. Written in plain English where possible.
          </p>
        }
        crumbs={crumbs}
      />

      <PageSection>
        <Callout title="Pre-launch version">
          Ridely is preparing to launch in Port Harcourt. These terms describe how
          the service will operate at launch and may be updated before the first
          public bookings. The date below shows the current version.
        </Callout>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.heading} className="scroll-mt-28">
              <h2 className="rd-h3 text-lg text-ink sm:text-xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="rd-body text-sm leading-relaxed text-muted"
                                      >
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.list ? (
                <ul className="rd-body mt-3 list-disc space-y-1 pl-6 text-sm text-muted">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <p className="rd-body mt-12 text-sm text-muted">
          Last updated: 4 December 2026
        </p>
      </PageSection>
    </>
  );
}
