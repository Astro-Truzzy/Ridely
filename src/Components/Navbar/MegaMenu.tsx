import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ridelyLogo from "../../assets/brand";
import { useWaitlistModal } from "../../context/WaitlistModalContext";
import type { WaitlistRole } from "../../Lib/waitlist";
import {
  ChevronRight,
  Package,
  Bike,
  Building2,
  ClipboardList,
  MapPin,
  Mail,
  HelpCircle,
  BookOpen,
} from "lucide-react";

type MenuTab = "services" | "partner" | "company" | "support";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LinkItem {
  label: string;
  /** Route + optional anchor, e.g. "/pricing#payments". */
  to?: string;
  /** Instead of navigating, open the waitlist modal. */
  action?: "waitlist";
  role?: WaitlistRole;
  bold?: boolean;
}

interface LinkColumn {
  heading: string;
  links: LinkItem[];
}

interface SidebarCta {
  icon: React.ReactNode;
  title: string;
  description: string;
  to?: string;
  action?: "waitlist";
}

const TABS: { id: MenuTab; label: string; shortLabel?: string }[] = [
  { id: "services", label: "Services" },
  { id: "partner", label: "Partner with Ridely", shortLabel: "Partner" },
  { id: "company", label: "Company" },
  { id: "support", label: "Support" },
];

