import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { CATALOG_PRODUCTS, getCatalogProductBySku, getCatalogProductBySlug } from '../src/data/catalogProducts';
import { mapStoreCategory, getModelFamilyImage } from '../src/utils/storefront';
import { categoryFromSlug, slugifyCategory } from '../src/utils/storeRoutes';

test('catalogue contains all 44 distinct products from Excel workbook', () => {
  assert.equal(CATALOG_PRODUCTS.length, 44, 'Expected exactly 44 products');

  const skus = new Set(CATALOG_PRODUCTS.map((p) => p.sku));
  assert.equal(skus.size, 44, 'Every SKU must be unique');

  const ids = new Set(CATALOG_PRODUCTS.map((p) => p.id));
  assert.equal(ids.size, 44, 'Every Product ID must be unique');

  for (const product of CATALOG_PRODUCTS) {
    assert.ok(product.sku.startsWith('MBPC-'), `SKU ${product.sku} should start with MBPC-`);
    assert.ok(product.name, `Product ${product.sku} missing name`);
    assert.ok(product.brand, `Product ${product.sku} missing brand`);
    assert.ok(product.model, `Product ${product.sku} missing model`);
    assert.ok(product.category, `Product ${product.sku} missing category`);
    assert.ok(product.processor, `Product ${product.sku} missing processor`);
    assert.ok(product.storage, `Product ${product.sku} missing storage`);
    assert.ok(product.images.length > 0, `Product ${product.sku} missing image`);
    assert.ok(product.images[0].startsWith('/product-images/'), `Product ${product.sku} image should be in /product-images/`);
    assert.ok(product.keyFeatures.length >= 2, `Product ${product.sku} needs key features`);
    assert.ok(product.description.length > 50, `Product ${product.sku} description too short`);
    assert.ok(product.seoTitle, `Product ${product.sku} missing SEO title`);
    assert.ok(product.metaDescription, `Product ${product.sku} missing meta description`);
    assert.ok(product.slug, `Product ${product.sku} missing slug`);
    assert.equal(product.price, 0, `Product ${product.sku} price should be 0 (Price on request)`);
  }
});

test('catalogue maps products into expected categories', () => {
  const categories = new Set(CATALOG_PRODUCTS.map((p) => p.category));
  assert.ok(categories.has('Business Laptops'), 'Must include Business Laptops');
  assert.ok(categories.has('Premium Business Laptops'), 'Must include Premium Business Laptops');
  assert.ok(categories.has('Convertible & Touchscreen'), 'Must include Convertible & Touchscreen');
  assert.ok(categories.has('Workstations'), 'Must include Workstations');
  assert.ok(categories.has('MacBooks'), 'Must include MacBooks');
  assert.ok(categories.has('Tablets'), 'Must include Tablets');

  // Verify Workstations
  const workstations = CATALOG_PRODUCTS.filter((p) => p.category === 'Workstations');
  assert.ok(workstations.length >= 4, 'Expected at least 4 workstations');
  assert.ok(workstations.some((p) => p.model === 'Precision 5560'));
  assert.ok(workstations.some((p) => p.model === 'ZBook Studio G9'));

  // Verify MacBooks
  const macbooks = CATALOG_PRODUCTS.filter((p) => p.category === 'MacBooks');
  assert.ok(macbooks.length >= 8, 'Expected at least 8 MacBooks');
  assert.ok(macbooks.some((p) => p.model === 'MacBook Pro A2442'));
  assert.ok(macbooks.some((p) => p.model === 'MacBook Air A3241'));

  // Verify Tablet
  const tablets = CATALOG_PRODUCTS.filter((p) => p.category === 'Tablets');
  assert.equal(tablets.length, 1, 'Expected 1 iPad tablet');
  assert.equal(tablets[0].model, 'iPad A2429');
});

test('catalogue helper lookups by SKU and slug work accurately', () => {
  const p1 = getCatalogProductBySku('MBPC-0001');
  assert.ok(p1);
  assert.equal(p1?.model, 'ThinkPad T460');

  const pLast = getCatalogProductBySku('MBPC-0044');
  assert.ok(pLast);
  assert.equal(pLast?.model, 'ZBook 15 G5');

  const pSlug = getCatalogProductBySlug(p1!.slug);
  assert.equal(pSlug?.id, p1?.id);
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

test('D1 migration file exists and contains 44 INSERT statements for products, images, and units', () => {
  const sql = fs.readFileSync('db/d1-migrations/0002_catalog_import.sql', 'utf8');
  const productInserts = (sql.match(/INSERT OR IGNORE INTO products/g) || []).length;
  const imageInserts = (sql.match(/INSERT OR IGNORE INTO product_images/g) || []).length;
  const unitInserts = (sql.match(/INSERT OR IGNORE INTO inventory_units/g) || []).length;

  assert.equal(productInserts, 44, 'Must have 44 product inserts');
  assert.equal(imageInserts, 44, 'Must have 44 image inserts');
  assert.equal(unitInserts, 44, 'Must have 44 inventory unit inserts');
});
