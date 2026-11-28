ALTER TABLE products
  ADD COLUMN publication_status TEXT NOT NULL DEFAULT 'draft'
  CHECK (publication_status IN ('draft', 'published'));

ALTER TABLE products
  ADD COLUMN details_verified BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE products
  ADD COLUMN price_verified BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE products
  ADD COLUMN deleted_at TIMESTAMPTZ;

ALTER TABLE inventory_units
  ADD COLUMN deleted_at TIMESTAMPTZ;

ALTER TABLE sales
  ADD COLUMN previous_sale_price_inr INTEGER
  CHECK (previous_sale_price_inr IS NULL OR previous_sale_price_inr >= 0);

ALTER TABLE sales
  ADD COLUMN voided_at TIMESTAMPTZ,
  ADD COLUMN void_reason TEXT;

ALTER TABLE products
  ALTER COLUMN condition_grade SET DEFAULT 'Unverified',
  ALTER COLUMN in_box SET DEFAULT '{"chargerIncluded":false,"originalBox":false,"taxInvoiceProvided":false,"cableIncluded":false,"warrantyApplicable":false}'::jsonb;

CREATE INDEX idx_products_publication
  ON products(publication_status, details_verified, featured, created_at DESC);

CREATE INDEX idx_sales_active
  ON sales(sold_at DESC) WHERE voided_at IS NULL;