const MENU_CONTENT: Record<MenuTab, LinkColumn[]> = {
  services: [
    {
      heading: "Delivery",
      links: [
        { label: "Express delivery", to: "/same-day-delivery", bold: true },
        { label: "Same-day delivery", to: "/same-day-delivery" },
        { label: "Doorstep delivery", to: "/delivery-benin-city#doorstep" },
        { label: "Bulk delivery", to: "/business-delivery#bulk" },
      ],
    },
    {
      heading: "Tracking",
      links: [
        { label: "Real-time tracking", to: "/app#tracking", bold: true },
        { label: "Live GPS updates", to: "/app#live-gps" },
        { label: "Delivery notifications", to: "/app#notifications" },
        { label: "Order history", to: "/app#order-history" },
      ],
    },
    {
      heading: "Payments",
      links: [
        { label: "Flexible payments", to: "/pricing#payments", bold: true },
        { label: "Cards & mobile money", to: "/pricing#payment-cards" },
        { label: "Cash on delivery", to: "/pricing#payment-cash-on-delivery" },
        { label: "Business billing", to: "/business-delivery#billing" },
      ],
    },
    {
      heading: "Safety",
      links: [
        { label: "Package insurance", to: "/pricing#insurance", bold: true },
        { label: "Verified riders", to: "/ride-with-ridely#requirements" },
        { label: "Secure handling", to: "/how-it-works#packaging" },
        { label: "Report an issue", to: "/contact?topic=delivery" },
      ],
    },
  ],
  partner: [
    {
      heading: "Riders",
      links: [
        { label: "Become a rider", to: "/ride-with-ridely", bold: true },
        { label: "How to join", to: "/ride-with-ridely#how-to-join" },
        { label: "Rider benefits", to: "/ride-with-ridely#benefits" },
        { label: "Safety guidelines", to: "/ride-with-ridely#safety" },
      ],
    },
    {
      heading: "Business",
      links: [
        { label: "Ridely for Business", to: "/business-delivery", bold: true },
        { label: "Bulk delivery", to: "/business-delivery#bulk" },
        { label: "Merchant onboarding", to: "/business-delivery#onboarding" },
        { label: "Partnership inquiry", to: "/contact#partnerships" },
      ],
    },
    {
      heading: "Fleet",
      links: [
        { label: "Fleet owners", to: "/business-delivery#fleet", bold: true },
        { label: "Fleet management", to: "/business-delivery#fleet" },
        { label: "Insurance partners", to: "/contact#partnerships" },
        { label: "Partner FAQ", to: "/faq#partners" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "How it works", to: "/how-it-works", bold: true },
        { label: "Join waitlist", action: "waitlist", role: "customer" },
        { label: "Contact partnerships", to: "/contact#partnerships" },
        { label: "Support", to: "/contact" },
      ],
    },
  ],
  company: [
    {
      heading: "About",
      links: [
        { label: "Our story", to: "/about#story", bold: true },
        { label: "Mission", to: "/about#mission" },
        { label: "Timeline", to: "/about#timeline" },
        { label: "How it works", to: "/how-it-works" },
      ],
    },
    {
      heading: "News",
      links: [
        { label: "Blog", to: "/blog", bold: true },
        { label: "Product updates", to: "/blog" },
        { label: "Press", to: "/contact#press" },
        { label: "Announcements", to: "/blog" },
      ],
    },
    {
      heading: "Community",
      links: [
        { label: "Testimonials", to: "/#testimonials", bold: true },
        { label: "Coverage map", to: "/delivery-benin-city#areas" },
        { label: "Cities", to: "/intercity-delivery#routes" },
        { label: "Join waitlist", action: "waitlist", role: "customer" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy policy", to: "/privacy-policy", bold: true },
        { label: "Terms of service", to: "/terms" },
        { label: "Cookie policy", to: "/privacy-policy#cookies" },
        { label: "Contact", to: "/contact" },
      ],
    },
  ],
  support: [
    {
      heading: "Help centre",
      links: [
        { label: "FAQ", to: "/faq", bold: true },
        { label: "How it works", to: "/how-it-works" },
        { label: "Track a package", to: "/app#tracking" },
        { label: "Report an issue", to: "/contact?topic=delivery" },
      ],
    },
    {
      heading: "Account",
      links: [
        { label: "Join waitlist", action: "waitlist", role: "customer", bold: true },
        { label: "Sign up", action: "waitlist", role: "customer" },
        { label: "Rider onboarding", to: "/ride-with-ridely" },
        { label: "Business accounts", to: "/business-delivery" },
      ],
    },
    {
      heading: "Contact",
      links: [
        { label: "Contact us", to: "/contact", bold: true },
        { label: "Partnership support", to: "/contact#partnerships" },
        { label: "Press inquiries", to: "/contact#press" },
        { label: "General help", to: "/faq" },
      ],
    },
    {
      heading: "Guides",
      links: [
        { label: "Delivery guide", to: "/how-it-works", bold: true },
        { label: "Payment options", to: "/pricing#payments" },
        { label: "Insurance info", to: "/pricing#insurance" },
        { label: "Safety tips", to: "/faq#sending" },
      ],
    },
  ],
};

const SIDEBAR_CTAS: SidebarCta[] = [
  {
    icon: <Bike className="h-4 w-4" strokeWidth={1.7} />,
    title: "Become a rider",
    description: "Earn on your own schedule",
    to: "/ride-with-ridely",
  },
  {
    icon: <ClipboardList className="h-4 w-4" strokeWidth={1.7} />,
    title: "Join the waitlist",
    description: "Be first to experience Ridely",
    action: "waitlist",
  },
  {
    icon: <Building2 className="h-4 w-4" strokeWidth={1.7} />,
    title: "Ridely for Business",
    description: "Scale your deliveries effortlessly",
    to: "/business-delivery",
  },
  {
    icon: <MapPin className="h-4 w-4" strokeWidth={1.7} />,
    title: "Track a package",
    description: "Real-time GPS updates",
    to: "/app#tracking",
  },
  {
    icon: <Mail className="h-4 w-4" strokeWidth={1.7} />,
    title: "Contact support",
    description: "We're here to help",
    to: "/contact",
  },
];

const TAB_ICONS: Record<MenuTab, React.ReactNode> = {
  services: <Package className="h-3.5 w-3.5" strokeWidth={1.8} />,
  partner: <Bike className="h-3.5 w-3.5" strokeWidth={1.8} />,
  company: <BookOpen className="h-3.5 w-3.5" strokeWidth={1.8} />,
  support: <HelpCircle className="h-3.5 w-3.5" strokeWidth={1.8} />,
};

/**
 * Full-screen nav. Light chrome with a hairline grid: white panels on paper,
 * column headings as eyebrows, and a single blue accent carried by the tabs
 * and the waitlist CTA only.
 */
const MegaMenu = ({ isOpen, onClose }: MegaMenuProps) => {
  const [activeTab, setActiveTab] = useState<MenuTab>("services");
  const { open } = useWaitlistModal();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    onClose();
  };

  const openWaitlist = (role?: WaitlistRole) => {
    onClose();
    open(role);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-y-auto bg-paper/98 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div aria-hidden="true" className="rd-tex rd-tex--iso" />

          {/* Header */}
          <div className="relative z-1 border-b border-line">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-6">
              <Link
                to="/"
                onClick={handleLinkClick}
                className="flex shrink-0 items-center"
              >
                <img
                  src={ridelyLogo}
                  alt="Ridely"
                  className="h-14 w-auto brightness-0 sm:h-16"
                />
              </Link>

              <div className="flex items-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  onClick={handleLinkClick}
                  className="hidden text-sm text-muted transition-colors hover:text-ink sm:block"
                >
                  Support
                </Link>
                <button
                  type="button"
                  onClick={() => openWaitlist("customer")}
                  className="rd-btn rd-btn--primary rd-btn--sm whitespace-nowrap"
                >
                  Join waitlist
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close menu"
                  className="rounded-full p-2 text-muted transition-colors hover:bg-paper-2 hover:text-ink"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Panels */}
          <div className="relative z-1 mx-auto max-w-5xl px-5 py-5 sm:px-6 sm:py-6">
            <div className="flex flex-col gap-3 lg:flex-row">
              {/* Left — tabs + link grid */}
              <motion.div
                className="rd-panel min-w-0 flex-1 p-4 sm:p-5"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.05 }}
              >
                <div className="mb-5 flex flex-wrap gap-1.5">
                  {TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      aria-current={activeTab === tab.id ? "page" : undefined}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
                        activeTab === tab.id
                          ? "border-ink bg-ink text-on-ink"
                          : "border-line text-muted hover:border-line-strong hover:text-ink"
                      }`}
                    >
                      {TAB_ICONS[tab.id]}
                      <span className="hidden sm:inline">{tab.label}</span>
                      <span className="sm:hidden">{tab.shortLabel ?? tab.label}</span>
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                  >
                    {MENU_CONTENT[activeTab].map((column) => (
                      <div key={column.heading}>
                        <p className="rd-eyebrow">{column.heading}</p>
                        <ul className="mt-3 space-y-2">
                          {column.links.map((link) => {
                            const linkClass = `block text-left text-[13px] leading-snug transition-colors ${
                              link.bold
                                ? "font-semibold text-ink hover:text-blue"
                                : "font-normal text-muted hover:text-ink"
                            }`;

                            return (
                              <li key={link.label}>
                                {link.action === "waitlist" ? (
                                  <button
                                    type="button"
                                    onClick={() => openWaitlist(link.role)}
                                    className={linkClass}
                                  >
                                    {link.label}
                                  </button>
                                ) : (
                                  <Link
                                    to={link.to ?? "/"}
                                    onClick={handleLinkClick}
                                    className={linkClass}
                                  >
                                    {link.label}
                                  </Link>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Right — CTAs */}
              <motion.div
                className="rd-panel shrink-0 p-3 sm:p-4 lg:w-64 xl:w-72"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.1 }}
              >
                <ul className="divide-y divide-line">
                  {SIDEBAR_CTAS.map((cta) => {
                    const content = (
                      <>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-paper-2 text-ink-2">
                          {cta.icon}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="rd-h3 block text-[13px] leading-tight text-ink">
                            {cta.title}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-snug text-muted line-clamp-2">
                            {cta.description}
                          </span>
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-2 transition-all group-hover:translate-x-0.5 group-hover:text-ink" />
                      </>
                    );
                    const className =
                      "group flex w-full items-center gap-2.5 rounded-[12px] p-2.5 text-left transition-colors hover:bg-paper-2";

                    return (
                      <li key={cta.title}>
                        {cta.action === "waitlist" ? (
                          <button
                            type="button"
                            onClick={() => openWaitlist("customer")}
                            className={className}
                          >
                            {content}
                          </button>
                        ) : (
                          <Link
                            to={cta.to ?? "/"}
                            onClick={handleLinkClick}
                            className={className}
                          >
                            {content}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MegaMenu;