import { useState, type FormEvent } from "react";
/* Contact card shell adapted from Uiverse.io by guilhermeyohan - https://uiverse.io/guilhermeyohan/fresh-newt-22
   MIT License, Copyright (c) guilhermeyohan (Guilherme Yohan) */
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { Band, Eyebrow } from "./UI/rd";

const socialLinks = [
  { href: "https://www.facebook.com/ridely", icon: FaFacebook, label: "Facebook" },
  { href: "https://twitter.com/ridely", icon: FaTwitter, label: "Twitter" },
  { href: "https://www.instagram.com/ridely", icon: FaInstagram, label: "Instagram" },
  { href: "https://www.linkedin.com/company/ridely", icon: FaLinkedin, label: "LinkedIn" },
  { href: "https://github.com/Ridely-LTD", icon: FaGithub, label: "GitHub" },
];

/* Underline fields, per the adapted Uiverse card. */
const field = "rd-sub-input";

export default function ContactCTA() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Ridely Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:Ridely.inc@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <Band id="Contact" tone="tint" className="pb-24 pt-20 md:pt-24">
      {/* Hand-off from the journal band above: the tint dissolves into this
          section rather than meeting it on a hard edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24"
        style={{
          background:
            "linear-gradient(to bottom, var(--paper-2) 0%, transparent 100%)",
          zIndex: 0,
        }}
      />

      <div className="relative z-1 mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <Eyebrow index="07">Get in touch</Eyebrow>
          <h2 className="rd-display mt-4 text-3xl text-ink sm:text-4xl">
            Let's build the delivery
            <br />
            infrastructure together.
          </h2>
          <p className="rd-body mt-5 max-w-lg text-base text-muted md:text-[1.05rem]">
            Partnership, press, or a question about a shipment — send it here and
            a person on the team replies.
          </p>

          <dl className="mt-8 divide-y divide-line border-y border-line">
            <div className="flex items-center justify-between py-3.5">
              <dt className="rd-eyebrow">Email</dt>
              <dd>
                <a
                  href="mailto:Ridely.inc@gmail.com"
                  className="rd-link text-sm text-ink"
                >
                  Ridely.inc@gmail.com
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between py-3.5">
              <dt className="rd-eyebrow">Phone</dt>
              <dd>
                <a href="tel:+2349165032925" className="rd-link text-sm text-ink">
                  +234 916 503 2925
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between py-3.5">
              <dt className="rd-eyebrow">Office</dt>
              <dd className="text-sm text-ink-2">19 Ewanbor Street, Port Harcourt</dd>
            </div>
          </dl>

          <ul className="mt-8 flex gap-2">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-line bg-card text-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="rd-sub-card">
          <p className="rd-sub-title">SUBSCRIBE</p>
          <div>
              <label htmlFor="contact-name" className="sr-only">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={field}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="sr-only">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={field}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="sr-only">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${field} resize-none`}
                placeholder="How can we help?"
              />
            </div>
            <button type="submit" className="rd-sub-btn">
              SUBMIT
            </button>
        </form>
      </div>
    </Band>
  );
}