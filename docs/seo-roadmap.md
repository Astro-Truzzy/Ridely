# Ridely — SEO Audit & Ranking Roadmap

Site: https://www.ridelyweb.com
Stack: Vite + React 19 SPA on Vercel, hosted at a Nigerian last-mile delivery startup (launch city: Benin City).
Audited: 2026-12-03

---

## 1. What was broken (and what the code now does)

| Issue found | Why it hurt | Status |
| --- | --- | --- |
| Every URL returned the same empty `<div id="root">` | Crawlers that don't run JS (WhatsApp, LinkedIn, X, Facebook unfurlers) saw no content, and Google had to burn render budget on every page | Fixed — `scripts/generate-route-html.cjs` writes a per-route static shell on `npm run build` |
| `canonical` was hardcoded to `/` in `index.html` | `/blog/1` and `/privacy-policy` canonicalised to the homepage, so they could be dropped as duplicates | Fixed — per-route canonical via `src/Lib/seo.tsx` |
| `og:image` pointed at `/og-image.jpg`, which did not exist | Every shared link rendered a blank preview | Fixed — `scripts/build-assets.cjs` generates a 1200×630 card |
| Duplicate, wrong JSON-LD (`MobileApplication` twice, once in `<body>`) | Invalid/duplicated structured data; no entity Google could attach | Fixed — Organization, WebSite, Service, FAQPage, BlogPosting, BreadcrumbList, cross-linked by `@id` |
| Sitemap was hand-written, missing `lastmod`, never regenerated on deploy | Stale map of the site | Fixed — generated from `src/content/blog.json` on `prebuild` |
| Sections wrapped in `IntersectionObserver` (`LazyMount`) | Anything below the fold never mounted for a crawler that doesn't scroll | Fixed — bot/prerender user agents bypass lazy mounting |
| Blog posts lived inside a component and used numeric URLs | No reusable data, no slugs, no Article schema, no dates exposed | Fixed — `src/content/blog.json`, slugs, `BlogPosting` + breadcrumbs |
| Unknown routes returned 200 with the homepage | Soft 404s burn crawl budget | Fixed — catch-all route with `noindex` |
| `/admin` was crawlable | Indexable admin login | Fixed — `X-Robots-Tag: noindex` in `vercel.json` |
| ~30 MB of build assets (individual JPEGs at 2.3 MB) | LCP and mobile Core Web Vitals are a direct ranking input | **Action needed** — run `node scripts/optimize-images.cjs` |

### Verify after the next deploy

```bash
curl -s https://www.ridelyweb.com/blog/ridely-techstars-hackathon | head -40
```

You should see the post `<title>`, its own description, a self-referencing canonical, `og:type: article`, and a `<noscript>` block containing the article text — **without** JavaScript running.

What this does and does not do: the static shell gives every URL correct, unique metadata plus readable fallback content. The page body still renders client-side, which Google handles fine but slower. If you later want fully prerendered markup (best for crawl efficiency and first paint), `scripts/prerender.cjs` does that with `npm i -D puppeteer`; it writes to the same paths and `generate-route-html.cjs` skips whatever it produced.

Validate structured data at <https://search.google.com/test/rich-results>.

---

## 2. The real ranking problem

Technical SEO gets you *eligible*. It does not get you *ranked*. Right now Ridely has:

- **3 pages of content**, all about a hackathon.
- **Zero pages** matching what a customer types into Google.
- **No About, Contact, Terms, or pricing page** — the trust pages Google and users expect from a company handling parcels.

> **Status (2026-12-04):** addressed. All 13 landing pages from §3 now exist, with real page copy (~600–1200 words each), unique titles/descriptions, per-page JSON-LD, and entries in `public/sitemap.xml`. The route list lives in `src/content/site-pages.json` — that one file drives the router, the sitemap, the static shells and the prerender, so add new pages there. `/pricing` ships without figures until real rates are supplied (`src/content/pricing.ts` → `rateCards`).

Nobody searches "Ridely Shines at Techstars Hackathon". People search **"dispatch rider in Benin City"**.

---

## 3. Keyword strategy

Build one landing page per intent cluster. Each needs its own H1, title, description, and real content (~600–1200 words) — not a keyword-stuffed stub.

### Commercial intent (customers)

