import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Handshake,
  Newspaper,
  Check,
} from "lucide-react";
import PageHero from "../Components/Page/PageHero";
import PageSection from "../Components/Page/PageSection";
import { pageMeta } from "../Lib/pages";
import { submitContactMessage, type ContactTopic } from "../Lib/contact";
import {
  Seo,
  breadcrumbSchema,
  localBusinessSchema,
  organizationSchema,
  webPageSchema,
} from "../Lib/seo";

const PATH = "/contact";
const meta = pageMeta(PATH);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: PATH },
];

const topics: { value: ContactTopic; label: string }[] = [
  { value: "delivery", label: "Delivery support" },
  { value: "rider", label: "Rider onboarding" },
  { value: "business", label: "Business or partnerships" },
  { value: "press", label: "Press enquiry" },
  { value: "other", label: "Something else" },
];

const field =
  "rd-inset w-full px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-muted-2 focus:border-blue-line focus:ring-2 focus:ring-blue/15";

export default function Contact() {
  /* /contact?topic=press and friends arrive with the select already set. */
  const [searchParams] = useSearchParams();
  const requestedTopic = searchParams.get("topic");
  const initialTopic: ContactTopic = topics.some((t) => t.value === requestedTopic)
    ? (requestedTopic as ContactTopic)
    : "delivery";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    topic: initialTopic,
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    setForm((current) =>
      current.topic === initialTopic ? current : { ...current, topic: initialTopic },
    );
  }, [initialTopic]);

  const update =
    (field: keyof typeof form) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) =>
      setForm((current) => ({ ...current, [field]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.message.trim().length < 10) {
      setError("Please add a little more detail to your message.");
      return;
    }

    setStatus("sending");

    const result = await submitContactMessage({
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      topic: form.topic,
      message: form.message,
      website: form.website,
    });

    if ("error" in result) {
      setError(result.error);
      setStatus("idle");
      return;
    }

    setStatus("sent");
  };

  const contactCard =
    "rd-card rd-card--lift flex items-start gap-3 p-5 transition-colors";

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={PATH}
        jsonLd={[
          webPageSchema({ path: PATH, title: meta.title, description: meta.description }),
          organizationSchema(),
          localBusinessSchema(),
          breadcrumbSchema(crumbs),
        ]}
      />

      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to a human{" "}
            <span className="text-muted">at Ridely</span>
          </>
        }
        intro={
          <p>
            Delivery question, rider application, business account or a press
            request — this page goes to the same small team building the product.
            Pick the topic that fits and we will route it to the right person.
          </p>
        }
        crumbs={crumbs}
      />

      <section className="rd-band rd-band--tint px-4 pb-16 pt-12 md:px-8">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-start">
          {/* Form */}
          <div className="rd-panel p-6 md:p-8">
            {status === "sent" ? (
              <div className="py-10 text-center">
                <div
                  className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-tint text-blue"
                  aria-hidden="true"
                >
                  <Check className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <h2 className="rd-h2 text-xl text-ink">Message received</h2>
                <p className="rd-body mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  Thank you — your message is with the team. If it is urgent, call{" "}
                  <a href="tel:+2349165032925" className="rd-link font-semibold text-blue">
                    +234 916 503 2925
                  </a>{" "}
                  and we will pick it up faster.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      topic: initialTopic,
                      message: "",
                      website: "",
                    });
                  }}
                  className="rd-link mt-6 text-sm font-semibold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="rd-eyebrow mb-2 block">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={update("name")}
                      className={field}
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="rd-eyebrow mb-2 block">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={update("email")}
                      className={field}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-phone" className="rd-eyebrow mb-2 block">
                      Phone <span className="normal-case">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      className={field}
                      placeholder="0803 000 0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-topic" className="rd-eyebrow mb-2 block">
                      What is it about?
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={update("topic")}
                      className={field}
                    >
                      {topics.map((topic) => (
                        <option key={topic.value} value={topic.value}>
                          {topic.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="rd-eyebrow mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={update("message")}
                    className={`${field} resize-y`}
                    placeholder="Tell us what you need. If it is about a delivery, include the trip ID and the pickup area."
                  />
                </div>

                {/* Honeypot — hidden from people, filled by bots. */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={update("website")}
                  />
                </div>

                {error ? (
                  <p className="text-sm text-red-600" role="alert">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rd-btn rd-btn--primary w-full disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
                <p className="text-xs leading-relaxed text-muted">
                  We use your details only to answer this message. See the{" "}
                  <Link to="/privacy-policy" className="rd-link">
                    privacy policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>

          {/* Details */}
          <div className="space-y-4">
            <a href="tel:+2349165032925" className={`${contactCard} hover:bg-paper-2`}>
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-blue-tint text-blue">
                <Phone className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>
                <span className="rd-h3 block text-sm text-ink">Call us</span>
                <span className="mt-1 block text-sm text-muted">+234 916 503 2925</span>
              </span>
            </a>

            <a
              href="mailto:Ridely.inc@gmail.com"
              className={`${contactCard} hover:bg-paper-2`}
            >
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-blue-tint text-blue">
                <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>
                <span className="rd-h3 block text-sm text-ink">Email</span>
                <span className="mt-1 block break-all text-sm text-muted">
                  Ridely.inc@gmail.com
                </span>
              </span>
            </a>

            <div className="rd-card flex items-start gap-3 p-5">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-blue-tint text-blue">
                <MapPin className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>
                <span className="rd-h3 block text-sm text-ink">Office</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                  19 Ewanbor Street,
                  <br />
                  Port Harcourt, Rivers State,
                  <br />
                  Nigeria
                </span>
              </span>
            </div>

            <div className="rd-card flex items-start gap-3 p-5">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-blue-tint text-blue">
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>
                <span className="rd-h3 block text-sm text-ink">
                  While we are pre-launch
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                  Ridely is not yet taking live bookings in Port Harcourt. For launch
                  updates, join the{" "}
                  <Link to="/" className="rd-link">
                    waitlist
                  </Link>
                  ; for anything else, this page is the fastest route to us.
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <PageSection
        id="partnerships"
        tone="paper"
        title="Partnerships and fleet owners"
        intro='If you run a shop, a restaurant, a pharmacy or a fleet of bikes, the business conversation is different from a customer support question.'
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rd-card p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-blue-tint text-blue">
              <Handshake className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="rd-h3 mt-4 text-base text-ink">Business accounts</h3>
            <p className="rd-body mt-2 text-sm leading-relaxed text-muted">
              Bulk bookings, scheduled pickups and monthly billing for businesses
              that send regularly. Choose "Business or partnerships" in the form
              above and tell us your weekly volume.
            </p>
            <Link
              to="/business-delivery"
              className="rd-link mt-3 inline-block text-sm font-semibold"
            >
              Read about Ridely for Business →
            </Link>
          </div>

          <div id="press" className="rd-card scroll-mt-28 p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-blue-tint text-blue">
              <Newspaper className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="rd-h3 mt-4 text-base text-ink">Press</h3>
            <p className="rd-body mt-2 text-sm leading-relaxed text-muted">
              For interviews, launch coverage or the Techstars story, choose "Press
              enquiry" in the form. We can share the company background, team
              details and product screenshots.
            </p>
          </div>
        </div>
      </PageSection>
    </>
  );
}