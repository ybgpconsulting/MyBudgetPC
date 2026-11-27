CREATE TABLE IF NOT EXISTS my_budget_pc_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  revision INTEGER NOT NULL DEFAULT 0,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO my_budget_pc_state (id, revision, value)
VALUES (1, 0, '{"products":[],"reservations":[],"sales":[],"customers":[]}');

CREATE TABLE products (
  id TEXT PRIMARY KEY NOT NULL,
  category TEXT NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  storage TEXT NOT NULL DEFAULT 'N/A',
  colour TEXT NOT NULL DEFAULT '',
  color_hex TEXT,
  condition_grade TEXT NOT NULL DEFAULT 'A+',
  condition_description TEXT NOT NULL DEFAULT '',
  battery_health INTEGER CHECK (battery_health IS NULL OR battery_health BETWEEN 0 AND 100),
  price_inr INTEGER NOT NULL CHECK (price_inr >= 0),
  original_msp INTEGER CHECK (original_msp IS NULL OR original_msp >= 0),
  bill_available INTEGER NOT NULL DEFAULT 0 CHECK (bill_available IN (0, 1)),
  bill_amount INTEGER CHECK (bill_amount IS NULL OR bill_amount >= 0),
  price_drop INTEGER NOT NULL DEFAULT 0 CHECK (price_drop IN (0, 1)),
  featured INTEGER NOT NULL DEFAULT 0 CHECK (featured IN (0, 1)),
  stock_tag TEXT,
  screen_size TEXT,
  ram TEXT,
  processor TEXT,
  in_box_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(in_box_json)),
  key_features_json TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(key_features_json)),
  date_added TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
);

CREATE TABLE product_images (
  id TEXT PRIMARY KEY NOT NULL,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  url TEXT NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  is_primary INTEGER NOT NULL DEFAULT 0 CHECK (is_primary IN (0, 1)),
  created_at TEXT NOT NULL
);

CREATE TABLE inventory_units (
  id TEXT PRIMARY KEY NOT NULL,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  stock_tag TEXT NOT NULL UNIQUE,
  imei TEXT,
  status TEXT NOT NULL CHECK (status IN ('available', 'reserved', 'sold', 'retired')),
  sale_price_inr INTEGER CHECK (sale_price_inr IS NULL OR sale_price_inr >= 0),
  inspection_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(inspection_json)),
  operation_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
);