| Cluster | Example queries | Page to build |
| --- | --- | --- |
| Local delivery | "dispatch rider Benin City", "courier service Benin City", "package delivery Benin City" | `/delivery-benin-city` |
| Same-day | "same day delivery Benin City", "express delivery Benin City" | `/same-day-delivery` |
| Intercity | "send package from Benin City to Lagos", "courier Benin to Abuja" | `/intercity-delivery` |
| Food / business | "food delivery Benin City", "delivery service for small business Nigeria" | `/business-delivery` |
| Pricing | "how much to send a package in Benin City", "delivery price Benin City" | `/pricing` |
| App | "delivery app Nigeria", "send package app Nigeria" | `/app` |

### Rider acquisition (supply — equally important early)

"become a dispatch rider Benin City", "dispatch rider job Benin City", "delivery rider signup" → `/ride-with-ridely`. Rider supply is what lets you serve Lagos and Abuja; those pages also attract local backlinks.

### Informational (capture demand before launch)

"How much does delivery cost in Benin City", "how to send a parcel within Nigeria", "what to do if a package is damaged", "best courier companies in Nigeria". These feed the blog and are what earns links.

> Rule of thumb: every page targets **one** primary keyword plus 2–3 variants used naturally in H2s and body copy.

---

## 4. Local SEO — highest ROI for a Benin City launch

1. **Google Business Profile** — create it for the Benin City address (19 Ewanbor Street). Choose "Courier/Delivery service". Add hours, phone, photos, and the service list. This is often the single biggest source of local leads.
2. **NAP consistency** — name, address, phone must match exactly across the website footer, GBP, Facebook, Instagram, and directories.
3. **Bing Places + Apple Business Connect** — 15 minutes each, free.
4. **Reviews** — ask the first 20 customers. Review count and recency are strong local ranking signals. Reply to every one.
5. **Local citations** — Nigerian directories, Benin City business listings, chamber-of-commerce style listings.

Add an `/about` page with the real address, team, and company story. Add `/contact` with the phone number as `tel:` and the address as text (not an image).

---

## 5. Authority & backlinks

A brand-new domain cannot rank against established Nigerian logistics companies on domain authority alone. Priority order:

1. **Nigerian tech press** — TechCabal, Techpoint Africa, Nairametrics, BusinessDay. You already have a Techstars hackathon story; pitch it.
2. **Startup directories** — Y Combinator-style lists, Nigerian startup trackers, Product Hunt launch.
3. **Local** — University of Benin entrepreneurship programmes, Edo State startup initiatives, local news.
4. **Partnerships** — every business that uses Ridely links back ("delivery by Ridely"). Offer a small-business landing page they can link to.
5. **Guest content** — logistics/last-mile articles on Nigerian business blogs with an author bio.

Avoid paid link networks and directory spam — they reliably end in manual actions.

---

## 6. Content engine

Move the blog out of `BlogContent.tsx`-style hardcoding. `src/content/blog.json` is now the single source of truth, read by the app **and** the sitemap. Adding a post = one JSON entry, and the sitemap + Article schema + prerendered page follow automatically.

Publishing cadence that actually compounds: **2 posts per month**, each targeting one long-tail query, each internally linking to a service page.

Also add the trust pages before chasing rankings: `/about`, `/contact`, `/terms`, `/pricing`.

---

## 7. Measurement

1. **Google Search Console** — verify (a verification file already exists in `public/`), submit `sitemap.xml`, then use *URL Inspection* on every new page to force indexing.
2. **Bing Webmaster Tools** — import from GSC.
3. **GA4** — track waitlist signups as the conversion event, not pageviews.
4. **Core Web Vitals** — run PageSpeed Insights on `/` and `/blog/*` after the image pass. Target LCP < 2.5s on mobile.
5. **Rank tracking** — track 10–15 of the keywords in §3 weekly.

---

## 8. Suggested order

1. Run `node scripts/optimize-images.cjs`, rebuild, confirm CWV.
2. Verify prerender output in production; submit sitemap in GSC.
3. Google Business Profile + NAP + reviews.
4. ~~Build `/delivery-benin-city`, `/pricing`, `/ride-with-ridely`, `/about`, `/contact`.~~ Done — plus the other eight landing pages in §3.
5. Start the 2-posts-a-month cadence against long-tail queries.
6. Outreach: TechCabal / Techpoint / Nairametrics pitch.

Realistic expectation: technical fixes show up in Search Console within 1–3 weeks. Ranking for "dispatch rider Benin City" is a 3–6 month game that depends mostly on §4 and §5, not on code.
