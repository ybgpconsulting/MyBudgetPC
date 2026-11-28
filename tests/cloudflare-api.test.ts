import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { onRequest } from '../functions/api/[[path]]';
import worker from '../worker';

class MemoryD1 {
  private readonly database = new DatabaseSync(':memory:');
  private batchQueue: Promise<void> = Promise.resolve();

  constructor(
    private readonly queryError?: (query: string) => Error | undefined,
    legacyState: Record<string, unknown> = { products: [], reservations: [], sales: [], customers: [] },
  ) {
    this.database.exec('PRAGMA foreign_keys = ON;');
    this.database.exec(`
      CREATE TABLE my_budget_pc_state (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        revision INTEGER NOT NULL DEFAULT 0,
        value TEXT NOT NULL,
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);
    this.database.prepare(
      'INSERT INTO my_budget_pc_state (id, revision, value) VALUES (1, 0, ?)',
    ).run(JSON.stringify(legacyState));
    for (const migration of [
      '0001_normalized_storage.sql',
      '0002_catalog_import.sql',
      '0003_catalogue_publication_safety.sql',
    ]) {
      this.database.exec(readFileSync(new URL(`../db/d1-migrations/${migration}`, import.meta.url), 'utf8'));
    }
  }

  execute(query: string, ...values: SQLInputValue[]) {
    return this.database.prepare(query).run(...values);
  }

  queryAll<T>(query: string, ...values: SQLInputValue[]) {
    return this.database.prepare(query).all(...values) as T[];
  }

  prepare(query: string) {
    const createStatement = (values: SQLInputValue[] = []) => ({
      bind: (...bound: unknown[]) => createStatement(bound as SQLInputValue[]),
      first: async <T,>() => {
        const error = this.queryError?.(query);
        if (error) throw error;
        return (this.database.prepare(query).get(...values) as T | undefined) || null;
      },
      all: async <T,>() => {
        const error = this.queryError?.(query);
        if (error) throw error;
        return {
          results: this.database.prepare(query).all(...values) as T[],
          success: true,
          meta: { changes: 0 },
        };
      },
      run: async <T,>() => {
        const error = this.queryError?.(query);
        if (error) throw error;
        const result = this.database.prepare(query).run(...values);
        return { success: true, meta: { changes: Number(result.changes) } };
      },
    });
    return createStatement();
  }

  batch<T = unknown>(statements: ReturnType<MemoryD1['prepare']>[]) {
    const operation = this.batchQueue.then(async () => {
      this.database.exec('BEGIN');
      try {
        const results = [];
        for (const item of statements) results.push(await item.run<T>());
        this.database.exec('COMMIT');
        return results;
      } catch (error) {
        this.database.exec('ROLLBACK');
        throw error;
      }
    });
    this.batchQueue = operation.then(() => undefined, () => undefined);
    return operation;
  }
}

type TestAuthConfig = {
  MBPC_AUTH_SECRET?: string;
  MBPC_ADMIN_EMAIL?: string;
  MBPC_ADMIN_PASSWORD?: string;
  MBPC_SALES_EMAIL?: string;
  MBPC_SALES_PASSWORD?: string;
};

const authConfig: Required<TestAuthConfig> = {
  MBPC_AUTH_SECRET: 'test-secret-with-more-than-thirty-two-characters',
  MBPC_ADMIN_EMAIL: 'admin@example.test',
  MBPC_ADMIN_PASSWORD: 'local-test-admin-password',
  MBPC_SALES_EMAIL: 'sales@example.test',
  MBPC_SALES_PASSWORD: 'local-test-sales-password',
};

const allowLoginRateLimiter = {
  limit: async () => ({ success: true }),
};

const makeRequest = (path: string, method = 'GET', body?: unknown, token?: string) => {
  const headers = new Headers();
  headers.set('cf-connecting-ip', '203.0.113.1');
  if (body !== undefined) headers.set('content-type', 'application/json');
  if (token) headers.set('authorization', `Bearer ${token}`);
  return new Request(`https://store.example${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
};

const makeUploadRequest = (token: string | undefined, bytes: Uint8Array, contentType: string, filename: string) => {
  const form = new FormData();
  form.append('image', new Blob([bytes], { type: contentType }), filename);
  const headers = new Headers();
  if (token) headers.set('authorization', `Bearer ${token}`);
  return new Request('https://store.example/api/uploads/image', {
    method: 'POST',
    headers,
    body: form,
  });
};

async function recordPassedInspection(db: MemoryD1, adminToken: string, inventoryUnitId: string) {
  const inspectionResponse = await call(db, '/api/inspections', 'POST', {
    inventoryUnitId,
    displayOk: true,
    touchOk: true,
    batteryOk: true,
    camerasOk: true,
    speakersOk: true,
    microphoneOk: true,
    chargingOk: true,
    biometricOk: true,
    sensorsOk: true,
    buttonsOk: true,
    networkOk: true,
    wifiOk: true,
    bluetoothOk: true,
  }, adminToken, authConfig);
  assert.equal(inspectionResponse.status, 201);
}

async function createInventoryUnit(
  db: MemoryD1,
  adminToken: string,
  productId: string,
  stockTag: string,
  inspect = true,
): Promise<string> {
  const response = await call(db, '/api/inventory', 'POST', {
    productId,
    stockTag,
    salePriceInr: 50000,
  }, adminToken, authConfig);
  assert.equal(response.status, 201);
  const unit = await response.json() as { id: string };
  if (inspect) await recordPassedInspection(db, adminToken, unit.id);
  return unit.id;
}

function makeImagesBinding() {
  const uploaded: Array<{ image: ArrayBuffer; options: { filename: string; metadata: Record<string, unknown>; requireSignedURLs: boolean } }> = [];
  const deleted: string[] = [];
  const imageId = '550e8400-e29b-41d4-a716-446655440000';
  return {
    imageId,
    uploaded,
    deleted,
    binding: {
      hosted: {
        upload: async (
          image: ArrayBuffer,
          options: { filename: string; metadata: Record<string, unknown>; requireSignedURLs: boolean },
        ) => {
          if (image.byteLength < 24) throw new Error('Image decoder rejected the file.');
          uploaded.push({ image, options });
          return {
            id: imageId,
            variants: [`https://imagedelivery.net/account/${imageId}/public`],
          };
        },
        image: (id: string) => ({
          delete: async () => {
            deleted.push(id);
            return true;
          },
        }),
      },
    },
  };
}

async function call(
  db: MemoryD1,
  path: string,
  method = 'GET',
  body?: unknown,
  token?: string,
  config: TestAuthConfig = {},
  loginRateLimiter: { limit(options: { key: string }): Promise<{ success: boolean }> } = allowLoginRateLimiter,
) {
  return onRequest({
    request: makeRequest(path, method, body, token),
    env: { DB: db, ...config, LOGIN_RATE_LIMITER: loginRateLimiter },
  });
}

test('Worker login rate limiting rejects excess attempts for the trusted client IP', async () => {
  const db = new MemoryD1();
  let observedKey: string | undefined;
  const limiter = {
    limit: async ({ key }: { key: string }) => {
      observedKey = key;
      return { success: false };
    },
  };

  const response = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig, limiter);

  assert.equal(response.status, 429);
  assert.equal(response.headers.get('retry-after'), '60');
  assert.equal(observedKey, '203.0.113.1');
});

test('Worker login fails closed when login rate limiting is not configured', async () => {
  const db = new MemoryD1();
  const response = await onRequest({
    request: makeRequest('/api/auth/login', 'POST', {
      email: authConfig.MBPC_ADMIN_EMAIL,
      password: authConfig.MBPC_ADMIN_PASSWORD,
    }),
    env: { DB: db, ...authConfig },
  });

  assert.equal(response.status, 503);
});

test('Worker login fails closed when the rate limiter is unavailable', async () => {
  const db = new MemoryD1();
  const response = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig, {
    limit: async () => {
      throw new Error('test rate limiter failure');
    },
  });

  assert.equal(response.status, 503);
});