CREATE TABLE customers (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL DEFAULT '',
  email TEXT,
  notes TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE reservations (
  id TEXT PRIMARY KEY NOT NULL,
  inventory_unit_id TEXT NOT NULL REFERENCES inventory_units(id) ON DELETE RESTRICT,
  customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  status TEXT NOT NULL CHECK (status IN ('pending', 'active', 'cancelled', 'expired', 'converted')),
  expires_at TEXT NOT NULL,
  notes TEXT,
  created_by TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE sales (
  id TEXT PRIMARY KEY NOT NULL,
  inventory_unit_id TEXT NOT NULL UNIQUE REFERENCES inventory_units(id) ON DELETE RESTRICT,
  customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
  sold_by_id TEXT NOT NULL,
  seller_name TEXT NOT NULL,
  sale_price_inr INTEGER NOT NULL CHECK (sale_price_inr >= 0),
  previous_sale_price_inr INTEGER CHECK (previous_sale_price_inr IS NULL OR previous_sale_price_inr >= 0),
  discount_inr INTEGER NOT NULL DEFAULT 0 CHECK (discount_inr >= 0),
  notes TEXT,
  sold_at TEXT NOT NULL,
  voided_at TEXT,
  void_reason TEXT
);

CREATE TABLE device_inspections (
  id TEXT PRIMARY KEY NOT NULL,
  inventory_unit_id TEXT NOT NULL REFERENCES inventory_units(id) ON DELETE RESTRICT,
  inspected_by TEXT NOT NULL,
  inspector_name TEXT NOT NULL,
  display_ok INTEGER NOT NULL CHECK (display_ok IN (0, 1)),
  touch_ok INTEGER NOT NULL CHECK (touch_ok IN (0, 1)),
  battery_ok INTEGER NOT NULL CHECK (battery_ok IN (0, 1)),
  cameras_ok INTEGER NOT NULL CHECK (cameras_ok IN (0, 1)),
  speakers_ok INTEGER NOT NULL CHECK (speakers_ok IN (0, 1)),
  microphone_ok INTEGER NOT NULL CHECK (microphone_ok IN (0, 1)),
  charging_ok INTEGER NOT NULL CHECK (charging_ok IN (0, 1)),
  biometric_ok INTEGER NOT NULL CHECK (biometric_ok IN (0, 1)),
  true_tone_ok INTEGER CHECK (true_tone_ok IS NULL OR true_tone_ok IN (0, 1)),
  sensors_ok INTEGER NOT NULL CHECK (sensors_ok IN (0, 1)),
  buttons_ok INTEGER NOT NULL CHECK (buttons_ok IN (0, 1)),
  network_ok INTEGER NOT NULL CHECK (network_ok IN (0, 1)),
  wifi_ok INTEGER NOT NULL CHECK (wifi_ok IN (0, 1)),
  bluetooth_ok INTEGER NOT NULL CHECK (bluetooth_ok IN (0, 1)),
  physical_condition TEXT NOT NULL DEFAULT '',
  replaced_parts TEXT NOT NULL DEFAULT '',
  technician_notes TEXT NOT NULL DEFAULT '',
  overall_pass INTEGER NOT NULL CHECK (overall_pass IN (0, 1)),
  created_at TEXT NOT NULL
);

CREATE TABLE audit_logs (
  id TEXT PRIMARY KEY NOT NULL,
  actor_id TEXT NOT NULL,
  actor_name TEXT NOT NULL,
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  details_json TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(details_json)),
  created_at TEXT NOT NULL
);

CREATE INDEX idx_products_category ON products(category) WHERE deleted_at IS NULL;
CREATE INDEX idx_products_featured ON products(featured, created_at) WHERE deleted_at IS NULL;
CREATE INDEX idx_product_images_product ON product_images(product_id, sort_order);
CREATE INDEX idx_inventory_units_product_status ON inventory_units(product_id, status) WHERE deleted_at IS NULL;
CREATE INDEX idx_inventory_units_status ON inventory_units(status) WHERE deleted_at IS NULL;
CREATE INDEX idx_customers_phone ON customers(phone);
CREATE UNIQUE INDEX one_active_reservation_per_unit
  ON reservations(inventory_unit_id) WHERE status IN ('pending', 'active');
CREATE INDEX idx_reservations_expiry ON reservations(status, expires_at);
CREATE INDEX idx_reservations_unit ON reservations(inventory_unit_id, created_at);
CREATE INDEX idx_reservations_customer ON reservations(customer_id, created_at);
CREATE INDEX idx_sales_customer ON sales(customer_id, sold_at);
CREATE INDEX idx_sales_seller ON sales(sold_by_id, sold_at);
CREATE INDEX idx_inspections_unit ON device_inspections(inventory_unit_id, created_at);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity, entity_id);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at);

