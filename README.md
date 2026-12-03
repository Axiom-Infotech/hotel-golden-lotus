# Hotel Golden Lotus — React restaurant website

A responsive React 19 + TypeScript website using Vinext/Vite, Lucide icons and a Cloudflare D1 database. Includes searchable/category-filtered menu, vegetarian filter, persistent device-local cart, validated checkout, durable test orders, and status management dashboard.

## Run

Use Node.js 22.13+. Run `npm install`, then `npm run build`. Apply the generated SQL in `drizzle/` to a local D1 database using the command below, then `npm run dev`.

```
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_free_psylocke.sql
```

Use the actual generated migration filename if it differs. Local and hosted databases are separate. Hosting requires Cloudflare Workers-compatible infrastructure and a D1 database, not ordinary static-only hosting.

## Edit content

- `lib/menu.ts`: menu items, prices, categories and image paths. API totals use this same server-side catalogue.
- `app/page.tsx`: home page, contact copy, cart and checkout.
- `app/globals.css`: responsive styling.
- `app/admin/page.tsx`: order dashboard.
- `app/api/orders/route.ts`: server-side order validation and persistence.
- `db/schema.ts` and `drizzle/`: database schema and migrations.
- `public/images/`: local illustrative stock photography (Unsplash).

## Before a real restaurant launch

The deployed review site is owner-private. Its dashboard and order APIs rely on that platform access boundary. Do not make it public until staff-only authorization is added to GET/PATCH order routes and the dashboard, and public checkout abuse controls are configured. Use real restaurant details and approved menu prices/photos. Confirm tax treatment, delivery area, fees and hours. Add consent/privacy terms and order retention rules. Connect the restaurant's own WhatsApp number; the quotation only provided the agency's number, so no message routing is guessed. No payment gateway or live WhatsApp ordering is connected. All checkout submissions are explicitly test orders; do not collect real customer data in the review site.

The customer review area is an honest empty state, not fabricated testimonials. Cart state stays on the customer's device; orders are persisted in D1. Online payments are optional per the supplied quotation.