test('Pages API rejects invalid optional tokens and protects inventory-unit details', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const login = await loginResponse.json() as { token: string };

  const createResponse = await call(db, '/api/products', 'POST', {
    category: 'Laptops',
    brand: 'Example',
    model: 'Private-unit-test',
    storage: '512GB SSD',
    colour: 'Black',
    priceInr: 50000,
    conditionGrade: 'A',
    conditionDescription: 'Test listing',
    publicationStatus: 'published',
    detailsVerified: true,
    images: [{
      url: 'https://images.example.test/example.webp',
      altText: 'Example image',
      sortOrder: 0,
      isPrimary: true,
    }],
    units: [],
  }, login.token, authConfig);
  assert.equal(createResponse.status, 201);
  const created = await createResponse.json() as { id: string };
  const inventoryUnitId = await createInventoryUnit(db, login.token, created.id, 'PRIVATE-UNIT-1');

  const publicList = await call(db, '/api/products?page=1&limit=1');
  assert.equal(publicList.status, 200);
  const publicCatalog = await publicList.json() as {
    products: Array<{ units: Array<Record<string, unknown>> }>;
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  assert.equal(publicCatalog.total, 1);
  assert.equal(publicCatalog.page, 1);
  assert.equal(publicCatalog.limit, 1);
  assert.equal(publicCatalog.pages, 1);
  assert.deepEqual(publicCatalog.products[0].units, [{ status: 'available', salePriceInr: 50000 }]);
  assert.equal('id' in publicCatalog.products[0].units[0], false);
  assert.equal('stockTag' in publicCatalog.products[0].units[0], false);

  const publicDetail = await call(db, `/api/products/${created.id}`);
  const publicProduct = await publicDetail.json() as {
    units: Array<Record<string, unknown>>;
    images: Array<{ isPrimary: boolean }>;
  };
  assert.deepEqual(publicProduct.units[0], { status: 'available', salePriceInr: 50000 });
  assert.equal(publicProduct.images[0].isPrimary, true);

  const publicInventory = await call(db, `/api/products/${created.id}/inventory`);
  assert.equal(publicInventory.status, 401);
  const invalidOptionalToken = await call(db, '/api/products', 'GET', undefined, 'invalid-token', authConfig);
  assert.equal(invalidOptionalToken.status, 401);
  const invalidHealthToken = await call(db, '/api/health', 'GET', undefined, 'invalid-token', authConfig);
  assert.equal(invalidHealthToken.status, 401);
  for (const staffPath of ['/api/inventory', '/api/customers', '/api/reservations', '/api/sales', '/api/inspections']) {
    const response = await call(db, staffPath);
    assert.equal(response.status, 401, `${staffPath} should require staff authentication`);
  }

  const staffInventory = await call(db, `/api/products/${created.id}/inventory`, 'GET', undefined, login.token, authConfig);
  assert.equal(staffInventory.status, 200);
  const staffUnits = await staffInventory.json() as Array<{ id: string; stockTag: string }>;
  assert.equal(staffUnits[0]?.id, inventoryUnitId);
  assert.equal(staffUnits[0]?.stockTag, 'PRIVATE-UNIT-1');
});

test('new products stay private until an admin verifies and publishes them', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const login = await loginResponse.json() as { token: string };
  const createResponse = await call(db, '/api/products', 'POST', {
    brand: 'Example',
    model: 'Unverified draft',
    priceInr: 75000,
  }, login.token, authConfig);
  assert.equal(createResponse.status, 201);
  const created = await createResponse.json() as {
    id: string;
    units: unknown[];
    publicationStatus: string;
    detailsVerified: boolean;
    priceVerified: boolean;
  };
  assert.deepEqual(created.units, []);
  assert.equal(created.publicationStatus, 'draft');
  assert.equal(created.detailsVerified, false);
  assert.equal(created.priceVerified, false);

  const hidden = await call(db, `/api/products/${created.id}`);
  assert.equal(hidden.status, 404);
  const publishResponse = await call(db, `/api/products/${created.id}`, 'PATCH', {
    publicationStatus: 'published',
  }, login.token, authConfig);
  assert.equal(publishResponse.status, 400);

  const verifyResponse = await call(db, `/api/products/${created.id}`, 'PATCH', {
    detailsVerified: true,
    publicationStatus: 'published',
  }, login.token, authConfig);
  assert.equal(verifyResponse.status, 200);
  const publicProductResponse = await call(db, `/api/products/${created.id}`);
  assert.equal(publicProductResponse.status, 200);
  const publicProduct = await publicProductResponse.json() as {
    priceInr: number;
    priceVerified?: boolean;
    units: unknown[];
    detailsVerified: boolean;
  };
  assert.equal(publicProduct.priceInr, 75000);
  assert.equal(publicProduct.detailsVerified, true);
  assert.deepEqual(publicProduct.units, []);
  assert.equal('priceVerified' in publicProduct, false);
});