INSERT INTO products (
  id, category, brand, model, storage, colour, color_hex, condition_grade,
  condition_description, battery_health, price_inr, original_msp, bill_available,
  bill_amount, price_drop, featured, stock_tag, screen_size, ram, processor,
  in_box_json, key_features_json, date_added, created_at, updated_at
)
SELECT
  json_extract(product.value, '$.id'),
  COALESCE(json_extract(product.value, '$.category'), 'Laptops'),
  COALESCE(json_extract(product.value, '$.brand'), ''),
  COALESCE(json_extract(product.value, '$.model'), ''),
  COALESCE(json_extract(product.value, '$.storage'), 'N/A'),
  COALESCE(json_extract(product.value, '$.colour'), ''),
  json_extract(product.value, '$.colorHex'),
  COALESCE(json_extract(product.value, '$.conditionGrade'), 'A+'),
  COALESCE(json_extract(product.value, '$.conditionDescription'), ''),
  json_extract(product.value, '$.batteryHealth'),
  COALESCE(json_extract(product.value, '$.priceInr'), 0),
  json_extract(product.value, '$.originalMsp'),
  COALESCE(json_extract(product.value, '$.billAvailable'), 0),
  json_extract(product.value, '$.billAmount'),
  COALESCE(json_extract(product.value, '$.priceDrop'), 0),
  COALESCE(json_extract(product.value, '$.featured'), 0),
  json_extract(product.value, '$.stockTag'),
  json_extract(product.value, '$.screenSize'),
  json_extract(product.value, '$.ram'),
  json_extract(product.value, '$.processor'),
  json(COALESCE(json_extract(product.value, '$.inBox'), '{}')),
  json(COALESCE(json_extract(product.value, '$.keyFeatures'), '[]')),
  COALESCE(json_extract(product.value, '$.dateAdded'), date('now')),
  COALESCE(json_extract(product.value, '$.createdAt'), datetime('now')),
  COALESCE(json_extract(product.value, '$.updatedAt'), datetime('now'))
FROM my_budget_pc_state AS state,
  json_each(COALESCE(json_extract(state.value, '$.products'), '[]')) AS product;

INSERT INTO product_images (id, product_id, url, alt_text, sort_order, is_primary, created_at)
SELECT
  lower(hex(randomblob(16))),
  json_extract(product.value, '$.id'),
  json_extract(image.value, '$.url'),
  COALESCE(json_extract(image.value, '$.altText'), ''),
  COALESCE(json_extract(image.value, '$.sortOrder'), image.key),
  COALESCE(json_extract(image.value, '$.isPrimary'), 0),
  COALESCE(json_extract(product.value, '$.createdAt'), datetime('now'))
FROM my_budget_pc_state AS state,
  json_each(COALESCE(json_extract(state.value, '$.products'), '[]')) AS product,
  json_each(COALESCE(json_extract(product.value, '$.images'), '[]')) AS image;

INSERT INTO inventory_units (
  id, product_id, stock_tag, imei, status, sale_price_inr, inspection_json,
  created_at, updated_at
)
SELECT
  json_extract(unit.value, '$.id'),
  json_extract(unit.value, '$.productId'),
  COALESCE(json_extract(unit.value, '$.stockTag'), 'LEGACY-' || json_extract(unit.value, '$.id')),
  json_extract(unit.value, '$.imei'),
  CASE lower(COALESCE(json_extract(unit.value, '$.status'), 'available'))
    WHEN 'booked' THEN 'reserved'
    WHEN 'sold out' THEN 'sold'
    WHEN 'available' THEN 'available'
    WHEN 'reserved' THEN 'reserved'
    WHEN 'sold' THEN 'sold'
    WHEN 'retired' THEN 'retired'
    ELSE 'available'
  END,
  json_extract(unit.value, '$.salePriceInr'),
  json(COALESCE(json_extract(unit.value, '$.inspection'), '{}')),
  COALESCE(json_extract(unit.value, '$.createdAt'), datetime('now')),
  COALESCE(json_extract(unit.value, '$.updatedAt'), datetime('now'))
FROM my_budget_pc_state AS state,
  json_each(COALESCE(json_extract(state.value, '$.products'), '[]')) AS product,
  json_each(COALESCE(json_extract(product.value, '$.units'), '[]')) AS unit;

INSERT INTO customers (id, name, phone, email, notes, created_at, updated_at)
SELECT
  json_extract(customer.value, '$.id'),
  COALESCE(json_extract(customer.value, '$.name'), 'Legacy customer'),
  COALESCE(json_extract(customer.value, '$.phone'), ''),
  json_extract(customer.value, '$.email'),
  COALESCE(json_extract(customer.value, '$.notes'), ''),
  COALESCE(json_extract(customer.value, '$.createdAt'), datetime('now')),
  COALESCE(json_extract(customer.value, '$.updatedAt'), json_extract(customer.value, '$.createdAt'), datetime('now'))
FROM my_budget_pc_state AS state,
  json_each(COALESCE(json_extract(state.value, '$.customers'), '[]')) AS customer;

