# Tadaa!

Mobile-first, fictional food-ordering marketplace MVP. No real restaurants, no real delivery, no real payment.

- Shop a sample catalog, filter vegetarian dishes, and search.
- Add dishes to the basket and place a demo pickup or delivery order.
- Server calculates prices from its catalog and saves orders in D1.
- Order history and kitchen simulation are scoped to the signed-in visitor.
- No sensitive customer information is collected.

## Development

Node 22+ and Bash. Build with `bash scripts/build.sh`; validate with `node scripts/validate-artifact.mjs`; run backend tests with `node --test tests/api.test.mjs`. Source files are under web/, assets/, worker/api.js, and drizzle/. The combined Worker file is generated. The OpenAI Sites hosting manifest is environment-specific; for an independent Cloudflare deployment, configure D1 binding DB and apply drizzle/0000_orders.sql. The hosted app relies on platform-provided verified identity headers, so an independent deployment needs an authentication integration before exposing the order APIs.

The demo uses Indian rupee amounts and sample Gujarat cities. Production requires confirmed restaurant partners and menus, serviceable addresses, verified merchant accounts/roles, tax/fee rules, real payment integration, fulfilment, privacy and customer support processes, and abuse controls.

## Public browser-only demo

GitHub Pages can host the static evaluation build from `main` → `/docs`. Run `node scripts/build-static.mjs` to rebuild it. This version stores sample orders only in the viewer's browser and does not contact a server. It is for testing the workflow, not receiving real customer orders. The separate Worker backend is the server-backed version.