test('public APIs mask per-unit prices until the product price is verified', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const login = await loginResponse.json() as { token: string };
  const productResponse = await call(db, '/api/products', 'POST', {
    brand: 'Example',
    model: 'Unpriced unit',
    priceInr: 0,
    publicationStatus: 'published',
    detailsVerified: true,
  }, login.token, authConfig);
  const product = await productResponse.json() as { id: string };
  const unitId = await createInventoryUnit(db, login.token, product.id, 'UNPRICED-UNIT-1');

  const publicResponse = await call(db, `/api/products/${product.id}`);
  assert.equal(publicResponse.status, 200);
  const publicProduct = await publicResponse.json() as {
    priceInr: number;
    units: Array<{ status: string; salePriceInr: number | null }>;
  };
  assert.equal(publicProduct.priceInr, 0);
  assert.deepEqual(publicProduct.units, [{ status: 'available', salePriceInr: null }]);
  const publicInventoryResponse = await call(db, `/api/products/${product.id}/inventory`);
  assert.equal(publicInventoryResponse.status, 401);
  assert.ok(unitId);
});

test('Cloudflare image uploads validate files, use hosted Images, and allow admin deletion', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const login = await loginResponse.json() as { token: string };
  const images = makeImagesBinding();
  const r2 = {
    get: async () => null,
    delete: async () => undefined,
  };
  const unauthenticated = await onRequest({
    request: makeUploadRequest(undefined, new Uint8Array(), 'image/png', 'image.png'),
    env: { DB: db, R2: r2, IMAGES: images.binding, ...authConfig },
  });
  assert.equal(unauthenticated.status, 401);

  const validPng = Uint8Array.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
    0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
    0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4, 0x89,
    0x00, 0x00, 0x00, 0x0b, 0x49, 0x44, 0x41, 0x54,
    0x08, 0xd7, 0x63, 0x60, 0x60, 0x60, 0xf8, 0x0f,
    0x00, 0x01, 0x04, 0x01, 0x00, 0x5c, 0x72, 0xa8, 0x66,
    0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
  ]);
  const success = await onRequest({
    request: makeUploadRequest(login.token, validPng, 'image/png', 'product.png'),
    env: { DB: db, R2: r2, IMAGES: images.binding, ...authConfig },
  });
  assert.equal(success.status, 201);
  assert.deepEqual(await success.json(), {
    id: images.imageId,
    url: `https://imagedelivery.net/account/${images.imageId}/public`,
    filename: images.imageId,
    size: validPng.byteLength,
  });
  assert.equal(images.uploaded.length, 1);
  assert.match(images.uploaded[0].options.filename, /^mybudgetpc-[0-9a-f-]+\.png$/);
  assert.deepEqual(images.uploaded[0].options.metadata, { source: 'mybudgetpc' });
  assert.equal(images.uploaded[0].options.requireSignedURLs, false);

  const health = await onRequest({
    request: makeRequest('/api/health'),
    env: { DB: db, IMAGES: images.binding },
  });
  assert.equal(health.status, 200);
  assert.equal((await health.json() as { imageStorage: string }).imageStorage, 'Cloudflare Images binding configured');

  const files = [
    { bytes: new TextEncoder().encode('<script>alert(1)</script>'), type: 'image/png', name: 'spoofed.png', status: 415 },
    { bytes: new Uint8Array(5 * 1024 * 1024 + 1), type: 'image/jpeg', name: 'oversized.jpg', status: 413 },
    { bytes: new Uint8Array([0xff, 0xd8, 0xff, 0x00]), type: 'image/jpeg', name: 'corrupt.jpg', status: 503 },
    { bytes: new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>'), type: 'image/svg+xml', name: 'active.svg', status: 415 },
    { bytes: validPng, type: 'image/jpeg', name: 'mismatched.jpg', status: 415 },
  ];

  for (const file of files) {
    const response = await onRequest({
      request: makeUploadRequest(login.token, file.bytes, file.type, file.name),
      env: { DB: db, R2: r2, IMAGES: images.binding, ...authConfig },
    });
    assert.equal(response.status, file.status, `${file.name} should be rejected`);
  }
  assert.equal(images.uploaded.length, 1);

  const deletion = await onRequest({
    request: makeRequest(`/api/uploads/${images.imageId}`, 'DELETE', undefined, login.token),
    env: { DB: db, R2: r2, IMAGES: images.binding, ...authConfig },
  });
  assert.equal(deletion.status, 200);
  assert.deepEqual(images.deleted, [images.imageId]);
});

