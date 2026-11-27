import assert from 'node:assert/strict';
import test from 'node:test';
import { DEMO_PRODUCTS, DEMO_PRODUCT_CATEGORIES } from '../src/data/demoProducts';

test('demo catalog includes detailed examples for every storefront category', () => {
  for (const category of DEMO_PRODUCT_CATEGORIES) {
    const products = DEMO_PRODUCTS.filter((product) => product.category === category);
    assert.equal(products.length, 12, `Expected twelve demo products in ${category}`);

    for (const product of products) {
      assert.ok(product.brand);
      assert.ok(product.model);
      assert.ok(!product.brand.startsWith('Demo '));
      assert.ok(!/fictional/i.test(product.model));
      assert.ok(product.storage);
      assert.ok(product.condition);
      assert.ok(product.conditionDescription.includes('sample') || product.conditionDescription.includes('Sample') || product.conditionDescription.includes('illustrative') || product.conditionDescription.includes('Illustrative'));
      assert.ok(product.conditionDescription.includes('genuine'));
      assert.ok(product.price > 0);
      assert.ok(product.stockTag?.startsWith('DEMO-'));
      assert.equal(product.status, 'Available');
      assert.ok(product.images.length > 0);
      assert.ok(product.keyFeatures.length >= 3);
      assert.equal(product.inBox.warrantyApplicable, false);
    }
  }

  assert.equal(DEMO_PRODUCTS.length, 72);
  assert.equal(new Set(DEMO_PRODUCTS.map((product) => product.id)).size, DEMO_PRODUCTS.length);
  assert.equal(new Set(DEMO_PRODUCTS.map((product) => product.stockTag)).size, DEMO_PRODUCTS.length);
  assert.ok(DEMO_PRODUCTS.some((product) => product.model === 'Core i5-12400F'));
  assert.ok(DEMO_PRODUCTS.some((product) => product.model === 'P2422H'));
  assert.ok(DEMO_PRODUCTS.some((product) => product.model === 'MX Master 3S'));
  assert.ok(DEMO_PRODUCTS.some((product) => product.model.includes('NVIDIA GeForce RTX 4060 8GB Sample Build')));
});
