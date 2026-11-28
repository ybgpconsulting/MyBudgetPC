# My Budget PC

My Budget PC is a mobile-first refurbished computer, component, and peripherals storefront. Customers can review an enquiry before choosing to open WhatsApp. The site does not collect online payments, claim that WhatsApp messages were sent, or treat an enquiry as a confirmed order.

## Technology and backend choices

- React, TypeScript, and Vite storefront.
- Express/PostgreSQL backend for local and self-hosted use.
- Cloudflare Worker or Pages Function API with D1 state storage.
- Express image uploads are decoded by Sharp and normalized to WebP. Cloudflare Worker uploads use the hosted Cloudflare Images binding; hosted storage requires the account's paid Images plan.

The PostgreSQL and Cloudflare configurations are independent. Provision new My Budget PC resources; do not copy credentials, database IDs, R2 bucket names, or bindings from another business.

## Local development with PostgreSQL

1. Use Node.js 22 or newer and install the locked dependencies with `npm install`.
2. Copy `.env.example` to `.env`. Set a local PostgreSQL `DATABASE_URL`, unique admin and sales email addresses, bootstrap passwords of at least 12 characters, and a random `JWT_SECRET` of at least 32 bytes. Keep `.env` private.
3. Start PostgreSQL and run `npm run db:migrate`.
4. Run `npm run db:seed` once to bootstrap the staff accounts. This command updates the configured accounts' password hashes when re-run; do not re-run it unintentionally against a live database. The product seed file is intentionally empty.
5. Start the API with `npm run server:dev`, then start Vite in another terminal with `npm run dev`.
6. Open `/login` to sign in with the locally configured staff account. No demo credentials or authentication bypass are shipped.

Local Vite development displays clearly labeled, read-only sample listings by default. The fixtures use genuine manufacturer model names and published product-family details; exact configurations, condition, prices, quantities, and representative images are illustrative, not real inventory. These listings cannot be purchased, put into the enquiry cart, or sent to WhatsApp. They are loaded only in Vite development for unauthenticated users; set `VITE_DEMO_CATALOG=false` to use the live API while developing. The workers.dev preview uses a separate `preview` build mode and serves 12 non-purchasable manufacturer-model examples per category. Custom PC entries are sample component combinations, not actual assembled products. Production builds do not include the demo catalogue, and production preflight rejects `VITE_DEMO_CATALOG=true`.

## Environment configuration

Copy `.env.example` and configure only values that have been verified:

### Backend and local development

| Variable | Purpose |
| --- | --- |
| `PORT` | Express API port (default `5000`). |
| `APP_ORIGIN` | Exact browser origin allowed by the Express API. |
| `VITE_API_URL` | API origin used by Vite; leave empty when the API is served from the same origin. |
| `DATABASE_URL` | PostgreSQL connection string for the independent My Budget PC database. |
| `DATABASE_SSL` | Remote PostgreSQL uses certificate-verified TLS by default. Set to `false` only for local loopback/socket connections; remote connections reject this opt-out. Set to `true` to require TLS locally as well. |
| `JWT_SECRET` | Server-only random signing key, minimum 32 bytes. |
| `ADMIN_BOOTSTRAP_EMAIL`, `SALES_BOOTSTRAP_EMAIL` | Staff identities used by the one-time seed/bootstrap command. |
| `ADMIN_BOOTSTRAP_PASSWORD`, `SALES_BOOTSTRAP_PASSWORD` | Bootstrap passwords, each at least 12 characters. |
| `UPLOAD_DIR` | Persistent directory for Express image uploads. |
| `MAX_FILE_SIZE` | Optional smaller upload limit in bytes; maximum is 5 MiB. Invalid values stop the API at startup. |

For example, generate a JWT secret locally with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"`. Never put backend secrets in a `VITE_` variable, source file, log, or committed file.

### Public business details and SEO

All `VITE_` values below are public browser configuration, not secrets. Set them in the environment used to build the site. Unset values remain hidden; no phone, address, map, social account, or WhatsApp contact is assumed.

| Variable | Purpose |
| --- | --- |
| `VITE_STORE_CALLING_NUMBER` | Verified call number in international format. This only enables a `tel:` link. |
| `VITE_STORE_WHATSAPP_NUMBER` | Separately verified WhatsApp number, digits only with country code. |
| `VITE_STORE_EMAIL` | Verified customer-support email. |
| `VITE_STORE_LOCATION_NAME`, `VITE_STORE_ADDRESS_LINE1`, `VITE_STORE_AREA`, `VITE_STORE_CITY`, `VITE_STORE_STATE`, `VITE_STORE_PINCODE`, `VITE_STORE_LANDMARK` | Confirmed public location details. |
| `VITE_STORE_MAPS_URL` | Verified HTTPS map listing or directions URL; no map link is shown when unset. |
| `VITE_STORE_WHATSAPP_COMMUNITY_URL`, `VITE_STORE_INSTAGRAM_URL`, `VITE_STORE_YOUTUBE_URL`, `VITE_STORE_FACEBOOK_URL`, `VITE_STORE_GOOGLE_URL`, `VITE_STORE_GOOGLE_REVIEWS_URL` | Verified public profiles or review links. |
| `VITE_SITE_URL` | Canonical HTTPS site origin. The sitemap is skipped when unset; configured production URLs must be an origin only, without path, credentials, query, or fragment. |
| `VITE_DEMO_CATALOG` | Local development demo toggle; it does not enable demo data in production. |