test('Pages API preserves inventory units on product updates and filters any available unit', async () => {
  const db = new MemoryD1();
  const adminLoginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const adminLogin = await adminLoginResponse.json() as { token: string };
  const productResponse = await call(db, '/api/products', 'POST', {
    category: 'Laptops',
    brand: 'Example',
    model: 'Multi-unit-test',
    priceInr: 50000,
    publicationStatus: 'published',
    detailsVerified: true,
    images: [],
  }, adminLogin.token, authConfig);
  const product = await productResponse.json() as { id: string; units: Array<{ id: string }> };
  assert.equal(product.units.length, 0);
  const firstUnitId = await createInventoryUnit(db, adminLogin.token, product.id, 'EXAMPLE-MULTI-UNIT-1');

  const soldResponse = await call(db, `/api/inventory/${firstUnitId}/status`, 'PATCH', {
    status: 'sold',
  }, adminLogin.token, authConfig);
  assert.equal(soldResponse.status, 400);
  const saleResponse = await call(db, '/api/sales', 'POST', {
    inventoryUnitId: firstUnitId,
    customerName: 'Test customer',
    customerPhone: '9876543210',
    salePriceInr: 50000,
  }, adminLogin.token, authConfig);
  assert.equal(saleResponse.status, 201);

  const inventoryResponse = await call(db, '/api/inventory', 'POST', {
    productId: product.id,
    stockTag: 'EXAMPLE-MULTI-UNIT-2',
    imei: '123456789012345',
    salePriceInr: 0,
  }, adminLogin.token, authConfig);
  assert.equal(inventoryResponse.status, 201);
  const createdUnit = await inventoryResponse.json() as {
    id: string;
    productId: string;
    stockTag: string;
    status: string;
  };
  assert.equal(createdUnit.productId, product.id);
  assert.equal(createdUnit.stockTag, 'EXAMPLE-MULTI-UNIT-2');
  assert.equal(createdUnit.status, 'available');
  await recordPassedInspection(db, adminLogin.token, createdUnit.id);

  const duplicateStockTag = await call(db, '/api/inventory', 'POST', {
    productId: product.id,
    stockTag: 'EXAMPLE-MULTI-UNIT-2',
  }, adminLogin.token, authConfig);
  assert.equal(duplicateStockTag.status, 409);

  const invalidInventory = await call(db, '/api/inventory', 'POST', {
    productId: product.id,
    stockTag: '',
    salePriceInr: -1,
  }, adminLogin.token, authConfig);
  assert.equal(invalidInventory.status, 400);

  const salesLoginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_SALES_EMAIL,
    password: authConfig.MBPC_SALES_PASSWORD,
  }, undefined, authConfig);
  const salesLogin = await salesLoginResponse.json() as { token: string };
  const salesCreateAttempt = await call(db, '/api/inventory', 'POST', {
    productId: product.id,
    stockTag: 'EXAMPLE-MULTI-UNIT-3',
  }, salesLogin.token, authConfig);
  assert.equal(salesCreateAttempt.status, 403);

  const availableProductsBeforeEditResponse = await call(db, '/api/products?availableOnly=true');
  const availableProductsBeforeEdit = await availableProductsBeforeEditResponse.json() as {
    products: Array<{ id: string }>;
  };
  assert.ok(availableProductsBeforeEdit.products.some(item => item.id === product.id));

  const updateResponse = await call(db, `/api/products/${product.id}`, 'PATCH', {
    model: 'Updated multi-unit test',
    priceInr: 52000,
  }, adminLogin.token, authConfig);
  assert.equal(updateResponse.status, 200);
  const updateResult = await updateResponse.json() as { publicationStatus: string; detailsVerified: boolean };
  assert.equal(updateResult.publicationStatus, 'draft');
  assert.equal(updateResult.detailsVerified, false);

  const unitsResponse = await call(db, `/api/products/${product.id}/inventory`, 'GET', undefined, adminLogin.token, authConfig);
  const units = await unitsResponse.json() as Array<{
    id: string;
    status: string;
    stockTag: string;
    imei?: string;
    salePriceInr: number | null;
  }>;
  assert.equal(unitsResponse.status, 200);
  assert.deepEqual(units.map(unit => unit.id), [firstUnitId, createdUnit.id]);
  assert.equal(units[0].status, 'sold');
  assert.equal(units[1].status, 'available');
  assert.equal(units[1].stockTag, 'EXAMPLE-MULTI-UNIT-2');
  assert.equal(units[1].imei, '123456789012345');
  assert.equal(units[1].salePriceInr, 0);

  const availableProductsResponse = await call(db, '/api/products?availableOnly=true');
  const availableProducts = await availableProductsResponse.json() as {
    products: Array<{ id: string }>;
  };
  assert.ok(!availableProducts.products.some(item => item.id === product.id));
});

