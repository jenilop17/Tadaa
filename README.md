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

GitHub Pages can host the static evaluation build from `main` → `/docs`. Run `node scripts/build-static.mjs` to rebuild it. Guest orders remain on the viewer's device. Eligible signed-in project-team test accounts can save demo orders in the separate Supabase database. It is for testing the workflow, not receiving real customer orders. The separate Worker backend is the server-backed version.

## Email accounts (free Supabase project)

The homepage has one food-lover sign-up option. No password, payment information or delivery address is collected. Account intent is diner metadata only, **never merchant authorization**.

Project: https://supabase.com/dashboard/project/egikayuzvzsunzxccqgw

The Site URL and exact redirect URL are configured, and email confirmation is enabled. Team-only email sign-in is switched on; public registration is not yet ready.

Before enabling public registration:

1. In Authentication → [URL Configuration](https://supabase.com/dashboard/project/egikayuzvzsunzxccqgw/auth/url-configuration), set both Site URL and allowed redirect URL to `https://jenilop17.github.io/Tadaa/`. Keep email confirmation enabled.
2. Supabase's default SMTP is restricted to authorized team email addresses, and is rate-limited. Configure a suitable mail provider and verified sender before public registration; see https://supabase.com/docs/guides/auth/auth-smtp. Do not add paid services without approval.
3. Keep `enabled: true` in `web/auth-config.js`. Set `publicEmailDelivery: true` **only** after production email delivery has been confirmed. Rebuild the Pages demo and commit. Test by signing in using an authorized test address. Until enabled, the form intentionally does not submit or store email.
4. The browser validates the email-confirmed user against Supabase before marking them signed in. Tokens remain limited to the browser tab session and expire; a fresh link is required after expiration. Never ship a Supabase service-role or secret key.

## Account-linked demo orders

`supabase/migrations/20261217_demo_orders.sql` creates an owner-scoped RLS order table, a private sample catalog, and an authenticated-only order-placement RPC using server prices, bounded quantities, request idempotency, and a rolling limit of 30 test orders per account per hour (no lifetime membership order cap). The fair-use migration must be applied after the base schema. Customers cannot directly insert or edit order rows. Account and guest orders remain simulated. Kitchen and customer displays derive the same accelerated timeline from the order creation timestamp; no real restaurant status is changed. No real delivery or payment is triggered. The public frontend falls back to the guest-local demo only when signed out; a failed account-order request is reported, not silently placed locally.

Security advisor note: the order-placement RPC intentionally uses SECURITY DEFINER to permit authenticated customers to create an order without direct table INSERT privileges. Execution is revoked for anonymous users and explicitly granted only to authenticated users; the function enforces auth.uid(), server-controlled pricing, request ownership and a fixed search_path.

## Automatic kitchen and scooter demo

The customer and kitchen views derive the same accelerated demonstration progress from each order's creation time. Delivery moves through received → accepted → preparing → ready → pickup → delivering → completed in about 80 seconds; pickup completes in 55 seconds. No merchant or courier is involved. The scooter map is an illustrated route, not real GPS and not to scale. The optional browser location control requests device permission, continuously reports whether an accurate position is available, and never sends coordinates to the server or a third party. It stops watching when leaving the order view or signing out. Production needs real merchant confirmation, assigned courier accounts, route mapping and explicit consent-based customer/courier location sharing before any real tracking is displayed.