The owner identifies IQD Technologies as the same business under a different store name. Its published telephone number is a calling contact, not confirmation that the number accepts WhatsApp. The available reference does not establish a precise street address or map listing, so keep contact fields unset until the owner provides the final public details; configure the call and WhatsApp numbers separately.

## Catalogue, enquiries, and inventory

Live catalogue data comes from the selected backend. New products start as unpublished drafts and do not create physical stock. An admin must verify and publish product details; unverified prices are hidden. Physical units require a recorded passed inspection before they count as available, can be reserved, or can be sold. The Worker expires reservations and releases eligible units every five minutes through a Cloudflare Cron Trigger; expiry is recorded in the audit log. The admin dashboard provides the inspection checklist, and retiring a unit retains its inspection, reservation, and sale history. The storefront uses shareable routes for `/`, `/shop`, `/shop/:category`, `/product/:id`, `/enquiry`, and `/login`; category and product links remain directly loadable and work with browser back/forward navigation. The catalogue supports pagination, search, filters, local cart persistence, quantities bounded by available stock, and an enquiry review step. It displays only recorded prices and product facts and asks the customer to confirm availability and final pricing. Opening WhatsApp does not clear the cart.

Anonymous product responses omit inventory-unit IDs, unit stock tags, inspection data, and other staff-only fields in both Express and Cloudflare APIs. Inventory-unit endpoints and customer, sales, reservation, and inspection operations require staff authorization. Invalid supplied bearer tokens are rejected rather than downgraded to anonymous access.

Bulk inventory imports accept `.xlsx` and `.csv` files up to 10 MB and 1,000 data rows; legacy `.xls` files are unsupported. The CSV template includes an optional `KeyFeatures` column; separate multiple specifications with `|`.

### Image uploads