test('Pages API starts with an empty My Budget PC catalogue', async () => {
  const db = new MemoryD1();
  const response = await call(db, '/api/products?page=1&limit=1');
  assert.equal(response.status, 200);
  const catalog = await response.json() as {
    products: unknown[];
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  assert.deepEqual(catalog.products, []);
  assert.equal(catalog.total, 0);
  assert.equal(catalog.page, 1);
  assert.equal(catalog.limit, 1);
  assert.equal(catalog.pages, 0);
  assert.deepEqual(catalog.products, []);
});

test('owner-confirmed legacy listings stay published and inspected by the safety migration', () => {
  const productId = 'mbpc-mbpc-0001';
  const createdAt = '2026-01-01T00:00:00.000Z';
  const db = new MemoryD1(undefined, {
    products: [{
      id: productId,
      category: 'Business Laptops',
      brand: 'Lenovo',
      model: 'ThinkPad T460',
      storage: '256 GB SSD',
      colour: 'Silver/Black',
      conditionGrade: 'A+',
      conditionDescription: 'Grade A+ refurbished enterprise hardware. Inspection completed.',
      priceInr: 0,
      billAvailable: true,
      featured: true,
      stockTag: 'MBPC-0001',
      images: [{
        url: '/product-images/thinkpad.svg',
        altText: 'Lenovo ThinkPad T460 - MyBudgetPC',
        sortOrder: 0,
        isPrimary: true,
      }],
      units: [{
        id: `${productId}-unit-1`,
        productId,
        stockTag: 'MBPC-0001-U1',
        status: 'available',
        salePriceInr: 0,
        inspection: { multi_point_verified: true },
        createdAt,
        updatedAt: createdAt,
      }],
      createdAt,
      updatedAt: createdAt,
    }],
    reservations: [],
    sales: [],
    customers: [],
  });

  const product = db.queryAll<{
    publication_status: string;
    details_verified: number;
    price_verified: number;
  }>('SELECT publication_status, details_verified, price_verified FROM products WHERE id = ?', productId)[0];
  const unit = db.queryAll<{ status: string; inspection_json: string }>(
    'SELECT status, inspection_json FROM inventory_units WHERE product_id = ?',
    productId,
  )[0];
  const image = db.queryAll<{ alt_text: string }>(
    'SELECT alt_text FROM product_images WHERE product_id = ? ORDER BY id LIMIT 1',
    productId,
  )[0];

  assert.deepEqual({ ...product }, {
    publication_status: 'published',
    details_verified: 1,
    price_verified: 1,
  });
  assert.equal(unit.status, 'available');
  assert.equal(JSON.parse(unit.inspection_json).overallPass, 1);
  assert.match(image.alt_text, /Illustrative product-family image/);
});

test('D1 migration preserves legacy products, inventory, customer, reservation, and sale data', () => {
  const database = new DatabaseSync(':memory:');
  const legacyState = {
    products: [{
      id: 'legacy-product',
      category: 'Laptops',
      brand: 'Legacy brand',
      model: 'Legacy model',
      storage: '512GB SSD',
      colour: 'Black',
      colorHex: '#000000',
      conditionGrade: 'A',
      conditionDescription: 'Legacy listing',
      priceInr: 50000,
      billAvailable: true,
      priceDrop: false,
      featured: true,
      stockTag: 'LEGACY-PRODUCT',
      inBox: { chargerIncluded: true },
      keyFeatures: ['Test feature'],
      images: [{ url: 'https://images.example.test/device.webp', altText: 'Device', sortOrder: 0, isPrimary: true }],
      units: [
        { id: 'legacy-unit-sold', productId: 'legacy-product', stockTag: 'LEGACY-1', status: 'sold', salePriceInr: 45000 },
        { id: 'legacy-unit-reserved', productId: 'legacy-product', stockTag: 'LEGACY-2', status: 'reserved', salePriceInr: 50000 },
      ],
      dateAdded: '2025-01-01',
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
    }],
    reservations: [{
      id: 'legacy-reservation',
      inventoryUnitId: 'legacy-unit-reserved',
      customerId: 'legacy-customer',
      customerName: 'Legacy customer',
      customerPhone: '9876543210',
      status: 'active',
      expiresAt: '2025-01-03T00:00:00.000Z',
      createdAt: '2025-01-02T00:00:00.000Z',
    }],
    sales: [{
      id: 'legacy-sale',
      inventoryUnitId: 'legacy-unit-sold',
      customerName: 'Sale customer',
      customerPhone: '9876500000',
      sellerName: 'Legacy seller',
      salePriceInr: 45000,
      discountInr: 5000,
      soldAt: '2025-01-02T00:00:00.000Z',
    }],
    customers: [{
      id: 'legacy-customer',
      name: 'Legacy customer',
      phone: '9876543210',
      email: null,
      notes: '',
      createdAt: '2025-01-02T00:00:00.000Z',
    }],
  };
  database.exec(`
    CREATE TABLE my_budget_pc_state (
      id INTEGER PRIMARY KEY,
      revision INTEGER NOT NULL DEFAULT 0,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  database.prepare('INSERT INTO my_budget_pc_state (id, revision, value) VALUES (1, 0, ?)').run(JSON.stringify(legacyState));

  database.exec(readFileSync(
    new URL('../db/d1-migrations/0001_normalized_storage.sql', import.meta.url),
    'utf8',
  ));

  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM products').get()?.count, 1);
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM product_images').get()?.count, 1);
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM inventory_units').get()?.count, 2);
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM reservations').get()?.count, 1);
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM sales').get()?.count, 1);
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM customers').get()?.count, 2);
  assert.equal(database.prepare("SELECT status FROM inventory_units WHERE id = 'legacy-unit-reserved'").get()?.status, 'reserved');
  assert.equal(database.prepare("SELECT seller_name FROM sales WHERE id = 'legacy-sale'").get()?.seller_name, 'Legacy seller');
  assert.deepEqual(
    JSON.parse(String(database.prepare('SELECT value FROM my_budget_pc_state WHERE id = 1').get()?.value)),
    legacyState,
  );
  database.close();
});

test('Pages API does not expose default or Cortek demo staff credentials', async () => {
  const db = new MemoryD1();
  const noConfiguration = await call(db, '/api/auth/login', 'POST', {
    email: 'admin@example.test',
    password: 'anything-at-all',
  });
  assert.equal(noConfiguration.status, 503);

  const legacyDemo = await call(db, '/api/auth/login', 'POST', {
    email: 'admin@demo.cortek.in',
    password: 'Demo1234!',
  }, undefined, authConfig);
  assert.equal(legacyDemo.status, 401);
});

test('Pages API signs staff tokens and enforces admin-only deletion', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  assert.equal(loginResponse.status, 200);
  const login = await loginResponse.json() as { token: string; user: { role: string } };
  assert.equal(login.user.role, 'admin');

  const meResponse = await call(db, '/api/auth/me', 'GET', undefined, login.token, authConfig);
  assert.equal(meResponse.status, 200);
  const me = await meResponse.json() as { email: string; role: string; exp?: number };
  assert.equal(me.email, authConfig.MBPC_ADMIN_EMAIL);
  assert.equal(me.role, 'admin');
  assert.equal(me.exp, undefined);

  const productResponse = await call(db, '/api/products', 'POST', {
    category: 'Laptops',
    brand: 'Example',
    model: 'Workstation',
    storage: '1TB SSD',
    colour: '',
    priceInr: 100000,
    conditionGrade: 'A+',
    conditionDescription: '',
    images: [],
    units: [],
  }, login.token, authConfig);
  assert.equal(productResponse.status, 201);
  const product = await productResponse.json() as { id: string; units: Array<{ id: string }> };
  assert.deepEqual(product.units, []);

  const salesLoginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_SALES_EMAIL,
    password: authConfig.MBPC_SALES_PASSWORD,
  }, undefined, authConfig);
  const salesLogin = await salesLoginResponse.json() as { token: string; user: { role: string } };
  assert.equal(salesLogin.user.role, 'sales');

  const deniedDelete = await call(db, `/api/products/${product.id}`, 'DELETE', undefined, salesLogin.token, authConfig);
  assert.equal(deniedDelete.status, 403);
  const adminDelete = await call(db, `/api/products/${product.id}`, 'DELETE', undefined, login.token, authConfig);
  assert.equal(adminDelete.status, 200);

  const [payload, signature] = login.token.split('.');
  assert.ok(payload && signature);
  const changedSignature = `${signature[0] === 'A' ? 'B' : 'A'}${signature.slice(1)}`;
  const tamperedToken = `${payload}.${changedSignature}`;
  const invalidSession = await call(db, '/api/auth/me', 'GET', undefined, tamperedToken, authConfig);
  assert.equal(invalidSession.status, 401);
});

test('Worker tokens are revoked when configured credentials change or are removed', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const login = await loginResponse.json() as { token: string };
  const rotatedConfig = {
    ...authConfig,
    MBPC_ADMIN_PASSWORD: 'rotated-admin-password-with-sufficient-length',
  };
  const revokedConfig = {
    MBPC_AUTH_SECRET: authConfig.MBPC_AUTH_SECRET,
    MBPC_SALES_EMAIL: authConfig.MBPC_SALES_EMAIL,
    MBPC_SALES_PASSWORD: authConfig.MBPC_SALES_PASSWORD,
  };
  const currentSession = await call(db, '/api/auth/me', 'GET', undefined, login.token, authConfig);
  const revokedSession = await call(db, '/api/auth/me', 'GET', undefined, login.token, rotatedConfig);
  const removedCredentialSession = await call(db, '/api/auth/me', 'GET', undefined, login.token, revokedConfig);

  assert.equal(currentSession.status, 200);
  assert.equal(revokedSession.status, 401);
  assert.equal(removedCredentialSession.status, 401);
});

test('Pages API preserves inventory reservation and sale workflows', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_SALES_EMAIL,
    password: authConfig.MBPC_SALES_PASSWORD,
  }, undefined, authConfig);
  const login = await loginResponse.json() as { token: string };

  const createResponse = await call(db, '/api/products', 'POST', {
    category: 'Desktop Computers',
    brand: 'Example',
    model: 'Workstation',
    storage: '2TB SSD',
    colour: '',
    priceInr: 100000,
    conditionGrade: 'A+',
    conditionDescription: '',
    images: [],
    units: [],
  }, login.token, authConfig);
  const product = await createResponse.json() as { id: string; units: Array<{ id: string }> };
  assert.deepEqual(product.units, []);
  const adminLoginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const adminLogin = await adminLoginResponse.json() as { token: string };
  const inventoryUnitId = await createInventoryUnit(db, adminLogin.token, product.id, 'WORKFLOW-UNIT-1');

  const reserveResponse = await call(db, '/api/reservations', 'POST', {
    inventoryUnitId,
    customerName: 'Asha',
    customerPhone: '9876543210',
    durationMinutes: 120,
  }, login.token, authConfig);
  assert.equal(reserveResponse.status, 201);
  const reservation = await reserveResponse.json() as { id: string; status: string };
  assert.equal(reservation.status, 'active');

  const missingReservation = await call(db, '/api/sales', 'POST', {
    inventoryUnitId,
    customerName: 'Asha',
    customerPhone: '9876543210',
    salePriceInr: 95000,
  }, login.token, authConfig);
  assert.equal(missingReservation.status, 400);

  const saleResponse = await call(db, '/api/sales', 'POST', {
    inventoryUnitId,
    customerName: 'Asha',
    customerPhone: '9876543210',
    salePriceInr: 95000,
    discountInr: 5000,
    reservationId: reservation.id,
  }, login.token, authConfig);
  assert.equal(saleResponse.status, 201);
  const sale = await saleResponse.json() as { inventoryUnitId: string; salePriceInr: number };
  assert.equal(sale.inventoryUnitId, inventoryUnitId);
  assert.equal(sale.salePriceInr, 95000);

  const duplicateSale = await call(db, '/api/sales', 'POST', {
    inventoryUnitId,
    salePriceInr: 95000,
  }, login.token, authConfig);
  assert.equal(duplicateSale.status, 409);

  const restoreResponse = await call(db, `/api/inventory/${inventoryUnitId}/status`, 'PATCH', {
    status: 'available',
  }, adminLogin.token, authConfig);
  assert.equal(restoreResponse.status, 200);
  const inventory = await call(db, `/api/inventory?productId=${product.id}`, 'GET', undefined, adminLogin.token, authConfig);
  const restoredUnits = await inventory.json() as Array<{ status: string; salePriceInr: number }>;
  assert.equal(restoredUnits[0].status, 'available');
  assert.equal(restoredUnits[0].salePriceInr, 50000);
  const activeSales = await call(db, '/api/sales', 'GET', undefined, login.token, authConfig);
  assert.deepEqual(await activeSales.json(), []);
  const reservations = await call(db, '/api/reservations', 'GET', undefined, login.token, authConfig);
  assert.equal((await reservations.json() as Array<{ status: string }>)[0].status, 'cancelled');
  const retainedSale = await db.prepare('SELECT voided_at FROM sales WHERE inventory_unit_id = ?')
    .bind(inventoryUnitId).first<{ voided_at: string }>();
  assert.ok(retainedSale?.voided_at);
});

test('D1 reservation batches allow only one concurrent reservation per inventory unit', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_SALES_EMAIL,
    password: authConfig.MBPC_SALES_PASSWORD,
  }, undefined, authConfig);
  const login = await loginResponse.json() as { token: string };
  const productResponse = await call(db, '/api/products', 'POST', {
    brand: 'Example',
    model: 'Reservation concurrency unit',
    priceInr: 40000,
  }, login.token, authConfig);
  const product = await productResponse.json() as { id: string; units: Array<{ id: string }> };
  assert.deepEqual(product.units, []);
  const adminLoginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const adminLogin = await adminLoginResponse.json() as { token: string };
  const inventoryUnitId = await createInventoryUnit(db, adminLogin.token, product.id, 'RESERVATION-RACE-1');

  const responses = await Promise.all([
    call(db, '/api/reservations', 'POST', {
      inventoryUnitId,
      customerName: 'First customer',
      customerPhone: '9876543210',
    }, login.token, authConfig),
    call(db, '/api/reservations', 'POST', {
      inventoryUnitId,
      customerName: 'Second customer',
      customerPhone: '9876501234',
    }, login.token, authConfig),
  ]);
  assert.deepEqual(responses.map(response => response.status).sort(), [201, 409]);
  const reservations = await call(db, '/api/reservations', 'GET', undefined, login.token, authConfig);
  assert.equal((await reservations.json() as unknown[]).length, 1);

  const bypassReservation = await call(db, `/api/inventory/${inventoryUnitId}/status`, 'PATCH', {
    status: 'available',
  }, adminLogin.token, authConfig);
  assert.equal(bypassReservation.status, 400);
  const stillActiveResponse = await call(db, '/api/reservations', 'GET', undefined, login.token, authConfig);
  assert.equal((await stillActiveResponse.json() as Array<{ status: string }>)[0].status, 'active');
});

test('a concurrent sale and reservation cannot both claim the same available unit', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const login = await loginResponse.json() as { token: string };
  const productResponse = await call(db, '/api/products', 'POST', {
    brand: 'Example',
    model: 'Concurrent sale reservation',
    priceInr: 40000,
    publicationStatus: 'published',
    detailsVerified: true,
  }, login.token, authConfig);
  const product = await productResponse.json() as { id: string };
  const unitId = await createInventoryUnit(db, login.token, product.id, 'SALE-RESERVE-RACE-1');

  const [reservation, sale] = await Promise.all([
    call(db, '/api/reservations', 'POST', {
      inventoryUnitId: unitId,
      customerName: 'Reservation customer',
      customerPhone: '9876543210',
    }, login.token, authConfig),
    call(db, '/api/sales', 'POST', {
      inventoryUnitId: unitId,
      customerName: 'Sale customer',
      customerPhone: '9876543211',
      salePriceInr: 40000,
    }, login.token, authConfig),
  ]);
  assert.equal([reservation.status, sale.status].filter(status => status === 201).length, 1, `reservation=${reservation.status}, sale=${sale.status}`);
  const rejectedStatus = [reservation.status, sale.status].find(status => status !== 201);
  assert.ok(rejectedStatus === 400 || rejectedStatus === 409, `reservation=${reservation.status}, sale=${sale.status}`);
});

test('uninspected and failed-inspection units are excluded from sale, reservation, and available listings', async () => {
  const db = new MemoryD1();
  const adminLoginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const adminLogin = await adminLoginResponse.json() as { token: string };
  const productResponse = await call(db, '/api/products', 'POST', {
    brand: 'Example',
    model: 'Inspection-gated unit',
    priceInr: 20000,
    publicationStatus: 'published',
    detailsVerified: true,
  }, adminLogin.token, authConfig);
  const product = await productResponse.json() as { id: string };
  const inventoryUnitId = await createInventoryUnit(db, adminLogin.token, product.id, 'INSPECTION-GATE-1', false);

  const availableBeforeInspection = await call(db, '/api/products?availableOnly=true');
  const beforeInspection = await availableBeforeInspection.json() as { products: Array<{ id: string }> };
  assert.ok(!beforeInspection.products.some(item => item.id === product.id));

  const reservationBeforeInspection = await call(db, '/api/reservations', 'POST', {
    inventoryUnitId,
    customerName: 'Test customer',
    customerPhone: '9876543210',
  }, adminLogin.token, authConfig);
  assert.equal(reservationBeforeInspection.status, 409);
  const saleBeforeInspection = await call(db, '/api/sales', 'POST', {
    inventoryUnitId,
    customerName: 'Test customer',
    customerPhone: '9876543210',
    salePriceInr: 20000,
  }, adminLogin.token, authConfig);
  assert.equal(saleBeforeInspection.status, 409);

  const failedInspection = await call(db, '/api/inspections', 'POST', {
    inventoryUnitId,
    displayOk: false,
    touchOk: true,
    batteryOk: true,
    camerasOk: true,
    speakersOk: true,
    microphoneOk: true,
    chargingOk: true,
    biometricOk: true,
    sensorsOk: true,
    buttonsOk: true,
    networkOk: true,
    wifiOk: true,
    bluetoothOk: true,
  }, adminLogin.token, authConfig);
  assert.equal(failedInspection.status, 201);
  assert.equal((await failedInspection.json() as { overallPass: boolean }).overallPass, false);

  const reservationAfterFailure = await call(db, '/api/reservations', 'POST', {
    inventoryUnitId,
    customerName: 'Test customer',
    customerPhone: '9876543210',
  }, adminLogin.token, authConfig);
  assert.equal(reservationAfterFailure.status, 409);
  const saleAfterFailure = await call(db, '/api/sales', 'POST', {
    inventoryUnitId,
    customerName: 'Test customer',
    customerPhone: '9876543210',
    salePriceInr: 20000,
  }, adminLogin.token, authConfig);
  assert.equal(saleAfterFailure.status, 409);
});

test('reservation expiry is audited and sale reversals retain the original sale record', async () => {
  const db = new MemoryD1();
  const adminLoginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const adminLogin = await adminLoginResponse.json() as { token: string };
  const productResponse = await call(db, '/api/products', 'POST', {
    brand: 'Example',
    model: 'Audited inventory',
    priceInr: 30000,
    publicationStatus: 'published',
    detailsVerified: true,
  }, adminLogin.token, authConfig);
  const product = await productResponse.json() as { id: string };
  const expiringUnitId = await createInventoryUnit(db, adminLogin.token, product.id, 'AUDIT-EXPIRY-1');
  const reservationResponse = await call(db, '/api/reservations', 'POST', {
    inventoryUnitId: expiringUnitId,
    customerName: 'Test customer',
    customerPhone: '9876543210',
  }, adminLogin.token, authConfig);
  const reservation = await reservationResponse.json() as { id: string };
  db.execute("UPDATE reservations SET expires_at = '2000-01-01T00:00:00.000Z' WHERE id = ?", reservation.id);

  await worker.scheduled({ scheduledTime: Date.now() }, {
    DB: db,
    ASSETS: { fetch: async () => new Response(null, { status: 404 }) },
  });
  assert.equal(db.queryAll<{ status: string }>(
    'SELECT status FROM inventory_units WHERE id = ?',
    expiringUnitId,
  )[0].status, 'available');
  assert.equal(db.queryAll<{ actor_id: string }>(
    "SELECT actor_id FROM audit_logs WHERE entity = 'reservation' AND entity_id = ? AND action = 'RESERVATION_EXPIRED'",
    reservation.id,
  )[0].actor_id, 'system:reservation-expiry');

  const expiryResponse = await call(db, '/api/reservations/expire', 'POST', {}, adminLogin.token, authConfig);
  assert.equal(expiryResponse.status, 200);
  assert.deepEqual(db.queryAll<{ action: string; entity_id: string }>(
    "SELECT action, entity_id FROM audit_logs WHERE entity = 'reservation' AND entity_id = ? ORDER BY action",
    reservation.id,
  ).map(row => ({ ...row })), [{ action: 'RESERVATION_CREATED', entity_id: reservation.id }, {
    action: 'RESERVATION_EXPIRED',
    entity_id: reservation.id,
  }]);

  const saleUnitId = await createInventoryUnit(db, adminLogin.token, product.id, 'AUDIT-SALE-1');
  const invalidDirectSale = await call(db, `/api/inventory/${saleUnitId}/status`, 'PATCH', {
    status: 'sold',
  }, adminLogin.token, authConfig);
  assert.equal(invalidDirectSale.status, 400);
  const saleResponse = await call(db, '/api/sales', 'POST', {
    inventoryUnitId: saleUnitId,
    customerName: 'Test buyer',
    customerPhone: '9876543211',
    salePriceInr: 30000,
  }, adminLogin.token, authConfig);
  assert.equal(saleResponse.status, 201);
  const restoreResponse = await call(db, `/api/inventory/${saleUnitId}/status`, 'PATCH', {
    status: 'available',
  }, adminLogin.token, authConfig);
  assert.equal(restoreResponse.status, 200);
  assert.deepEqual(db.queryAll<{ count: number; voided: number }>(
    'SELECT COUNT(*) AS count, COUNT(voided_at) AS voided FROM sales WHERE inventory_unit_id = ?',
    saleUnitId,
  ).map(row => ({ ...row })), [{ count: 1, voided: 1 }]);
  const salesResponse = await call(db, '/api/sales', 'GET', undefined, adminLogin.token, authConfig);
  assert.deepEqual(await salesResponse.json(), []);
});

test('D1 inspections persist staff details and expose only a safe public summary', async () => {
  const db = new MemoryD1();
  const adminLoginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const adminLogin = await adminLoginResponse.json() as { token: string };
  const productResponse = await call(db, '/api/products', 'POST', {
    brand: 'Example',
    model: 'Inspection test unit',
    priceInr: 10000,
  }, adminLogin.token, authConfig);
  const product = await productResponse.json() as { id: string; units: Array<{ id: string }> };
  assert.deepEqual(product.units, []);
  const inventoryUnitId = await createInventoryUnit(db, adminLogin.token, product.id, 'INSPECTION-TEST-1', false);

  const inspectionResponse = await call(db, '/api/inspections', 'POST', {
    inventoryUnitId,
    displayOk: true,
    touchOk: true,
    batteryOk: true,
    camerasOk: true,
    speakersOk: true,
    microphoneOk: true,
    chargingOk: true,
    biometricOk: true,
    sensorsOk: true,
    buttonsOk: true,
    networkOk: true,
    wifiOk: true,
    bluetoothOk: true,
    physicalCondition: 'No visible damage',
    technicianNotes: 'Internal staff note',
  }, adminLogin.token, authConfig);
  assert.equal(inspectionResponse.status, 201);
  const inspection = await inspectionResponse.json() as { id: string; overallPass: boolean };
  assert.equal(inspection.overallPass, true);

  const staffInspectionsResponse = await call(db, `/api/inspections?unitId=${inventoryUnitId}`, 'GET', undefined, adminLogin.token, authConfig);
  const staffInspections = await staffInspectionsResponse.json() as Array<{ technicianNotes: string; overallPass: boolean }>;
  assert.equal(staffInspections[0].technicianNotes, 'Internal staff note');
  assert.equal(staffInspections[0].overallPass, true);

  const publicResponse = await call(db, `/api/inspections/${inventoryUnitId}/public`);
  const publicSummary = await publicResponse.json() as Record<string, unknown>;
  assert.equal(publicSummary.overallPass, true);
  assert.equal('technicianNotes' in publicSummary, false);
  assert.equal('inspectorName' in publicSummary, false);
});

test('Pages API reports when its independent D1 binding is missing', async () => {
  const response = await onRequest({
    request: makeRequest('/api/health'),
    env: {},
  });
  assert.match(response.headers.get('content-type') || '', /^application\/json/);
  assert.equal(response.status, 503);
  const body = await response.json() as { error: string };
  assert.match(body.error, /D1 database is not configured/);
});

test('Pages API returns HTTP 503 for catalogue requests when DB binding is missing', async () => {
  const response = await onRequest({
    request: makeRequest('/api/products?page=1&limit=1'),
    env: {},
  });
  assert.match(response.headers.get('content-type') || '', /^application\/json/);
  assert.equal(response.status, 503);
  const body = await response.json() as { error: string };
  assert.match(body.error, /Cloudflare D1 database is not configured/);
});

test('Pages API returns valid JSON and pagination metadata across pages', async () => {
  const db = new MemoryD1();
  const loginResponse = await call(db, '/api/auth/login', 'POST', {
    email: authConfig.MBPC_ADMIN_EMAIL,
    password: authConfig.MBPC_ADMIN_PASSWORD,
  }, undefined, authConfig);
  const login = await loginResponse.json() as { token: string };

  for (const index of [1, 2, 3]) {
    await call(db, '/api/products', 'POST', {
      category: 'Desktops',
      brand: `Brand-${index}`,
      model: `PC-Model-${index}`,
      storage: '1TB NVMe',
      colour: 'Black',
      priceInr: 30000 + index * 5000,
      conditionGrade: 'A',
      conditionDescription: `Unit ${index}`,
      featured: index === 1,
      publicationStatus: 'published',
      detailsVerified: true,
      priceVerified: true,
      images: [],
      units: [],
    }, login.token, authConfig);
  }

  const unfeaturedResponse = await call(db, '/api/products?featured=false');
  const unfeatured = await unfeaturedResponse.json() as { total: number };
  assert.equal(unfeatured.total, 2);
  const invalidFeatured = await call(db, '/api/products?featured=maybe');
  assert.equal(invalidFeatured.status, 400);

  const page1Response = await call(db, '/api/products?page=1&limit=2');
  assert.equal(page1Response.status, 200);
  assert.match(page1Response.headers.get('content-type') || '', /^application\/json/);
  const page1 = await page1Response.json() as {
    products: Array<{ brand: string; units: Array<Record<string, unknown>> }>;
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  assert.equal(page1.total, 3);
  assert.equal(page1.page, 1);
  assert.equal(page1.limit, 2);
  assert.equal(page1.pages, 2);
  assert.equal(page1.products.length, 2);

  // Verify public serialization does not expose staff-only unit details
  for (const prod of page1.products) {
    for (const unit of prod.units) {
      assert.equal('id' in unit, false, 'unit id must not be exposed');
      assert.equal('stockTag' in unit, false, 'stockTag must not be exposed');
      assert.equal('productId' in unit, false, 'productId must not be exposed');
      assert.equal('createdAt' in unit, false, 'createdAt must not be exposed');
      assert.equal('updatedAt' in unit, false, 'updatedAt must not be exposed');
    }
  }

  const page2Response = await call(db, '/api/products?page=2&limit=2');
  assert.equal(page2Response.status, 200);
  const page2 = await page2Response.json() as {
    products: Array<{ brand: string }>;
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  assert.equal(page2.total, 3);
  assert.equal(page2.page, 2);
  assert.equal(page2.limit, 2);
  assert.equal(page2.pages, 2);
  assert.equal(page2.products.length, 1);
});

test('Pages API health verifies connectivity through a configured D1 binding', async () => {
  const response = await call(new MemoryD1(), '/api/health');

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: 'ok',
    mode: 'd1',
    database: 'connected',
    imageStorage: 'disabled',
  });
});

test('Pages API reports missing normalized D1 tables without exposing database errors', async () => {
  const privateError = 'D1_ERROR: no such table: my_budget_pc_state; secret=must-not-leak';
  const db = new MemoryD1((query) => query.includes('FROM products')
    ? new Error(privateError)
    : undefined);

  const response = await call(db, '/api/products');
  const body = await response.json() as { error: string };

  assert.equal(response.status, 503);
  assert.match(body.error, /normalized schema is not initialized/);
  assert.equal(JSON.stringify(body).includes('must-not-leak'), false);
  assert.equal(JSON.stringify(body).includes(privateError), false);
});

test('Pages API reports D1 SQL failures without exposing database errors', async () => {
  const privateError = 'D1_ERROR: SELECT failed; secret=must-not-leak';
  const db = new MemoryD1((query) => query.includes('FROM products')
    ? new Error(privateError)
    : undefined);

  const response = await call(db, '/api/products');
  const body = await response.json() as { error: string };

  assert.equal(response.status, 503);
  assert.match(body.error, /D1 is unavailable/);
  assert.equal(JSON.stringify(body).includes('must-not-leak'), false);
  assert.equal(JSON.stringify(body).includes(privateError), false);
});
