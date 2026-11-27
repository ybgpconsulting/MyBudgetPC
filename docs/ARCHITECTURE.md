# My Budget PC architecture

## Application layers

- React and TypeScript storefront: catalogue, category/search/price filters, product details, persisted enquiry cart, customer review form, and WhatsApp message generation.
- Existing inventory context and API contracts: product CRUD, image records, availability units, staff authentication, reservations, and internal sales records.
- Express/PostgreSQL backend: self-hosted application backend with password hashing, signed sessions, database migrations, and staff account bootstrap from environment settings.
- Cloudflare Worker API adapter: D1-backed catalog and staff API, with hosted image uploads through Cloudflare Images and R2 reads for verified legacy assets.

## Product and stock model

The existing product schema is retained to avoid breaking API consumers. Product category is free text and product fields such as storage, RAM, processor, screen size, price, descriptions, feature lists, SKU, images, and status are reused for computer hardware listings. A product record describes one listed configuration; products sharing a model can be offered as alternative configurations. Physical inventory units remain the source of available quantities.

The catalogue is intentionally unseeded. It does not show unrelated sample inventory or invented My Budget PC listings, prices, stock, ratings, warranties, or location details. Administrators add verified listings and categories after authenticating.

## Enquiry flow

The browser stores cart item IDs and quantities under a My Budget PC-specific local-storage key. Current catalogue data supplies the displayed configuration, SKU, availability, and price; stale or unavailable items are reported and cannot be submitted as an available cart. Checkout asks for name, phone, delivery or pickup, conditional address/PIN, and notes. A shared formatter builds a WhatsApp click-to-chat URL only when `VITE_STORE_WHATSAPP_NUMBER` is configured. Opening WhatsApp neither sends the message nor confirms an order; the cart remains stored.

No conventional online payment step is used. Existing internal reservation and sales APIs remain available for staff workflows; a WhatsApp enquiry is not an order record or a confirmed sale.

## Authentication and authorization

The Express/PostgreSQL path retains the existing role checks and password hashing. Staff account email addresses and bootstrap passwords are supplied through environment variables; there are no committed demo credentials. Remote PostgreSQL connections use certificate-verified TLS by default, and disabling TLS is permitted only for local connections. The Cloudflare adapter issues HMAC-signed, expiring staff tokens only when independent My Budget PC secrets are configured. The HMAC secret must contain at least 32 characters and staff passwords at least 12 characters. Worker login requests use a Cloudflare rate-limiting binding and fail closed if the binding or trusted client IP is unavailable; its configured threshold is approximate and per Cloudflare location.

## Images and deployment

Product uploads continue to use the protected `/api/uploads/image` contract. The Worker validates JPEG, PNG, and WebP signatures and limits files to 5 MiB before uploading through the hosted `IMAGES` binding. Cloudflare Images storage requires a paid plan; no billing change is made by this repository configuration. R2 remains available for legacy object reads and deletion. Missing service bindings and hosted-image failures return explicit API errors rather than silently falling back to another store.

The active `npm run deploy` path is the Workers Assets deployment configured by `wrangler.jsonc`. Its `DB` binding targets the verified My Budget PC D1 database and uses the versioned schema in `db/d1-migrations`; `IMAGES` is the hosted image service and `R2` supports legacy assets. Migration `0001_normalized_storage.sql` backfills the prior JSON state into relational tables while keeping the legacy row unchanged as an archive. There is no dual-write layer; do not roll back to the old Worker after normalized writes begin. The public preview is `https://mybudgetpc.ybgp-consulting.workers.dev`; it has no staff secrets, so staff login returns HTTP 503, and it is not a production launch. Deployment preflight checks local configuration and migration files, but does not verify remote migration status, secrets, domain routing, backups, billing-plan availability, or account selection. The separate Pages configuration is used only by `deploy:pages`.
