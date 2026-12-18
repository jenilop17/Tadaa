# Tadaa!

Mobile-first, fictional food-ordering marketplace MVP. No real restaurants, no real delivery, no real payment.

- Shop a sample catalog, filter vegetarian dishes, and search.
- Add dishes to the basket and place a demo pickup or delivery order.
- Server calculates prices from its catalog and saves orders in D1.
- Order history and kitchen simulation are scoped to the signed-in visitor.
- No sensitive customer information is collected.

## Restaurant partner studio preview

The homepage links to a separate, interactive merchant-studio preview at `/partner-demo.html`. Restaurant teams can try the sample order workflow and menu availability controls. All metrics, dishes and orders on this page are illustrative, remain in browser memory, and are not connected to a merchant account or real order system. Partner applications are not open yet.

## Development

Node 22+ and Bash. Build with `bash scripts/build.sh`; validate with `node scripts/validate-artifact.mjs`; run the complete suite with `npm test`. The test script builds and validates the Worker, rebuilds the GitHub Pages static site, and runs all tests. Source files are under web/, assets/, worker/api.js, and drizzle/. The combined Worker file is generated. The OpenAI Sites hosting manifest is environment-specific; for an independent Cloudflare deployment, configure D1 binding DB and apply drizzle/0000_orders.sql. The hosted app relies on platform-provided verified identity headers, so an independent deployment needs an authentication integration before exposing the order APIs.

GitHub Actions runs the same `npm test` workflow on pushes and pull requests to `main`.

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

### Ahmedabad restaurant directory (17 December 2026)

The Explore view now opens with an original layered, animated food illustration and a restaurant-first directory, sorted with premium/heritage venues first. `web/restaurants.json` contains 16 branch/venue records and public menu links. `web/menu.json` contains 1,866 priced reference items across all 16 venues, including both Makeba branches, all three Neem venues, Tomato’s, The Secret Kitchen, 650, Swad Kutir, Agashiye, Green House and The Project Café. The Agashiye reference is a delivery listing, not the current Lal Darwaja dine-in menu. The Green House uses its official weekday menu. Import coverage is not a guarantee of a complete current restaurant menu: beverage variants, extras, several prices, rotating dishes and other branch menus may only be at the source. No copied restaurant logos, menu artwork, or restaurant photos; the directory artwork is original abstract styling, not photographs of the actual venues. Sources and review date are in each record.

All orders remain simulations, not restaurant transactions. Reference prices may exclude GST and do not represent current delivery quotes. One restaurant per basket; switching requires confirmation. Account demo RPC uses server-side prices, 20 distinct items per basket, and the existing rolling demo limit; legacy items remain for prior cached demos but are not displayed in the current directory. The Supabase private catalog does not grant anon/authenticated direct schema or table privileges; its authenticated security-definer order RPC is the only client order placement path. Actual fulfilment, merchant consent and integrations, customer email sender domain, verified payment setup and current licensing are pending.

Hero uses five original AI-generated transparent WebP ingredient sprites (`assets/hero-burger-layer-*.webp`) layered using CSS perspective and motion; this is an animated 3D-style illustration, not a 360-degree mesh. Motion can pause manually, respects reduced-motion settings and stops offscreen.

### Photo-based restaurant directory and dish slideshow (17 December 2026)

All 16 restaurant cards now have distinct illustrative photography and 1,866 menu items have a small thumbnail, matched to 65 dish/food types. The homepage replaces the burger stack with a four-slide photo carousel (pizza, pasta, Indian thali and South Indian dosa). It has next/previous buttons, dot navigation, autoplay, pause, reduced-motion support and stops rotation when the tab is hidden or the carousel is offscreen. All photos are Pexels-licensed representative stock photographs, not false claims about individual restaurant interiors or exact dishes. Venue galleries or official pages are linked where verified; exact merchant photographs require merchant-supplied or licensed images. The source manifest and public credits page contain original photo links. Photos are compressed and self-hosted as sprite atlases to keep browsing fast and avoid per-item image requests and third-party tracking.

### Discovery and share links

The homepage slideshow now supports touch swipes, arrow keys and a playback progress indicator. The four photo-based craving shortcuts filter the restaurant directory against reference menu names/categories and cuisine descriptions (not live dish availability). Restaurant favourites are stored locally on the device, and the "Saved restaurants" filter shows them. Share buttons provide a copyable site URL or a restaurant-specific URL such as `?restaurant=toroni`; sharing does not include the basket, customer data, or account state.

### Marketplace experience

Tadaa's original marketplace layout includes a global restaurant/dish search, eight cuisine shortcuts, order-preview/dining-guide/saved views, neighbourhood and reference-price filters, sorted menus, a mobile bottom navigation, delivery/pickup preview, a clear-basket confirmation and an order-again flow. Prices are published item references, not live quotes. All listed venues have order-preview items; no real availability, paid placement, or ratings are invented.

### Menu expansion

The data-only upsert in `supabase/catalog-expansion.sql` mirrors the 1,481 newly added dishes into the private server-side demo price catalogue. It does not change order authorization, customer data, or production payment/delivery capabilities. Published menu prices are historical references, not confirmed ordering prices; items have representative licensed photos.


## Restaurant partner applications

The partner studio links to `/partner-apply.html`. The page checks the Supabase Edge Function and stays closed until the required Cloudflare Turnstile keys are configured. The public endpoint validates the Turnstile token server-side, applies a per-IP daily submission limit, and stores enquiries in the private `tadaa_private.partner_applications` table. The table and submission RPC are not accessible to anonymous or signed-in browser users; only the server-side service role can submit. The service-role key is never included in frontend code.

To open the Ahmedabad pilot form, configure Supabase Edge Function secrets `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` for the `tadaa-partner-apply` function, and register the exact hostname `jenilop17.github.io` in the Turnstile widget. Do not put the secret key in GitHub or browser code. Until both keys are configured, the application page remains closed and no data is collected. Enquiries are stored as pending and must be reviewed by the project owner in the Supabase dashboard before any restaurant is verified. There is no merchant login, public application feed, live menu sync, or order routing yet.


## Private partner review

A private review page is available at `/admin-partners.html` (not linked from the public site). It requests a Supabase email sign-in link, then calls the `tadaa-admin-partners` Edge Function. The function verifies the access token with Supabase Auth and checks the exact user ID against the server-side `TADAA_ADMIN_USER_ID` secret before reading or changing applications. The service-role key is used only inside the Edge Function. The database review RPCs are executable only by `service_role`; the browser cannot read the private applications table or invoke the review RPCs.

Before using the admin page, set the Supabase Edge Function secret `TADAA_ADMIN_USER_ID` to the UUID of the intended administrator's existing, confirmed Auth user. The `tadaa-admin-partners` function also requires the standard Supabase URL, publishable/anon key and service-role key environment values. Do not create a public admin signup flow or share this URL as a security boundary; authorization is enforced server-side.

### Auth security hardening

In Supabase Dashboard, open **Authentication → Settings → Password Security** and enable **Leaked password protection**. This is a project-level Auth setting and is not exposed through the database migration interface. Confirm the Auth security advisor no longer reports `auth_leaked_password_protection` after enabling it.
