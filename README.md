# Ayurvedic Bullet Capsule – landing page (Next.js)

A Next.js rebuild of the reference page
`https://bgrowup.shop/bullet-capsule/file4.html`, with the same design and
content. The **BEST VALUE** price is **₹999** (MRP ₹3,500, you save ₹2,501).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Configuration

Copy `.env.example` to `.env.local` and adjust:

| Variable | Purpose |
| --- | --- |
| `LEAD_API_URL` | Where order leads are forwarded (server-side). Receives JSON `{name, phone, city, pincode, sub1, sub2}` and must reply `{"success": true}`. |

The Meta Pixel (ID `1687920776210823`) is built in: see `components/MetaPixel.tsx`.

Without `LEAD_API_URL`, the dev server just logs each lead to the terminal.
A production build refuses leads instead of silently dropping them.

## Changing the price

Edit `lib/offer.ts`. `PRICE` and `MRP` drive every price on the page: the hero
price row, the savings badge, the boxed offer and the sticky mobile bar.

## Structure

```
app/
  page.tsx                 landing page (all sections)
  globals.css              design ported from the reference stylesheet
  thank-you/               page shown after a successful order
  api/submit-lead/route.ts receives the form and forwards the lead
components/
  CountdownTimer.tsx       12-hour "ऑफर खत्म होने में" timer (per browser session)
  FaqAccordion.tsx         FAQ; opening one question closes the others
  LeadForm.tsx             name / phone / city / pincode order form
  StickyOrderBar.tsx       mobile bottom "Order Now ₹999" bar
  OrderButton.tsx          "Order Now" button that scrolls to the form
  MetaPixel.tsx            Meta Pixel (optional)
lib/
  offer.ts                 price config
  content.ts               text for problems, ingredients, reviews, FAQ...
assets/images/             product, ingredient and benefit images
```

Ad tracking: `?click_id=` (or `sub1`) and `?utm_source=` (or `sub2`) from the
landing URL are sent along with each lead, as on the reference page.

## Deploying

The order form needs a server for its `/api/submit-lead` route, so host it
somewhere that runs Node.js (Vercel, a VPS running `npm start`, and so on).
A purely static host won't work.
