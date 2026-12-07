import { Helmet } from "react-helmet";
import { SITE_URL } from "./site";
import type { BlogPost } from "./blog";

export const SITE_NAME = "Ridely";
export const SITE_TAGLINE = "Fast, Reliable, and Trackable Package Delivery";
export const DEFAULT_TITLE = `${SITE_NAME} – ${SITE_TAGLINE}`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const ORG = {
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/ridely-logo.png`,
  email: "Ridely.inc@gmail.com",
  telephone: "+2349165032925",
  streetAddress: "19, Ewanbor Street",
  city: "Port Harcourt",
  region: "Rivers State",
  country: "NG",
};

/* ------------------------------------------------------------------ */
/* Structured data builders                                            */
/* ------------------------------------------------------------------ */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORG.name,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: ORG.logo,
    },
    image: DEFAULT_OG_IMAGE,
    description:
      "Ridely is a Nigerian last-mile delivery platform for sending and receiving parcels with real-time rider tracking.",
    email: ORG.email,
    telephone: ORG.telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: ORG.streetAddress,
      addressLocality: ORG.city,
      addressRegion: ORG.region,
      addressCountry: ORG.country,
    },
    areaServed: [
      { "@type": "City", name: "Port Harcourt" },
      { "@type": "City", name: "Lagos" },
      { "@type": "City", name: "Abuja" },
      { "@type": "City", name: "Port Harcourt" },
    ],
    sameAs: [
      "https://www.facebook.com/ridely",
      "https://twitter.com/ridely",
      "https://www.instagram.com/ridely",
      "https://www.linkedin.com/company/ridely",
      "https://github.com/Ridely-LTD",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: ORG.telephone,
      contactType: "customer support",
      email: ORG.email,
      areaServed: "NG",
      availableLanguage: ["English"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description:
      "Send and receive parcels across Nigeria with live rider tracking, verified riders, and transparent pricing.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-NG",
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/#service`,
    name: "Same-day package delivery",
    serviceType: "Last-mile package delivery",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "City", name: "Port Harcourt" },
      { "@type": "City", name: "Lagos" },
      { "@type": "City", name: "Abuja" },
      { "@type": "City", name: "Port Harcourt" },
    ],
    description:
      "Book a rider in minutes and send documents, food, cosmetics, clothing and more with live GPS tracking from pickup to drop-off.",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/PreOrder",
      priceCurrency: "NGN",
      description: "Distance-based pricing, quoted before you book.",
    },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
    keywords: post.tags.join(", "),
    inLanguage: "en-NG",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/** A generic WebPage node. Ties a marketing page to the site and the org. */
export function webPageSchema({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-NG",
  };
}

/**
 * A Service offered at one URL. `areaServed` defaults to Port Harcourt because
 * that is the only city Ridely is launching in; intercity pages override it
 * with the routes they are opening.
 */
export function servicePageSchema({
  path,
  name,
  description,
  serviceType = "Last-mile package delivery",
  areas = ["Port Harcourt"],
}: {
  path: string;
  name: string;
  description: string;
  serviceType?: string;
  areas?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: areas.map((city) => ({ "@type": "City", name: city })),
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      availability: "https://schema.org/PreOrder",
      description:
        "Distance-based pricing, quoted in full before the booking is confirmed.",
    },
  };
}

/** The physical office, for the contact page and local search. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: ORG.name,
    image: DEFAULT_OG_IMAGE,
    url: SITE_URL,
    telephone: ORG.telephone,
    email: ORG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: ORG.streetAddress,
      addressLocality: ORG.city,
      addressRegion: ORG.region,
      addressCountry: ORG.country,
    },
    areaServed: { "@type": "City", name: "Port Harcourt" },
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
  };
}

/* ------------------------------------------------------------------ */
/* <Seo />                                                             */
/* ------------------------------------------------------------------ */

type SeoProps = {
  /** Full <title>. Omit the brand suffix to have it appended for you. */
  title: string;
  description: string;
  /**
   * Path only, e.g. "/" or "/blog/my-post". Used for the canonical URL.
   * Omit for pages that must not be canonicalised (e.g. a 404).
   */
  path?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: object | object[];
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
};

export function Seo({
  title,
  description,
  path,
  image,
  type = "website",
  noindex = false,
  jsonLd,
  publishedTime,
  modifiedTime,
  author,
}: SeoProps) {
  const canonical = path ? `${SITE_URL}${path}` : undefined;
  const socialImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : DEFAULT_OG_IMAGE;
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      <meta
        name="robots"
        content={
          noindex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1"
        }
      />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_NG" />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={socialImage} />

      {publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {author && <meta property="article:author" content={author} />}

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
