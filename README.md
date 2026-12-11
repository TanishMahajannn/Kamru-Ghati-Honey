# Kamru Ghati Honey

Production-oriented business website and WhatsApp-first product catalogue for
Kamru Ghati Honey — a family-run honey business established 2020 in Mandi,
Himachal Pradesh, India.

## Stack

- React 19 + Tailwind CSS frontend (create-react-app via craco), Framer Motion
  + Lenis for motion, lucide-react icons, zod validation.
- FastAPI backend (`/api/health`) reserved for future server-handled features.
- Version 1 intentionally keeps the catalogue in a typed data module
  (`Frontend/src/data/products.js`) — no database, per the spec's Option A.

## Run locally

```bash
cd Frontend && yarn install && yarn start   # http://localhost:3000
cd Backend  && pip install -r requirements.txt
```

Frontend talks to the backend only via `REACT_APP_BACKEND_URL` (already set in
`Frontend/.env` or `Frontend/.env.local`).

## Quality checks

```bash
cd Frontend
CI=true yarn test     # unit tests: WhatsApp URLs, pricing, quantity, validation
yarn build            # production build
```

## Configuration (see .env.example)

| Variable | Purpose |
| --- | --- |
| `REACT_APP_WHATSAPP_NUMBER` | Business WhatsApp number, digits only with country code (e.g. `91XXXXXXXXXX`). Until set, all ordering buttons show a clear "setup pending" notice instead of a broken link. |
| `REACT_APP_BUSINESS_EMAIL` / `REACT_APP_BUSINESS_PHONE` | Optional contact channels — hidden when blank. |
| `REACT_APP_INSTAGRAM_URL` / `REACT_APP_FACEBOOK_URL` | Optional social links — hidden when blank. |

Restart the frontend after changing `.env`.

## Editing the catalogue

All product data lives in `Frontend/src/data/products.js`:

- Prices are integer **paise**; `null` renders "Price on enquiry". Never put a
  price the owner has not confirmed.
- `available: null` means stock is unconfirmed — the UI says availability is
  confirmed on enquiry rather than claiming stock.
- Replace placeholder image URLs with the family's real product photography
  when supplied, and update `imageAlt` text.
- Customer-facing strings live in `Frontend/src/i18n/messages.js` (English +
  Hindi). Add new varieties to both.

## Bilingual routing

Routes are locale-prefixed (`/en`, `/hi`); `/` redirects to the visitor's last
choice. The language switcher preserves the current page.

## Before launch — owner inputs still required

- Real WhatsApp business number (env var).
- Confirmed prices per variety and size, and actual stock availability.
- Real product photographs and the approved logo.
- Business email, phone and social links.
- Approved policy wording (privacy, terms, shipping, refunds) reviewed against
  actual practices and applicable Indian requirements (FSSAI, Legal Metrology,
  GST where applicable).
- Final domain — update `public/robots.txt` and `public/sitemap.xml`.
- About page: founder name, family history and sourcing details once approved.

## Known limitations of version 1

A WhatsApp enquiry is **not** an order. There is no payment processing, stock
reservation, order confirmation, automated shipping, order history or refund
workflow. All of that is confirmed person-to-person on WhatsApp.
