# PRD — Kamru Ghati Honey Website

## Original problem statement (summary)
Production-ready business website + WhatsApp-first product catalogue for Kamru
Ghati Honey (est. 2020, Mandi, Himachal Pradesh). Bilingual English/Hindi,
premium design, retail + wholesale enquiry journeys, no invented business
facts, configurable unknowns, SEO, accessibility, and a realistic path to
future e-commerce. Full master spec supplied by the owner (23 sections).

## Architecture decisions
- React 19 + Tailwind + Framer Motion + Lenis frontend (platform-standard
  stack chosen by the owner instead of Next.js, which cannot preview here).
- Catalogue in a typed data module `frontend/src/data/products.js` (spec
  Option A — developer-edited, Git-reviewed). No database in v1.
- FastAPI backend reduced to `/api/health`; reserved for future server
  features (Option B admin, e-commerce).
- i18n via locale-prefixed routes (`/en`, `/hi`) + structured dictionaries in
  `frontend/src/i18n/messages.js`; choice persisted, `<html lang>` set.
- WhatsApp-first ordering via official `wa.me` click-to-chat URLs; number from
  `REACT_APP_WHATSAPP_NUMBER`, validated; missing/invalid number disables
  ordering actions with a clear notice.
- Prices stored as integer paise; `null` = "Price on enquiry" (never zero,
  never invented).

## User personas
- Retail consumer discovering the brand and enquiring about a jar.
- Retailer/reseller/distributor sending a structured wholesale enquiry.
- Owner/developer maintaining products via the data file.

## Core requirements (static)
Home, /products, /products/:slug, /about, /wholesale, /contact, /policies/*
(privacy, terms, shipping, refunds); bilingual UI; WhatsApp retail + wholesale
enquiry generation; honest placeholder handling for all unknown business data;
responsive mobile-first design; SEO basics; accessibility.

## Implemented (2026)
- Full bilingual site (EN/HI) with language switcher preserving the page.
- Kinetic hero (masked line-by-line reveal, parallax jar), editorial marquee,
  scroll reveals, Lenis smooth scroll, reduced-motion support.
- Catalogue: 4 varieties (Multi Flora, Lahul Spiti, Ajwain, Jamun), 3 sizes
  (250 g / 500 g / 1 kg), variety filter with empty state, product detail with
  size selector, quantity stepper (1–50), "Price on enquiry".
- Retail + wholesale WhatsApp flows with prefilled, URL-encoded messages;
  wholesale form validated with zod; nothing stored server-side.
- Contact page with configurable channels (hidden when unset); policy pages as
  clearly-labelled drafts; FAQ; trust section using only confirmed facts.
- SEO: titles/descriptions, OG tags, robots.txt, sitemap.xml (placeholder
  domain), SVG logo + favicon.
- 13 unit tests (WhatsApp URL building, pricing, quantity validation) — all
  passing. E2E verified via automated browser flows.

## Outstanding / owner inputs required (P0 before real launch)
- Real WhatsApp business number (requested via secure key card).
- Confirmed prices, stock availability, real product photos, approved logo.
- Contact email/phone/socials; approved policy wording; FSSAI/Legal
  Metrology/GST review; final domain (update robots.txt + sitemap.xml).

## Backlog
- P1: Owner-provided content pass (descriptions, About story, Hindi review).
- P1: Playwright e2e suite in CI (flows currently verified manually).
- P2: Admin panel + database catalogue (spec Option B).
- P2: Full e-commerce (cart, checkout, payments, GST invoices).
