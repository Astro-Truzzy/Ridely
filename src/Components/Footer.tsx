import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { ArrowRight, Facebook, Instagram, Github, Linkedin, Twitter } from "lucide-react";
import ridelyLogo from "../assets/brand";
import { useWaitlistModal } from "../context/WaitlistModalContext";

const companyLinks = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about" },
  { label: "Delivery in Port Harcourt", to: "/delivery-benin-city" },
  { label: "Pricing", to: "/pricing" },
  { label: "Ridely for Business", to: "/business-delivery" },
  { label: "Blog", to: "/blog" },
];

const supportLinks = [
  { label: "Contact", to: "/contact" },
  { label: "Help centre", to: "/faq" },
  { label: "How it works", to: "/how-it-works" },
  { label: "Ride with Ridely", to: "/ride-with-ridely" },
  { label: "Get the app", to: "/app" },
];

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Service", to: "/terms" },
  { label: "Cookie Policy", to: "/privacy-policy#cookies" },
];

const socialLinks = [
  { href: "https://www.facebook.com/ridely", icon: Facebook, label: "Facebook" },
  { href: "https://twitter.com/ridely", icon: Twitter, label: "Twitter" },
  { href: "https://www.instagram.com/ridely", icon: Instagram, label: "Instagram" },
  { href: "https://www.linkedin.com/company/ridely", icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com/Ridely-LTD", icon: Github, label: "GitHub" },
];

const colHead = "rd-eyebrow block";
const colLink =
  "text-sm text-on-ink-muted transition-colors hover:text-on-ink";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { open } = useWaitlistModal();

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const subject = encodeURIComponent("Ridely Newsletter Signup");
    const body = encodeURIComponent(
      `Please add me to the Ridely newsletter: ${email}`,
    );
    window.location.href = `mailto:Ridely.inc@gmail.com?subject=${subject}&body=${body}`;
    setEmail("");
  };

  return (
    <footer className="rd-band rd-band--ink rd-seam pt-16 pb-8 md:pt-20">
      <div aria-hidden="true" className="rd-tex rd-tex--ink-dots" />

      <div className="relative z-1 mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <img
              src={ridelyLogo}
              alt="Ridely"
              className="h-14 w-auto brightness-0 invert md:h-16"
            />
            <p className="rd-body mt-5 max-w-xs text-sm leading-relaxed text-on-ink-muted">
              Fast, reliable, trackable package delivery — built for Nigerian
              streets.
            </p>
            <address className="mt-6 text-sm not-italic text-on-ink-muted">
              <p>19 Ewanbor Street, Port Harcourt, Nigeria.</p>
              <p className="mt-1">
                <a href="mailto:Ridely.inc@gmail.com" className={colLink}>
                  Ridely.inc@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:+2349165032925" className={colLink}>
                  +234 916 503 2925
                </a>
              </p>
            </address>
          </div>

          {/* Company */}
          <nav aria-label="Company">
            <span className={colHead}>Company</span>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={colLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support">
            <span className={colHead}>Support</span>
            <ul className="mt-4 space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={colLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter */}
          <div>
            <span className={colHead}>Stay updated</span>
            <p className="rd-body mt-4 text-sm text-on-ink-muted">
              Launch updates and delivery notes, when there's something to say.
            </p>
            <form onSubmit={handleNewsletter} className="mt-4 flex gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="min-w-0 flex-1 rounded-[10px] border border-white/12 bg-white/[0.06] px-3 py-2 text-sm text-on-ink outline-none transition-colors placeholder:text-on-ink-muted focus:border-blue-line focus:ring-2 focus:ring-blue/25"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[10px] bg-blue text-white transition-colors hover:bg-blue-press"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </form>

            <button
              type="button"
              onClick={() => open("customer")}
              className="rd-link mt-5 text-sm text-on-ink"
            >
              Join the waitlist →
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 flex flex-col items-center justify-between gap-6 pt-7 md:flex-row"
          style={{ borderTop: "1px solid rgba(255,255,255,0.10)" }}
        >
          <p className="text-sm text-on-ink-muted">
            © 2026 Ridely. All rights reserved.
          </p>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className={colLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-2">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/12 text-on-ink-muted transition-colors hover:border-white/25 hover:text-on-ink"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.7} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="rd-eyebrow mt-8 justify-center text-on-ink-muted">
          Made in Nigeria · Techstars alumni
        </p>
      </div>
    </footer>
  );
}