- **Express:** staff-only upload accepts JPEG, PNG, WebP, or GIF based on file bytes, enforces a maximum 5 MiB input, decodes with Sharp, applies orientation, and stores normalized WebP under a server-generated name. SVG/HTML and undecodable files are rejected. Configure `UPLOAD_DIR` on persistent storage and back it up.
- **Cloudflare:** `POST /api/uploads/image` requires staff authentication, accepts JPEG, PNG, and WebP files up to 5 MiB, checks file signatures against the declared MIME type, and stores them through the `IMAGES` hosted-image binding. Cloudflare Images delivers the public image variant; no API token is stored in the Worker. Hosted storage requires the paid Images plan and incurs storage/delivery charges; see [Cloudflare Images pricing](https://developers.cloudflare.com/images/pricing/). Admin-only deletion accepts the returned image ID. Existing R2 image reads and legacy object deletion remain supported. The account plan has not been activated or verified as part of this code change.

## PostgreSQL setup and operations

Use an independently provisioned PostgreSQL database and a private PostgreSQL URI. Remote connections use certificate-verified TLS by default; `DATABASE_SSL=false` is rejected for non-local hosts. TLS-related URL overrides are removed so the explicit application policy cannot be weakened by `sslmode`, `ssl`, or compatibility query parameters. If a provider requires a custom CA certificate, provision its CA securely rather than disabling verification.

The optional Express login route reserves attempts synchronously before credential checks (5 attempts per IP per 15 minutes) and clears the counter after successful authentication. Its limiter is in-memory and process-local; multi-instance deployments need a shared rate-limit store for a global limit.

Run `npm run db:migrate` to apply the numbered SQL migrations. Migration `003_catalogue_publication_safety.sql` adds the draft/verification gates and soft-deletion/history fields; existing products remain drafts until an admin reviews them. The local `npm run db:seed` command creates or resets the configured bootstrap staff accounts; it does not provide production demo users. Production image storage must be persistent, access-controlled, and backed up.

## Cloudflare setup

The active deployment path is a Worker with Assets. `wrangler.jsonc` pins the selected Cloudflare account and binds the `mybudgetpc` D1 database as `DB`, the `mybudgetpc-assets` R2 bucket as `R2`, and Cloudflare Images as `IMAGES`. The D1 schema is normalized and versioned under `db/d1-migrations`; the legacy JSON row is retained as a migration archive and is not read or dual-written by the new Worker. Do not roll back to the legacy Worker after normalized data has been written. The public workers.dev deployment is `https://mybudgetpc.ybgp-consulting.workers.dev/`; its health endpoint reports D1 connected and its catalogue shows 44 published listings. The owner confirmed the listing details, inventory, inspection, and availability claims. At the owner's direction, all 44 published products and available units currently have a temporary price of ₹19,999; the owner plans to update per-product prices in the admin panel. Changing product content, including its price, places that listing in draft until an admin re-verifies and republishes it. The owner supplied public call/WhatsApp, email, and Preet Vihar, Delhi contact details, which are live. Migration `0003_catalogue_publication_safety.sql` has been applied remotely and the current Worker deployment includes the publication and inspection safeguards. Unauthenticated inventory requests return HTTP 401. The owner confirmed a production D1 backup is ready, but restoreability has not been independently verified. Sales credentials are not configured, so sales-role login is disabled. The account's R2 contents and paid Images plan have not been independently verified. The deployed Worker uses a five-minute Cron Trigger for reservation expiry. The separate `deploy:pages` script uses `wrangler.pages.jsonc` and is not the active deployment path. Wrangler is pinned in the lockfile and deployment requires Node.js 22 or newer.

The deployment commands run a local preflight first. Production deployment fails unless the selected config has the expected static output and API routing, a valid `DB` binding, a production HTTPS `VITE_SITE_URL`, and no demo-catalogue build flag. An explicitly temporary workers.dev preview can omit the canonical origin (and sitemap generation); it still requires a valid D1 binding and is not production approval. `npm run deploy:preview` builds in `preview` mode using `.env.preview`; `npm run deploy` rebuilds in production mode without demo data. The preflight does not contact Cloudflare and cannot verify live secrets, the remote D1 schema, a custom-domain route, backups, or account selection.

1. Before deployment, confirm the account pinned in `wrangler.jsonc` and verify the `DB` and `R2` bindings; never bind unrelated resources or copy another business's IDs.
2. Apply migrations locally with `npm run cloudflare:d1-migrate:local` and run the test suite. Review the migration and back up the remote D1 data before applying it with `npm run cloudflare:d1-migrate:remote`. Check the applied versions with Wrangler and verify non-sensitive table/count summaries. The migration preserves and backfills the legacy row; it does not delete that row.
3. Configure `MBPC_AUTH_SECRET` (minimum 32 characters), `MBPC_ADMIN_EMAIL`, and `MBPC_ADMIN_PASSWORD` (minimum 12 characters) as Worker secrets using `npm run cloudflare:secrets` (or manual `wrangler secret put`). Sales access is enabled only when both `MBPC_SALES_EMAIL` and `MBPC_SALES_PASSWORD` (minimum 12 characters) are configured. Never put these values in `wrangler.jsonc` or a `VITE_` variable.
   Omitting sales credentials leaves existing secrets unchanged; to deliberately stage their removal, run `npm run cloudflare:secrets -- --revoke-sales` in an interactive terminal and confirm both Wrangler prompts. The removal is staged as a Worker version and does not take effect until that version is deployed.
   The Worker login endpoint also uses the `LOGIN_RATE_LIMITER` binding configured in `wrangler.jsonc` (5 requests per client IP per 60 seconds, per Cloudflare location). Verify its numeric `namespace_id` is unique within the account. This provider limit is approximate and location-local, not a strict global quota; the route fails closed with HTTP 503 if the binding or trusted client IP is unavailable. The alternative Pages config does not define this binding, so staff login remains unavailable on that deployment path until its environment provides a compatible limiter.
4. Configure the intended Worker route/custom domain and set `VITE_SITE_URL` to that production HTTPS origin in the build environment.
5. Run `npm run cloudflare:preflight`, then `npm run cloudflare:dry-run` to bundle and inspect a production configuration without publishing. For workers.dev previews, use `npm run cloudflare:preview-dry-run`. After verifying account, secrets, database schema, domain, inventory, and release approval, deploy intentionally with `npm run deploy`. `npm run deploy:preview` is for temporary workers.dev previews only.
6. Confirm the Cloudflare Images paid storage plan is active before using the `IMAGES` binding for uploads; no subscription or billing setting was changed. Verify any existing R2 image objects before displaying them.

For local checks that must not publish, use the dry run rather than `npm run deploy`. Before another production release, verify the selected environment, bindings, secrets, access policies, backup restoreability, and public domain.

### D1 storage and migration notes

The Worker uses normalized `products`, `product_images`, `inventory_units`, `customers`, `reservations`, `sales`, `device_inspections`, and `audit_logs` tables. D1 batches keep inventory status transitions, reservations, sales, and their audit records atomic. Foreign keys, unique stock tags, one sale per unit, active-reservation uniqueness, and soft deletion preserve referential history. Migration `0001_normalized_storage.sql` copies the legacy JSON record into these tables and retains the old row unchanged; `0003_catalogue_publication_safety.sql` adds publication verification gates and retires only untouched deterministic generated seed units. Apply and verify migrations before deploying code that uses the normalized schema. The old Worker cannot safely be restored after the new Worker has written normalized data, because there is no dual-write compatibility layer; use forward fixes and preserve D1 backups instead.

## Checks and deployment readiness

```text
npm run lint
npm test
npm run build
npm audit
git diff --check
```

Remaining production checks: replace the temporary uniform price with confirmed per-product prices through the admin panel; define shipping/pickup terms; verify the D1 backup can be restored; confirm R2 image contents and the paid Cloudflare Images plan before relying on uploads; and configure sales credentials only if sales-role access is required. Public contact details are live. Admin secrets are configured on the Worker; never use the preview to enter live customer or sales data. Build and migration success alone are not production approval.