INSERT OR IGNORE INTO customers (id, name, phone, email, notes, created_at, updated_at)
SELECT
  COALESCE(json_extract(reservation.value, '$.customerId'), 'legacy-reservation-' || json_extract(reservation.value, '$.id')),
  COALESCE(json_extract(reservation.value, '$.customerName'), 'Legacy customer'),
  COALESCE(json_extract(reservation.value, '$.customerPhone'), ''),
  NULL,
  '',
  COALESCE(json_extract(reservation.value, '$.createdAt'), datetime('now')),
  COALESCE(json_extract(reservation.value, '$.createdAt'), datetime('now'))
FROM my_budget_pc_state AS state,
  json_each(COALESCE(json_extract(state.value, '$.reservations'), '[]')) AS reservation
WHERE COALESCE(json_extract(reservation.value, '$.customerId'), json_extract(reservation.value, '$.id')) IS NOT NULL;

INSERT OR IGNORE INTO customers (id, name, phone, email, notes, created_at, updated_at)
SELECT
  'legacy-sale-' || json_extract(sale.value, '$.id'),
  COALESCE(json_extract(sale.value, '$.customerName'), 'Legacy customer'),
  COALESCE(json_extract(sale.value, '$.customerPhone'), ''),
  NULL,
  '',
  COALESCE(json_extract(sale.value, '$.soldAt'), datetime('now')),
  COALESCE(json_extract(sale.value, '$.soldAt'), datetime('now'))
FROM my_budget_pc_state AS state,
  json_each(COALESCE(json_extract(state.value, '$.sales'), '[]')) AS sale
WHERE json_extract(sale.value, '$.id') IS NOT NULL;

INSERT INTO reservations (
  id, inventory_unit_id, customer_id, status, expires_at, notes, created_at, updated_at
)
SELECT
  json_extract(reservation.value, '$.id'),
  json_extract(reservation.value, '$.inventoryUnitId'),
  COALESCE(json_extract(reservation.value, '$.customerId'), 'legacy-reservation-' || json_extract(reservation.value, '$.id')),
  CASE lower(COALESCE(json_extract(reservation.value, '$.status'), 'active'))
    WHEN 'pending' THEN 'pending'
    WHEN 'active' THEN 'active'
    WHEN 'cancelled' THEN 'cancelled'
    WHEN 'expired' THEN 'expired'
    WHEN 'converted' THEN 'converted'
    ELSE 'cancelled'
  END,
  COALESCE(json_extract(reservation.value, '$.expiresAt'), datetime('now')),
  json_extract(reservation.value, '$.notes'),
  COALESCE(json_extract(reservation.value, '$.createdAt'), datetime('now')),
  COALESCE(json_extract(reservation.value, '$.updatedAt'), json_extract(reservation.value, '$.createdAt'), datetime('now'))
FROM my_budget_pc_state AS state,
  json_each(COALESCE(json_extract(state.value, '$.reservations'), '[]')) AS reservation;

INSERT INTO sales (
  id, inventory_unit_id, customer_id, sold_by_id, seller_name, sale_price_inr,
  previous_sale_price_inr, discount_inr, notes, sold_at
)
SELECT
  json_extract(sale.value, '$.id'),
  json_extract(sale.value, '$.inventoryUnitId'),
  'legacy-sale-' || json_extract(sale.value, '$.id'),
  'legacy',
  COALESCE(json_extract(sale.value, '$.sellerName'), 'Legacy import'),
  COALESCE(json_extract(sale.value, '$.salePriceInr'), 0),
  product.price_inr,
  COALESCE(json_extract(sale.value, '$.discountInr'), 0),
  json_extract(sale.value, '$.notes'),
  COALESCE(json_extract(sale.value, '$.soldAt'), datetime('now'))
FROM my_budget_pc_state AS state,
  json_each(COALESCE(json_extract(state.value, '$.sales'), '[]')) AS sale
LEFT JOIN inventory_units AS unit
  ON unit.id = json_extract(sale.value, '$.inventoryUnitId')
LEFT JOIN products AS product
  ON product.id = unit.product_id;
