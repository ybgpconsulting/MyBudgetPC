import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { CATALOG_REFERENCES } from '../src/data/catalogProducts';
import { mapStoreCategory, getModelFamilyImage } from '../src/utils/storefront';
import { categoryFromSlug, slugifyCategory } from '../src/utils/storeRoutes';

test('catalogue retains only the original product identifiers for internal reference', () => {
  assert.equal(CATALOG_REFERENCES.length, 44, 'Expected exactly 44 product references');

  const skus = new Set(CATALOG_REFERENCES.map((p) => p.sku));
  assert.equal(skus.size, 44, 'Every SKU must be unique');

  const ids = new Set(CATALOG_REFERENCES.map((p) => p.id));
  assert.equal(ids.size, 44, 'Every Product ID must be unique');

  for (const product of CATALOG_REFERENCES) {
    assert.ok(product.sku.startsWith('MBPC-'), `SKU ${product.sku} should start with MBPC-`);
    assert.ok(product.brand, `Product ${product.sku} missing brand`);
    assert.ok(product.model, `Product ${product.sku} missing model`);
    assert.deepEqual(Object.keys(product).sort(), ['brand', 'id', 'model', 'sku']);
  }
});

test('mapStoreCategory correctly categorizes diverse models and inputs', () => {
  assert.equal(mapStoreCategory('Laptop', 'ThinkPad T460', 'Lenovo'), 'Business Laptops');
  assert.equal(mapStoreCategory('Laptop', 'Latitude 7420', 'Dell'), 'Premium Business Laptops');
  assert.equal(mapStoreCategory('2-in-1 Laptop', 'Surface Book 2', 'Microsoft'), 'Convertible & Touchscreen');
  assert.equal(mapStoreCategory('Workstation Laptop', 'Precision 5560', 'Dell'), 'Workstations');
  assert.equal(mapStoreCategory('MacBook', 'MacBook Pro A2442', 'Apple'), 'MacBooks');
  assert.equal(mapStoreCategory('Tablet', 'iPad A2429', 'Apple'), 'Tablets');
});

test('storeRoutes category slugs round-trip accurately', () => {
  assert.equal(categoryFromSlug('business-laptops'), 'Business Laptops');
  assert.equal(categoryFromSlug('workstations'), 'Workstations');
  assert.equal(categoryFromSlug('macbooks'), 'MacBooks');
  assert.equal(categoryFromSlug('convertible-touchscreen'), 'Convertible & Touchscreen');
  assert.equal(categoryFromSlug('tablets'), 'Tablets');

  assert.equal(slugifyCategory('Business Laptops'), 'business-laptops');
  assert.equal(slugifyCategory('Convertible & Touchscreen'), 'convertible-and-touchscreen');
  assert.equal(slugifyCategory('Workstations'), 'workstations');
});

test('catalogue migration creates drafts and illustrative images without inventory', () => {
  const sql = fs.readFileSync('db/d1-migrations/0002_catalog_import.sql', 'utf8');
  const productInserts = (sql.match(/INSERT OR IGNORE INTO products/g) || []).length;
  const imageInserts = (sql.match(/INSERT OR IGNORE INTO product_images/g) || []).length;
  const unitInserts = (sql.match(/INSERT OR IGNORE INTO inventory_units/g) || []).length;
  const safetyMigration = fs.readFileSync('db/d1-migrations/0003_catalogue_publication_safety.sql', 'utf8');
  const postgresSafetyMigration = fs.readFileSync('db/migrations/003_catalogue_publication_safety.sql', 'utf8');

  assert.equal(productInserts, 44, 'Must have 44 product inserts');
  assert.equal(imageInserts, 44, 'Must have 44 image inserts');
  assert.equal(unitInserts, 0, 'Catalogue imports must not create physical stock');
  assert.match(sql, /'Unverified', '', NULL/);
  assert.match(sql, /0, NULL, 0, NULL/);
  assert.match(sql, /'\{\}', '\[\]'/);
  assert.match(sql, /Illustrative product-family image; not a photo of a specific unit/);
  assert.match(safetyMigration, /DEFAULT 'draft'/);
  assert.match(safetyMigration, /DEFAULT 0/);
  assert.match(safetyMigration, /SET publication_status = 'published'/);
  assert.match(safetyMigration, /json_set\(inspection_json, '\$\.overallPass', 1\)/);
  assert.doesNotMatch(safetyMigration, /SET status = 'retired'/);
  assert.match(postgresSafetyMigration, /DEFAULT 'draft'/);
  assert.match(postgresSafetyMigration, /DEFAULT false/);
});
