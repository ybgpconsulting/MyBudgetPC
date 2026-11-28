import type { ApiInventoryUnit, ApiProduct, ApiReservation, ApiSale } from '../../src/types';
import {
  cancelReservationSchema,
  createCustomerSchema,
  createInspectionSchema,
  createInventoryUnitSchema,
  createProductSchema,
  createReservationSchema,
  createSaleSchema,
  updateCustomerSchema,
  updateInventoryStatusSchema,
  updateProductSchema,
} from '../../server/schemas';
import { canTransitionInventoryStatus } from '../../server/domain/inventory';

interface D1Result<T = unknown> {
  results?: T[];
  success: boolean;
  meta: { changes?: number };
}

interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<D1Result<T>>;
  run<T = unknown>(): Promise<D1Result<T>>;
}

interface StoreDatabase {
  prepare(query: string): D1Statement;
  batch<T = unknown>(statements: D1Statement[]): Promise<D1Result<T>[]>;
}

interface StoreBucket {
  get(key: string): Promise<{ body: ReadableStream; httpMetadata?: { contentType?: string } } | null>;
  delete(key: string): Promise<void>;
}

interface HostedImage {
  id: string;
  variants: string[];
}

interface ImagesStore {
  hosted: {
    upload(
      image: ArrayBuffer,
      options: { filename: string; metadata: Record<string, unknown>; requireSignedURLs: boolean },
    ): Promise<HostedImage>;
    image(imageId: string): { delete(): Promise<boolean> };
  };
}

interface LoginRateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

interface Env {
  DB?: StoreDatabase;
  R2?: StoreBucket;
  IMAGES?: ImagesStore;
  LOGIN_RATE_LIMITER?: LoginRateLimitBinding;
  MBPC_AUTH_SECRET?: string;
  MBPC_ADMIN_EMAIL?: string;
  MBPC_ADMIN_PASSWORD?: string;
  MBPC_SALES_EMAIL?: string;
  MBPC_SALES_PASSWORD?: string;
}

interface AuthUser {
  id: string;
  email: string;
  role: 'admin' | 'sales';
  name: string;
  credentialVersion: string;
  exp: number;
}

interface ProductRow extends Record<string, unknown> {
  id: string;
  category: string;
  brand: string;
  model: string;
  storage: string;
  colour: string;
  color_hex: string | null;
  condition_grade: string;
  condition_description: string;
  publication_status: 'draft' | 'published';
  details_verified: number;
  price_verified: number;
  battery_health: number | null;
  price_inr: number;
  original_msp: number | null;
  bill_available: number;
  bill_amount: number | null;
  price_drop: number;
  featured: number;
  stock_tag: string | null;
  screen_size: string | null;
  ram: string | null;
  processor: string | null;
  in_box_json: string;
  key_features_json: string;
  date_added: string;
  created_at: string;
  updated_at: string;
  images_json: string;
  units_json: string;
}

const uuid = () => crypto.randomUUID();
const isoNow = () => new Date().toISOString();
const json = (data: unknown, status = 200, headers?: HeadersInit) => Response.json(data, { status, headers });
const encoder = new TextEncoder();

function getRasterImageFormat(bytes: Uint8Array): { extension: string; contentType: string } | null {
  if (bytes.length >= 8
    && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
    && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a) {
    return { extension: 'png', contentType: 'image/png' };
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { extension: 'jpg', contentType: 'image/jpeg' };
  }
  if (bytes.length >= 12
    && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
    && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) {
    return { extension: 'webp', contentType: 'image/webp' };
  }
  return null;
}

function getErrorCode(error: unknown): string | number {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = error.code;
    if (typeof code === 'string' || typeof code === 'number') return code;
  }
  return error instanceof Error ? error.name : 'UnknownError';
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function base64UrlDecode(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(value.length / 4) * 4, '=');
  return Uint8Array.from(atob(padded), character => character.charCodeAt(0));
}

async function getSigningKey(secret: string, usages: KeyUsage[]): Promise<CryptoKey> {
  return crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, usages);
}

async function getCredentialVersion(
  user: Pick<AuthUser, 'email' | 'role'>,
  password: string,
  secret: string,
): Promise<string> {
  const value = `${user.role}\n${user.email}\n${password}`;
  const signature = await crypto.subtle.sign('HMAC', await getSigningKey(secret, ['sign']), encoder.encode(value));
  return base64UrlEncode(new Uint8Array(signature));
}

async function issueToken(
  user: Omit<AuthUser, 'exp' | 'credentialVersion'>,
  password: string,
  secret: string,
): Promise<string> {
  const credentialVersion = await getCredentialVersion(user, password, secret);
  const payload = base64UrlEncode(encoder.encode(JSON.stringify({
    ...user,
    credentialVersion,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  })));
  const signature = await crypto.subtle.sign('HMAC', await getSigningKey(secret, ['sign']), encoder.encode(payload));
  return `${payload}.${base64UrlEncode(new Uint8Array(signature))}`;
}

async function authUser(request: Request, env: Env): Promise<AuthUser | null> {
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  const secret = env.MBPC_AUTH_SECRET || '';
  if (!token || secret.length < 32) return null;
  const [payload, signature, extra] = token.split('.');
  if (!payload || !signature || extra) return null;
  try {
    const valid = await crypto.subtle.verify(
      'HMAC',
      await getSigningKey(secret, ['verify']),
      base64UrlDecode(signature),
      encoder.encode(payload),
    );
    if (!valid) return null;
    const user = JSON.parse(new TextDecoder().decode(base64UrlDecode(payload))) as AuthUser;
    if (!user.id || !user.email || !user.credentialVersion
      || !['admin', 'sales'].includes(user.role) || user.exp <= Date.now()) return null;
    const credentials = user.role === 'admin'
      ? {
        id: 'mbpc-admin',
        email: env.MBPC_ADMIN_EMAIL?.trim().toLowerCase(),
        password: env.MBPC_ADMIN_PASSWORD,
      }
      : {
        id: 'mbpc-sales',
        email: env.MBPC_SALES_EMAIL?.trim().toLowerCase(),
        password: env.MBPC_SALES_PASSWORD,
      };
    if (!credentials.email || !credentials.password || credentials.password.length < 12
      || user.id !== credentials.id || user.email !== credentials.email) return null;
    const credentialVersion = await getCredentialVersion(user, credentials.password, secret);
    if (!safePasswordEqual(user.credentialVersion, credentialVersion)) return null;
    return user;
  } catch {
    return null;
  }
}

function safePasswordEqual(provided: string, expected: string): boolean {
  const left = encoder.encode(provided);
  const right = encoder.encode(expected);
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
  return difference === 0;
}

function statement(db: StoreDatabase, sql: string, values: unknown[] = []): D1Statement {
  return db.prepare(sql).bind(...values);
}

async function first<T>(db: StoreDatabase, sql: string, values: unknown[] = []): Promise<T | null> {
  return statement(db, sql, values).first<T>();
}

async function all<T>(db: StoreDatabase, sql: string, values: unknown[] = []): Promise<T[]> {
  const result = await statement(db, sql, values).all<T>();
  return result.results || [];
}

function auditStatement(
  user: AuthUser,
  action: string,
  entity: string,
  entityId: string,
  details: Record<string, unknown>,
  now: string,
) {
  return {
    sql: 'INSERT INTO audit_logs (id, actor_id, actor_name, action, entity, entity_id, details_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    values: [uuid(), user.id, user.name, action, entity, entityId, JSON.stringify(details), now],
  };
}

function bound(db: StoreDatabase, item: { sql: string; values: unknown[] }) {
  return statement(db, item.sql, item.values);
}

async function expireOverdueReservation(
  db: StoreDatabase,
  user: AuthUser,
  inventoryUnitId: string,
  now: string,
) {
  const reservation = await first<{ id: string }>(db, `
    SELECT id FROM reservations
    WHERE inventory_unit_id = ? AND status IN ('pending', 'active') AND expires_at <= ?
    ORDER BY expires_at LIMIT 1
  `, [inventoryUnitId, now]);
  if (!reservation) return false;
  const results = await db.batch([
    statement(db, `UPDATE reservations SET status = 'expired', updated_at = ?
      WHERE id = ? AND status IN ('pending', 'active') AND expires_at <= ?`,
    [now, reservation.id, now]),
    statement(db, `UPDATE inventory_units SET status = 'available', operation_id = ?, updated_at = ?
      WHERE id = ? AND status = 'reserved' AND deleted_at IS NULL
      AND NOT EXISTS (SELECT 1 FROM reservations WHERE inventory_unit_id = ? AND status IN ('pending', 'active'))`,
    [uuid(), now, inventoryUnitId, inventoryUnitId]),
    statement(db, `INSERT INTO audit_logs (
      id, actor_id, actor_name, action, entity, entity_id, details_json, created_at
    ) SELECT ?, ?, ?, 'RESERVATION_EXPIRED', 'reservation', ?, ?, ?
    WHERE EXISTS (SELECT 1 FROM reservations WHERE id = ? AND status = 'expired')
      AND NOT EXISTS (SELECT 1 FROM audit_logs WHERE entity = 'reservation'
        AND entity_id = ? AND action = 'RESERVATION_EXPIRED')`, [
      uuid(), user.id, user.name, reservation.id,
      JSON.stringify({ inventoryUnitId }), now, reservation.id, reservation.id,
    ]),
  ]);
  return Boolean(results[0]?.meta.changes);
}

export async function expireReservations(
  db: StoreDatabase,
  user: Pick<AuthUser, 'id' | 'name'>,
  now: string,
) {
  const results = await db.batch([
    statement(db, `UPDATE reservations SET status = 'expired', updated_at = ?
      WHERE status IN ('pending', 'active') AND expires_at <= ?`, [now, now]),
    statement(db, `UPDATE inventory_units SET status = 'available', operation_id = ?, updated_at = ?
      WHERE status = 'reserved' AND deleted_at IS NULL
      AND NOT EXISTS (SELECT 1 FROM reservations WHERE inventory_unit_id = inventory_units.id AND status IN ('pending', 'active'))
      AND EXISTS (SELECT 1 FROM reservations WHERE inventory_unit_id = inventory_units.id AND status = 'expired')`,
    [uuid(), now]),
    statement(db, `INSERT INTO audit_logs (
      id, actor_id, actor_name, action, entity, entity_id, details_json, created_at
    )
    SELECT lower(hex(randomblob(16))), ?, ?, 'RESERVATION_EXPIRED', 'reservation',
      reservation.id, json_object('inventoryUnitId', reservation.inventory_unit_id), ?
    FROM reservations reservation
    WHERE reservation.status = 'expired' AND reservation.expires_at <= ?
      AND NOT EXISTS (
        SELECT 1 FROM audit_logs
        WHERE entity = 'reservation' AND entity_id = reservation.id
          AND action = 'RESERVATION_EXPIRED'
      )`, [user.id, user.name, now, now]),
  ]);
  return Number(results[0]?.meta.changes || 0);
}

function productSelect(where: string) {
  return `
    SELECT p.*,
      COALESCE((
        SELECT json_group_array(json_object(
          'url', image.url, 'altText', image.alt_text, 'sortOrder', image.sort_order,
          'isPrimary', image.is_primary
        ))
        FROM product_images image WHERE image.product_id = p.id
      ), '[]') AS images_json,
      COALESCE((
        SELECT json_group_array(json_object(
          'id', unit.id, 'productId', unit.product_id, 'stockTag', unit.stock_tag,
          'imei', unit.imei, 'status', unit.status, 'salePriceInr', unit.sale_price_inr,
          'inspectionPassed', COALESCE(json_extract(unit.inspection_json, '$.overallPass'), 0),
          'createdAt', unit.created_at, 'updatedAt', unit.updated_at
        ))
        FROM inventory_units unit
        WHERE unit.product_id = p.id AND unit.deleted_at IS NULL
      ), '[]') AS units_json
    FROM products p
    ${where}
  `;
}

function parseJson<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    throw new Error('D1 contains invalid normalized JSON data.');
  }
}

function mapProduct(row: ProductRow): ApiProduct {
  const images = parseJson<ApiProduct['images']>(row.images_json, []).map(image => ({
    ...image,
    sortOrder: Number(image.sortOrder),
    isPrimary: Boolean(image.isPrimary),
  }));
  const units = parseJson<ApiInventoryUnit[]>(row.units_json, []).map(unit => {
    const inspectionPassed = Boolean(unit.inspectionPassed);
    return {
      ...unit,
      inspectionPassed,
    };
  });
  images.sort((left, right) => left.sortOrder - right.sortOrder);
  units.sort((left, right) => (left.createdAt || '').localeCompare(right.createdAt || '')
    || (left.id || '').localeCompare(right.id || ''));
  return {
    id: row.id,
    category: row.category,
    brand: row.brand,
    model: row.model,
    storage: row.storage,
    colour: row.colour,
    colorHex: row.color_hex,
    conditionGrade: row.condition_grade,
    conditionDescription: row.condition_description,
    publicationStatus: row.publication_status,
    detailsVerified: row.details_verified === 1,
    priceVerified: row.price_verified === 1,
    batteryHealth: row.battery_health,
    priceInr: row.price_inr,
    originalMsp: row.original_msp,
    billAvailable: row.bill_available === 1,
    billAmount: row.bill_amount,
    priceDrop: row.price_drop === 1,
    featured: row.featured === 1,
    stockTag: row.stock_tag || '',
    screenSize: row.screen_size,
    ram: row.ram,
    processor: row.processor,
    inBox: parseJson<ApiProduct['inBox']>(row.in_box_json, {}),
    keyFeatures: parseJson<string[]>(row.key_features_json, []),
    images,
    units,
    dateAdded: row.date_added,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function serializePublicProduct(product: ApiProduct) {
  return {
    id: product.id,
    category: product.category,
    brand: product.brand,
    model: product.model,
    storage: product.storage,
    colour: product.colour,
    colorHex: product.colorHex,
    priceInr: product.priceVerified ? product.priceInr : 0,
    originalMsp: product.originalMsp,
    billAvailable: product.billAvailable,
    billAmount: product.billAmount,
    conditionGrade: product.conditionGrade,
    conditionDescription: product.conditionDescription,
    publicationStatus: product.publicationStatus,
    detailsVerified: product.detailsVerified,
    batteryHealth: product.batteryHealth,
    screenSize: product.screenSize,
    ram: product.ram,
    processor: product.processor,
    stockTag: product.stockTag,
    priceDrop: product.priceDrop,
    featured: product.featured,
    inBox: product.inBox,
    keyFeatures: product.keyFeatures,
    images: product.images.map(({ url, altText, sortOrder, isPrimary }) => ({ url, altText, sortOrder, isPrimary })),
    units: product.units.map(({ status, salePriceInr, inspectionPassed }) => ({
      status: status === 'available' && !inspectionPassed ? 'unavailable' : status,
      salePriceInr: product.priceVerified ? salePriceInr : null,
    })),
    dateAdded: product.dateAdded,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

async function getProduct(db: StoreDatabase, id: string, includeDrafts = true): Promise<ApiProduct | null> {
  const publicationFilter = includeDrafts ? '' : " AND p.publication_status = 'published' AND p.details_verified = 1";
  const row = await first<ProductRow>(
    db,
    productSelect(`WHERE p.id = ? AND p.deleted_at IS NULL${publicationFilter}`),
    [id],
  );
  return row ? mapProduct(row) : null;
}

function booleanParam(params: URLSearchParams, name: string): boolean | undefined | null {
  const value = params.get(name);
  if (value === null) return undefined;
  if (value === 'true') return true;
  if (value === 'false') return false;
  return null;
}

function validationError(error: { flatten(): { fieldErrors: Record<string, string[] | undefined> } }) {
  return json({ error: 'Validation failed', details: error.flatten().fieldErrors }, 400);
}

async function readJsonBody(request: Request): Promise<{ ok: true; value: unknown } | { ok: false }> {
  try {
    return { ok: true, value: await request.json() };
  } catch {
    return { ok: false };
  }
}

function mapCustomer(row: Record<string, unknown>) {
  return {
    id: String(row.id),
    name: String(row.name),
    phone: String(row.phone || ''),
    email: row.email == null ? null : String(row.email),
    notes: row.notes == null ? '' : String(row.notes),
    createdAt: String(row.created_at),
  };
}

function mapReservation(row: Record<string, unknown>): ApiReservation {
  return {
    id: String(row.id),
    inventoryUnitId: String(row.inventory_unit_id),
    customerId: String(row.customer_id),
    customerName: String(row.customer_name),
    customerPhone: String(row.customer_phone || ''),
    stockTag: String(row.stock_tag),
    brand: String(row.brand),
    model: String(row.model),
    storage: String(row.storage),
    status: row.status as ApiReservation['status'],
    expiresAt: String(row.expires_at),
    notes: row.notes == null ? null : String(row.notes),
    createdAt: String(row.created_at),
  };
}

function mapSale(row: Record<string, unknown>): ApiSale {
  return {
    id: String(row.id),
    inventoryUnitId: String(row.inventory_unit_id),
    customerName: String(row.customer_name),
    customerPhone: String(row.customer_phone || ''),
    sellerName: String(row.seller_name),
    brand: String(row.brand),
    model: String(row.model),
    storage: String(row.storage),
    colour: String(row.colour || ''),
    stockTag: String(row.stock_tag),
    salePriceInr: Number(row.sale_price_inr),
    discountInr: Number(row.discount_inr),
    notes: row.notes == null ? null : String(row.notes),
    soldAt: String(row.sold_at),
  };
}

function mapInspection(row: Record<string, unknown>) {
  const bool = (key: string) => row[key] === 1;
  return {
    id: String(row.id),
    inventoryUnitId: String(row.inventory_unit_id),
    stockTag: String(row.stock_tag),
    brand: String(row.brand),
    model: String(row.model),
    inspectorName: String(row.inspector_name),
    displayOk: bool('display_ok'),
    touchOk: bool('touch_ok'),
    batteryOk: bool('battery_ok'),
    camerasOk: bool('cameras_ok'),
    speakersOk: bool('speakers_ok'),
    microphoneOk: bool('microphone_ok'),
    chargingOk: bool('charging_ok'),
    biometricOk: bool('biometric_ok'),
    trueToneOk: row.true_tone_ok == null ? null : bool('true_tone_ok'),
    sensorsOk: bool('sensors_ok'),
    buttonsOk: bool('buttons_ok'),
    networkOk: bool('network_ok'),
    wifiOk: bool('wifi_ok'),
    bluetoothOk: bool('bluetooth_ok'),
    physicalCondition: String(row.physical_condition || ''),
    replacedParts: String(row.replaced_parts || ''),
    technicianNotes: String(row.technician_notes || ''),
    overallPass: bool('overall_pass'),
    createdAt: String(row.created_at),
  };
}

async function resolveCustomer(
  db: StoreDatabase,
  data: { customerId?: string; customerName?: string; customerPhone?: string; customerEmail?: string | null },
): Promise<{ id: string; name: string; phone: string; email: string | null; create: boolean }> {
  if (data.customerId) {
    const customer = await first<{ id: string; name: string; phone: string; email: string | null }>(
      db,
      'SELECT id, name, phone, email FROM customers WHERE id = ?',
      [data.customerId],
    );
    if (!customer) throw new Response('Customer not found.', { status: 404 });
    return { ...customer, email: customer.email, create: false };
  }
  const phone = data.customerPhone || '';
  if (phone && !/^\d{10}$/.test(phone)) throw new Response('Customer phone number must contain 10 digits.', { status: 400 });
  if (phone) {
    const customer = await first<{ id: string; name: string; phone: string; email: string | null }>(
      db,
      'SELECT id, name, phone, email FROM customers WHERE phone = ? ORDER BY created_at LIMIT 1',
      [phone],
    );
    if (customer) return { ...customer, email: customer.email, create: false };
  }
  return {
    id: uuid(),
    name: data.customerName?.trim() || 'Walk-in',
    phone,
    email: data.customerEmail || null,
    create: true,
  };
}

function isAdmin(user: AuthUser | null): boolean {
  return user?.role === 'admin';
}

function requireStaff(user: AuthUser | null): Response | null {
  return user ? null : json({ error: 'Authentication required.' }, 401);
}

function requireAdmin(user: AuthUser | null): Response | null {
  if (!user) return json({ error: 'Authentication required.' }, 401);
  return isAdmin(user) ? null : json({ error: 'Admin access required.' }, 403);
}

async function enforceLoginRateLimit(request: Request, env: Env): Promise<Response | null> {
  const clientIp = request.headers.get('cf-connecting-ip');
  if (!env.LOGIN_RATE_LIMITER || !clientIp) {
    return json({ error: 'Staff login protection is not configured for this Worker.' }, 503);
  }

  try {
    const { success } = await env.LOGIN_RATE_LIMITER.limit({ key: clientIp });
    if (success) return null;
    return json({ error: 'Too many login attempts. Try again shortly.' }, 429, { 'retry-after': '60' });
  } catch (error) {
    console.error('Worker login rate limiter failed with code:', getErrorCode(error));
    return json({ error: 'Staff login protection is temporarily unavailable.' }, 503);
  }
}

async function routeApi(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;
  if (!env.DB) return json({ error: 'Cloudflare D1 database is not configured. Configure the DB binding for this Worker.' }, 503);
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api/, '').replace(/\/+$/, '') || '/';
  const method = request.method.toUpperCase();

  try {
    if (path === '/auth/login' && method === 'POST') {
      const rateLimitResponse = await enforceLoginRateLimit(request, env);
      if (rateLimitResponse) return rateLimitResponse;

      const bodyResult = await readJsonBody(request);
      if (!bodyResult.ok || !bodyResult.value || typeof bodyResult.value !== 'object') {
        return json({ error: 'Invalid request body.' }, 400);
      }
      const body = bodyResult.value as { email?: string; password?: string };
      const email = body.email?.trim().toLowerCase() || '';
      const adminEmail = env.MBPC_ADMIN_EMAIL?.trim().toLowerCase();
      const salesEmail = env.MBPC_SALES_EMAIL?.trim().toLowerCase();
      const adminPassword = env.MBPC_ADMIN_PASSWORD;
      const salesPassword = env.MBPC_SALES_PASSWORD;
      const secret = env.MBPC_AUTH_SECRET || '';
      if (secret.length < 32 || !adminEmail || !adminPassword || adminPassword.length < 12) {
        return json({ error: 'Staff authentication is not configured. Set secure My Budget PC auth secrets before enabling staff access.' }, 503);
      }
      const credentials = email === adminEmail
        ? { id: 'mbpc-admin', email: adminEmail, password: adminPassword, role: 'admin' as const, name: 'My Budget PC Admin' }
        : email === salesEmail && salesEmail && salesPassword && salesPassword.length >= 12
          ? { id: 'mbpc-sales', email: salesEmail, password: salesPassword, role: 'sales' as const, name: 'My Budget PC Sales' }
          : null;
      if (!credentials || !body.password || !safePasswordEqual(body.password, credentials.password)) {
        return json({ error: 'Invalid email or password.' }, 401);
      }
      return json({
        token: await issueToken({
          id: credentials.id,
          email: credentials.email,
          role: credentials.role,
          name: credentials.name,
        }, credentials.password, secret),
        user: { id: credentials.id, email: credentials.email, role: credentials.role, name: credentials.name },
      });
    }

    const user = await authUser(request, env);
    if (request.headers.has('authorization') && !user) return json({ error: 'Invalid or expired session.' }, 401);
    if (path === '/health' && method === 'GET') {
      await first(env.DB, 'SELECT COUNT(*) AS products FROM products');
      await first(env.DB, 'SELECT COUNT(*) AS units FROM inventory_units');
      return json({
        status: 'ok',
        mode: 'd1',
        database: 'connected',
        imageStorage: env.IMAGES ? 'Cloudflare Images binding configured' : env.R2 ? 'R2' : 'disabled',
      });
    }
    if (path === '/auth/me' && method === 'GET') {
      if (!user) return json({ error: 'Authentication required.' }, 401);
      const { exp: _exp, credentialVersion: _credentialVersion, ...publicUser } = user;
      return json(publicUser);
    }
    if (path.startsWith('/auth/') && method !== 'GET') {
      if (!user) return json({ error: 'Authentication required.' }, 401);
      return json({ error: 'User management is unavailable in this deployment.' }, 403);
    }

    if (path === '/products' && method === 'GET') {
      const params = url.searchParams;
      const page = Number(params.get('page') || 1);
      const limit = Number(params.get('limit') || 100);
      const featured = booleanParam(params, 'featured');
      const priceDrop = booleanParam(params, 'priceDrop');
      const availableOnly = booleanParam(params, 'availableOnly');
      const minPrice = params.has('minPrice') ? Number(params.get('minPrice')) : undefined;
      const maxPrice = params.has('maxPrice') ? Number(params.get('maxPrice')) : undefined;
      const minBattery = params.has('minBatteryHealth') ? Number(params.get('minBatteryHealth')) : undefined;
      if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 100
        || featured === null || priceDrop === null || availableOnly === null
        || (minPrice !== undefined && (!Number.isInteger(minPrice) || minPrice < 0))
        || (maxPrice !== undefined && (!Number.isInteger(maxPrice) || maxPrice < 0))
        || (minBattery !== undefined && (!Number.isInteger(minBattery) || minBattery < 0 || minBattery > 100))) {
        return json({ error: 'Invalid query parameters.' }, 400);
      }
      const conditions = user
        ? ['p.deleted_at IS NULL']
        : ["p.deleted_at IS NULL", "p.publication_status = 'published'", 'p.details_verified = 1'];
      const priceExpression = user ? 'p.price_inr' : 'CASE WHEN p.price_verified = 1 THEN p.price_inr ELSE 0 END';
      const values: unknown[] = [];
      const addCondition = (clause: string, value: unknown) => {
        conditions.push(clause);
        values.push(value);
      };
      for (const field of ['category', 'brand', 'storage'] as const) {
        const value = params.get(field);
        if (value !== null) addCondition(`p.${field} = ?`, value);
      }
      const condition = params.get('condition');
      if (condition !== null) addCondition('p.condition_grade = ?', condition);
      if (minPrice !== undefined) addCondition(`${priceExpression} >= ?`, minPrice);
      if (maxPrice !== undefined) addCondition(`${priceExpression} <= ?`, maxPrice);
      if (minBattery !== undefined) addCondition('p.battery_health >= ?', minBattery);
      if (featured !== undefined) addCondition('p.featured = ?', featured ? 1 : 0);
      if (priceDrop !== undefined) addCondition('p.price_drop = ?', priceDrop ? 1 : 0);
      const search = params.get('search')?.trim();
      if (search) {
        conditions.push('(lower(p.brand) LIKE lower(?) OR lower(p.model) LIKE lower(?) OR lower(COALESCE(p.stock_tag, \'\')) LIKE lower(?) OR lower(p.colour) LIKE lower(?))');
        const pattern = `%${search}%`;
        values.push(pattern, pattern, pattern, pattern);
      }
      if (availableOnly) {
        conditions.push(`EXISTS (
          SELECT 1 FROM inventory_units available
          WHERE available.product_id = p.id AND available.status = 'available' AND available.deleted_at IS NULL
          AND json_extract(available.inspection_json, '$.overallPass') = 1
        )`);
      }
      const where = `WHERE ${conditions.join(' AND ')}`;
      const countRow = await first<{ total: number }>(env.DB, `SELECT COUNT(*) AS total FROM products p ${where}`, values);
      const total = Number(countRow?.total || 0);
      const orderBy: Record<string, string> = {
        'price-asc': `${priceExpression} ASC, p.created_at DESC`,
        'price-desc': `${priceExpression} DESC, p.created_at DESC`,
        'battery-desc': 'p.battery_health DESC, p.created_at DESC',
        newest: 'p.created_at DESC',
        featured: 'p.featured DESC, p.created_at DESC',
      };
      const sort = params.get('sort') || 'featured';
      const rows = await all<ProductRow>(
        env.DB,
        `${productSelect(where)} ORDER BY ${orderBy[sort] || orderBy.featured} LIMIT ? OFFSET ?`,
        [...values, limit, (page - 1) * limit],
      );
      const products = rows.map(mapProduct);
      return json({
        products: user ? products : products.map(serializePublicProduct),
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      });
    }

    const productDetail = path.match(/^\/products\/([^/]+)$/);
    const productInventory = path.match(/^\/products\/([^/]+)\/inventory$/);
    if (productDetail && method === 'GET') {
      const product = await getProduct(env.DB, productDetail[1], Boolean(user));
      return product ? json(user ? product : serializePublicProduct(product)) : json({ error: 'Product not found.' }, 404);
    }
    if (productInventory && method === 'GET') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const product = await getProduct(env.DB, productInventory[1]);
      return product ? json(product.units) : json({ error: 'Product not found.' }, 404);
    }
    if (path === '/products' && method === 'POST') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = createProductSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const data = parsed.data;
      if ((data.publicationStatus === 'published' || data.detailsVerified) && user!.role !== 'admin') {
        return json({ error: 'Only an admin can verify or publish product details.' }, 403);
      }
      if (data.publicationStatus === 'published' && !data.detailsVerified) {
        return json({ error: 'Verify the product details before publishing.' }, 400);
      }
      const id = uuid();
      const now = isoNow();
      const stockTag = data.stockTag?.trim() || `MBPC-${id.slice(0, 8).toUpperCase()}`;
      const imageStatements = data.images.map((image, index) => statement(env.DB!, `
        INSERT INTO product_images (id, product_id, url, alt_text, sort_order, is_primary, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [uuid(), id, image.url, image.altText, image.sortOrder ?? index, image.isPrimary ? 1 : 0, now]));
      const audit = auditStatement(user!, 'PRODUCT_CREATED', 'product', id, { brand: data.brand, model: data.model }, now);
      await env.DB.batch([
        statement(env.DB, `INSERT INTO products (
          id, category, brand, model, storage, colour, color_hex, condition_grade, condition_description,
          battery_health, price_inr, original_msp, bill_available, bill_amount, price_drop, featured,
          stock_tag, screen_size, ram, processor, in_box_json, key_features_json,
          publication_status, details_verified, price_verified, date_added, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
          id, data.category, data.brand, data.model, data.storage, data.colour, data.colorHex || null,
          data.conditionGrade, data.conditionDescription, data.batteryHealth ?? null, data.priceInr,
          data.originalMsp ?? null, data.billAvailable ? 1 : 0, data.billAmount ?? null,
          data.priceDrop ? 1 : 0, data.featured ? 1 : 0, stockTag, data.screenSize || null,
          data.ram || null, data.processor || null, JSON.stringify(data.inBox),
          JSON.stringify(data.keyFeatures), data.publicationStatus, data.detailsVerified ? 1 : 0,
          data.priceInr > 0 && data.detailsVerified ? 1 : 0, now.slice(0, 10), now, now,
        ]),
        ...imageStatements,
        bound(env.DB, audit),
      ]);
      const product = await getProduct(env.DB, id);
      if (!product) throw new Error('Created product could not be read back.');
      return json(product, 201);
    }
    if (productDetail && method === 'PATCH') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = updateProductSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const data = parsed.data;
      if ((data.publicationStatus !== undefined || data.detailsVerified !== undefined) && user!.role !== 'admin') {
        return json({ error: 'Only an admin can verify or publish product details.' }, 403);
      }
      const existingRow = await first<ProductRow>(
        env.DB,
        productSelect('WHERE p.id = ? AND p.deleted_at IS NULL'),
        [productDetail[1]],
      );
      if (!existingRow) return json({ error: 'Product not found.' }, 404);
      const values: unknown[] = [];
      const assignments: string[] = [];
      const fieldMap: Array<[keyof typeof data, keyof ProductRow, (value: unknown) => unknown]> = [
        ['category', 'category', value => value],
        ['brand', 'brand', value => value],
        ['model', 'model', value => value],
        ['storage', 'storage', value => value],
        ['colour', 'colour', value => value],
        ['colorHex', 'color_hex', value => value || null],
        ['conditionGrade', 'condition_grade', value => value],
        ['conditionDescription', 'condition_description', value => value],
        ['batteryHealth', 'battery_health', value => value ?? null],
        ['priceInr', 'price_inr', value => value],
        ['originalMsp', 'original_msp', value => value ?? null],
        ['billAvailable', 'bill_available', value => value ? 1 : 0],
        ['billAmount', 'bill_amount', value => value ?? null],
        ['priceDrop', 'price_drop', value => value ? 1 : 0],
        ['featured', 'featured', value => value ? 1 : 0],
        ['stockTag', 'stock_tag', value => value || null],
        ['screenSize', 'screen_size', value => value || null],
        ['ram', 'ram', value => value || null],
        ['processor', 'processor', value => value || null],
        ['inBox', 'in_box_json', value => JSON.stringify(value)],
        ['keyFeatures', 'key_features_json', value => JSON.stringify(value)],
      ];
      const contentChanged = fieldMap.some(([source, column, transform]) => {
        const value = data[source];
        return value !== undefined
          && JSON.stringify(transform(value)) !== JSON.stringify(existingRow[column]);
      }) || (data.images !== undefined && JSON.stringify(data.images.map((image, index) => ({
        url: image.url,
        altText: image.altText,
        sortOrder: image.sortOrder ?? index,
        isPrimary: image.isPrimary,
      }))) !== JSON.stringify(mapProduct(existingRow).images));
      for (const [source, column, transform] of fieldMap) {
        const value = data[source];
        if (value !== undefined) {
          assignments.push(`${column} = ?`);
          values.push(transform(value));
        }
      }
      if (!assignments.length && data.images === undefined
        && data.publicationStatus === undefined && data.detailsVerified === undefined) {
        return json({ error: 'No fields to update.' }, 400);
      }
      const detailsVerified = contentChanged
        ? false
        : data.detailsVerified ?? existingRow.details_verified === 1;
      if (data.publicationStatus === 'published' && contentChanged) {
        return json({ error: 'Save product changes first, then verify and publish the listing.' }, 400);
      }
      if (data.publicationStatus === 'published' && !detailsVerified) {
        return json({ error: 'Verify the product details before publishing.' }, 400);
      }
      const publicationStatus = contentChanged || !detailsVerified
        ? 'draft'
        : data.publicationStatus ?? existingRow.publication_status;
      if (publicationStatus === 'published' && !detailsVerified) {
        return json({ error: 'Verify the product details before publishing.' }, 400);
      }
      assignments.push('publication_status = ?', 'details_verified = ?', 'price_verified = ?');
      values.push(
        publicationStatus,
        detailsVerified ? 1 : 0,
        !contentChanged && detailsVerified && Number(data.priceInr ?? existingRow.price_inr) > 0 ? 1 : 0,
      );
      const now = isoNow();
      assignments.push('updated_at = ?');
      values.push(now, productDetail[1]);
      const operations: D1Statement[] = [
        statement(env.DB, `UPDATE products SET ${assignments.join(', ')} WHERE id = ? AND deleted_at IS NULL`, values),
      ];
      if (data.images !== undefined) {
        operations.push(statement(env.DB, `
          DELETE FROM product_images WHERE product_id = ?
          AND EXISTS (SELECT 1 FROM products WHERE id = ? AND deleted_at IS NULL)
        `, [productDetail[1], productDetail[1]]));
        for (const [index, image] of data.images.entries()) {
          operations.push(statement(env.DB, `
            INSERT INTO product_images (id, product_id, url, alt_text, sort_order, is_primary, created_at)
            SELECT ?, ?, ?, ?, ?, ?, ?
            WHERE EXISTS (SELECT 1 FROM products WHERE id = ? AND deleted_at IS NULL)
          `, [uuid(), productDetail[1], image.url, image.altText, image.sortOrder ?? index, image.isPrimary ? 1 : 0, now, productDetail[1]]));
        }
      }
      operations.push(bound(env.DB, auditStatement(user!, 'PRODUCT_UPDATED', 'product', productDetail[1], { fields: Object.keys(data) }, now)));
      const results = await env.DB.batch(operations);
      if (!results[0]?.meta.changes) return json({ error: 'Product not found.' }, 404);
      return json({
        message: contentChanged ? 'Product updated and returned to draft for re-verification.' : 'Product updated.',
        publicationStatus,
        detailsVerified,
      });
    }
    if (productDetail && method === 'DELETE') {
      const denied = requireAdmin(user);
      if (denied) return denied;
      const existing = await first<{ id: string }>(env.DB, 'SELECT id FROM products WHERE id = ? AND deleted_at IS NULL', [productDetail[1]]);
      if (!existing) return json({ error: 'Product not found.' }, 404);
      const sales = await first<{ total: number }>(
        env.DB,
        'SELECT COUNT(*) AS total FROM sales s JOIN inventory_units u ON u.id = s.inventory_unit_id WHERE u.product_id = ?',
        [productDetail[1]],
      );
      if (Number(sales?.total || 0) > 0) return json({ error: 'Sold products cannot be deleted.' }, 409);
      const now = isoNow();
      const results = await env.DB.batch([
        statement(env.DB, `UPDATE reservations SET status = 'cancelled', updated_at = ?
          WHERE inventory_unit_id IN (SELECT id FROM inventory_units WHERE product_id = ?)
          AND status IN ('pending', 'active')`, [now, productDetail[1]]),
        statement(env.DB, `UPDATE inventory_units SET status = 'retired', deleted_at = ?, updated_at = ?
          WHERE product_id = ? AND deleted_at IS NULL
          AND NOT EXISTS (SELECT 1 FROM sales WHERE sales.inventory_unit_id = inventory_units.id)`, [now, now, productDetail[1]]),
        statement(env.DB, `UPDATE products SET deleted_at = ?, updated_at = ?
          WHERE id = ? AND deleted_at IS NULL
          AND NOT EXISTS (SELECT 1 FROM sales s JOIN inventory_units u ON u.id = s.inventory_unit_id WHERE u.product_id = products.id)`, [now, now, productDetail[1]]),
        statement(env.DB, `INSERT INTO audit_logs (
          id, actor_id, actor_name, action, entity, entity_id, details_json, created_at
        ) SELECT ?, ?, ?, ?, ?, ?, ?, ?
        WHERE EXISTS (SELECT 1 FROM products WHERE id = ? AND deleted_at = ?)`, [
          uuid(), user!.id, user!.name, 'PRODUCT_DELETED', 'product', productDetail[1], '{}', now,
          productDetail[1], now,
        ]),
      ]);
      if (!results[2]?.meta.changes) return json({ error: 'Product could not be deleted because it has sale history.' }, 409);
      return json({ message: 'Product deleted.' });
    }

    if (path === '/inventory' && method === 'GET') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const conditions = ['unit.deleted_at IS NULL', 'product.deleted_at IS NULL'];
      const values: unknown[] = [];
      const status = url.searchParams.get('status');
      const productId = url.searchParams.get('productId');
      if (status) { conditions.push('unit.status = ?'); values.push(status); }
      if (productId) { conditions.push('unit.product_id = ?'); values.push(productId); }
      const rows = await all<Record<string, unknown>>(env.DB, `
        SELECT unit.*, product.brand, product.model, product.storage, product.colour,
          product.price_inr, product.stock_tag AS product_stock_tag
        FROM inventory_units unit JOIN products product ON product.id = unit.product_id
        WHERE ${conditions.join(' AND ')}
        ORDER BY unit.created_at DESC
      `, values);
      return json(rows.map(row => ({
        id: row.id,
        productId: row.product_id,
        stockTag: row.stock_tag,
        imei: row.imei,
        status: row.status,
        salePriceInr: row.sale_price_inr,
        brand: row.brand,
        model: row.model,
        storage: row.storage,
        colour: row.colour,
        priceInr: row.price_inr,
        productStockTag: row.product_stock_tag,
        createdAt: row.created_at,
      })));
    }
    if (path === '/inventory' && method === 'POST') {
      const denied = requireAdmin(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = createInventoryUnitSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const data = parsed.data;
      const product = await first<{ id: string; price_inr: number }>(
        env.DB, 'SELECT id, price_inr FROM products WHERE id = ? AND deleted_at IS NULL', [data.productId],
      );
      if (!product) return json({ error: 'Product not found.' }, 404);
      const id = uuid();
      const now = isoNow();
      await env.DB.batch([
        statement(env.DB, `INSERT INTO inventory_units (
          id, product_id, stock_tag, imei, status, sale_price_inr, created_at, updated_at
        ) VALUES (?, ?, ?, ?, 'available', ?, ?, ?)`, [
          id, data.productId, data.stockTag, data.imei || null, data.salePriceInr ?? null, now, now,
        ]),
        bound(env.DB, auditStatement(user!, 'INVENTORY_CREATED', 'inventory_unit', id, {
          productId: data.productId, stockTag: data.stockTag,
        }, now)),
      ]);
      return json({ id, productId: data.productId, stockTag: data.stockTag, status: 'available' }, 201);
    }
    const inventoryStatus = path.match(/^\/inventory\/([^/]+)\/status$/);
    if (inventoryStatus && method === 'PATCH') {
      const denied = requireAdmin(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = updateInventoryStatusSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const unit = await first<{ id: string; status: 'available' | 'reserved' | 'sold' | 'retired'; inspection_passed: number }>(
        env.DB,
        `SELECT id, status, COALESCE(json_extract(inspection_json, '$.overallPass'), 0) AS inspection_passed
         FROM inventory_units WHERE id = ? AND deleted_at IS NULL`,
        [inventoryStatus[1]],
      );
      if (!unit) return json({ error: 'Inventory unit not found.' }, 404);
      if (parsed.data.status === unit.status) return json({ id: unit.id, status: unit.status });
      if (parsed.data.status === 'sold') {
        return json({ error: 'Use the sale endpoint to record a sale.' }, 400);
      }
      if (unit.status === 'reserved') {
        return json({ error: 'Use the reservation or sale endpoint to change reserved stock.' }, 400);
      }
      if (parsed.data.status === 'reserved') {
        return json({ error: 'Use the reservation endpoint to reserve stock.' }, 400);
      }
      if (!canTransitionInventoryStatus(unit.status, parsed.data.status)) {
        return json({ error: `Invalid inventory transition: ${unit.status} -> ${parsed.data.status}.` }, 400);
      }
      if (parsed.data.status === 'available' && unit.inspection_passed !== 1) {
        return json({ error: 'A passed inspection is required before stock can be made available.' }, 409);
      }
      const now = isoNow();
      const operationId = uuid();
      const reverseSale = unit.status === 'sold' && parsed.data.status === 'available';
      const update = statement(env.DB, `UPDATE inventory_units
        SET status = ?, operation_id = ?, sale_price_inr = CASE
          WHEN ? = 1 THEN COALESCE(
            (SELECT previous_sale_price_inr FROM sales WHERE inventory_unit_id = inventory_units.id ORDER BY sold_at DESC LIMIT 1),
            (SELECT price_inr FROM products WHERE products.id = inventory_units.product_id)
          )
          ELSE sale_price_inr
        END, updated_at = ?
        WHERE id = ? AND status = ? AND deleted_at IS NULL`, [
        parsed.data.status, operationId, reverseSale ? 1 : 0, now, unit.id, unit.status,
      ]);
      const operations: D1Statement[] = [update];
      if (reverseSale) {
        operations.push(statement(env.DB, `UPDATE sales SET voided_at = ?, void_reason = ?
          WHERE inventory_unit_id = ? AND voided_at IS NULL
          AND EXISTS (SELECT 1 FROM inventory_units WHERE id = ? AND operation_id = ?)`,
        [now, 'Admin restored sold stock to available', unit.id, unit.id, operationId]));
        operations.push(statement(env.DB, `UPDATE reservations SET status = 'cancelled', updated_at = ?
          WHERE inventory_unit_id = ? AND status = 'converted'
          AND EXISTS (SELECT 1 FROM inventory_units WHERE id = ? AND operation_id = ?)`,
        [now, unit.id, unit.id, operationId]));
      }
      operations.push(statement(env.DB, `INSERT INTO audit_logs (
        id, actor_id, actor_name, action, entity, entity_id, details_json, created_at
      ) SELECT ?, ?, ?, ?, ?, ?, ?, ?
      WHERE EXISTS (SELECT 1 FROM inventory_units WHERE id = ? AND operation_id = ?)`, [
        uuid(), user!.id, user!.name, reverseSale ? 'SALE_REVERSED' : 'INVENTORY_STATUS_CHANGED',
        reverseSale ? 'sale' : 'inventory_unit', unit.id,
        JSON.stringify({ from: unit.status, to: parsed.data.status }), now, unit.id, operationId,
      ]));
      const results = await env.DB.batch(operations);
      if (!results[0]?.meta.changes) return json({ error: 'Inventory status changed concurrently. Refresh and retry.' }, 409);
      return json({ id: unit.id, status: parsed.data.status });
    }
    const inventoryUnit = path.match(/^\/inventory\/([^/]+)$/);
    if (inventoryUnit && method === 'DELETE') {
      const denied = requireAdmin(user);
      if (denied) return denied;
      const unit = await first<{ id: string; product_id: string; status: string; stock_tag: string }>(
        env.DB, 'SELECT id, product_id, status, stock_tag FROM inventory_units WHERE id = ? AND deleted_at IS NULL', [inventoryUnit[1]],
      );
      if (!unit) return json({ error: 'Inventory unit not found.' }, 404);
      const sale = await first<{ id: string }>(env.DB, 'SELECT id FROM sales WHERE inventory_unit_id = ? LIMIT 1', [unit.id]);
      if (sale) return json({ error: 'Sold stock cannot be deleted. Restore or retain the sale record instead.' }, 409);
      const now = isoNow();
      const operationId = uuid();
      const results = await env.DB.batch([
        statement(env.DB, `UPDATE reservations SET status = 'cancelled', updated_at = ?
          WHERE inventory_unit_id = ? AND status IN ('pending', 'active')`, [now, unit.id]),
        statement(env.DB, `UPDATE inventory_units SET status = 'retired', deleted_at = ?, updated_at = ?, operation_id = ?
          WHERE id = ? AND deleted_at IS NULL AND NOT EXISTS (SELECT 1 FROM sales WHERE inventory_unit_id = ?)`,
        [now, now, operationId, unit.id, unit.id]),
        statement(env.DB, `UPDATE products SET deleted_at = ?, updated_at = ?
          WHERE id = ? AND deleted_at IS NULL
          AND NOT EXISTS (SELECT 1 FROM inventory_units WHERE product_id = ? AND deleted_at IS NULL)
          AND NOT EXISTS (SELECT 1 FROM sales s JOIN inventory_units u ON u.id = s.inventory_unit_id WHERE u.product_id = products.id)`,
        [now, now, unit.product_id, unit.product_id]),
        statement(env.DB, `INSERT INTO audit_logs (
          id, actor_id, actor_name, action, entity, entity_id, details_json, created_at
        ) SELECT ?, ?, ?, ?, ?, ?, ?, ?
        WHERE EXISTS (SELECT 1 FROM inventory_units WHERE id = ? AND operation_id = ?)`, [
          uuid(), user!.id, user!.name, 'INVENTORY_DELETED', 'inventory_unit', unit.id,
          JSON.stringify({ stockTag: unit.stock_tag, status: unit.status }), now, unit.id, operationId,
        ]),
      ]);
      if (!results[1]?.meta.changes) return json({ error: 'Inventory unit could not be deleted because it has sale history.' }, 409);
      return json({ message: 'Inventory unit deleted.', id: unit.id });
    }

    if (path === '/reservations' && method === 'GET') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const status = url.searchParams.get('status');
      const rows = await all<Record<string, unknown>>(env.DB, `
        SELECT reservation.*, customer.name AS customer_name, customer.phone AS customer_phone,
          unit.stock_tag, product.brand, product.model, product.storage
        FROM reservations reservation
        JOIN customers customer ON customer.id = reservation.customer_id
        JOIN inventory_units unit ON unit.id = reservation.inventory_unit_id
        JOIN products product ON product.id = unit.product_id
        ${status ? 'WHERE reservation.status = ?' : ''}
        ORDER BY reservation.created_at DESC LIMIT 100
      `, status ? [status] : []);
      return json(rows.map(mapReservation));
    }
    if (path === '/reservations' && method === 'POST') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = createReservationSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const data = parsed.data;
      const now = isoNow();
      await expireOverdueReservation(env.DB, user!, data.inventoryUnitId, now);
      const unit = await first<{ id: string; status: string; inspection_passed: number }>(
        env.DB,
        `SELECT id, status, COALESCE(json_extract(inspection_json, '$.overallPass'), 0) AS inspection_passed
         FROM inventory_units WHERE id = ? AND deleted_at IS NULL`,
        [data.inventoryUnitId],
      );
      if (!unit) return json({ error: 'Inventory unit not found.' }, 404);
      if (unit.status !== 'available') return json({ error: 'Unit is not available for reservation.' }, 409);
      if (unit.inspection_passed !== 1) return json({ error: 'A passed inspection is required before reserving this unit.' }, 409);
      const customer = await resolveCustomer(env.DB, data);
      const id = uuid();
      const operationId = uuid();
      const expiresAt = new Date(Date.now() + data.durationMinutes * 60_000).toISOString();
      const operations = [
        statement(env.DB, `UPDATE inventory_units SET status = 'reserved', operation_id = ?, updated_at = ?
          WHERE id = ? AND status = 'available' AND deleted_at IS NULL
          AND json_extract(inspection_json, '$.overallPass') = 1`,
        [operationId, now, data.inventoryUnitId]),
        ...(customer.create ? [statement(env.DB, `INSERT INTO customers (
          id, name, phone, email, notes, created_at, updated_at
        ) SELECT ?, ?, ?, ?, '', ?, ?
        WHERE EXISTS (SELECT 1 FROM inventory_units WHERE id = ? AND operation_id = ?)`, [
          customer.id, customer.name, customer.phone, customer.email, now, now, data.inventoryUnitId, operationId,
        ])] : []),
        statement(env.DB, `INSERT INTO reservations (
          id, inventory_unit_id, customer_id, status, expires_at, notes, created_by, created_at, updated_at
        ) SELECT ?, ?, ?, 'active', ?, ?, ?, ?, ?
        WHERE EXISTS (SELECT 1 FROM inventory_units WHERE id = ? AND status = 'reserved' AND operation_id = ?)`,
        [id, data.inventoryUnitId, customer.id, expiresAt, data.notes || null, user!.id, now, now, data.inventoryUnitId, operationId]),
        statement(env.DB, `INSERT INTO audit_logs (
          id, actor_id, actor_name, action, entity, entity_id, details_json, created_at
        ) SELECT ?, ?, ?, ?, ?, ?, ?, ?
        WHERE EXISTS (SELECT 1 FROM reservations WHERE id = ?)`, [
          uuid(), user!.id, user!.name, 'RESERVATION_CREATED', 'reservation', id,
          JSON.stringify({ inventoryUnitId: data.inventoryUnitId }), now, id,
        ]),
      ];
      const results = await env.DB.batch(operations);
      if (!results[0]?.meta.changes) return json({ error: 'Unit is not available for reservation.' }, 409);
      const reservation = await first<Record<string, unknown>>(env.DB, `
        SELECT reservation.*, customer.name AS customer_name, customer.phone AS customer_phone,
          unit.stock_tag, product.brand, product.model, product.storage
        FROM reservations reservation
        JOIN customers customer ON customer.id = reservation.customer_id
        JOIN inventory_units unit ON unit.id = reservation.inventory_unit_id
        JOIN products product ON product.id = unit.product_id
        WHERE reservation.id = ?
      `, [id]);
      if (!reservation) throw new Error('Created reservation could not be read back.');
      return json(mapReservation(reservation), 201);
    }
    if (path === '/reservations/cancel' && method === 'POST') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = cancelReservationSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const reservation = await first<{ id: string; inventory_unit_id: string; status: string }>(
        env.DB, 'SELECT id, inventory_unit_id, status FROM reservations WHERE id = ?', [parsed.data.reservationId],
      );
      if (!reservation) return json({ error: 'Reservation not found.' }, 404);
      if (!['active', 'pending'].includes(reservation.status)) return json({ error: 'Reservation already closed.' }, 400);
      const now = isoNow();
      const operationId = uuid();
      const results = await env.DB.batch([
        statement(env.DB, `UPDATE reservations SET status = 'cancelled', updated_at = ?
          WHERE id = ? AND status IN ('active', 'pending')`, [now, reservation.id]),
        statement(env.DB, `UPDATE inventory_units SET status = 'available', operation_id = ?, updated_at = ?
          WHERE id = ? AND status = 'reserved' AND deleted_at IS NULL
          AND NOT EXISTS (SELECT 1 FROM reservations WHERE inventory_unit_id = ? AND status IN ('active', 'pending'))`,
        [operationId, now, reservation.inventory_unit_id, reservation.inventory_unit_id]),
        statement(env.DB, `INSERT INTO audit_logs (
          id, actor_id, actor_name, action, entity, entity_id, details_json, created_at
        ) SELECT ?, ?, ?, ?, ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM reservations WHERE id = ? AND status = 'cancelled')`,
        [uuid(), user!.id, user!.name, 'RESERVATION_CANCELLED', 'reservation', reservation.id,
          JSON.stringify({ reason: parsed.data.reason || null }), now, reservation.id]),
      ]);
      if (!results[0]?.meta.changes) return json({ error: 'Reservation already closed.' }, 400);
      return json({ message: 'Reservation cancelled.' });
    }
    if (path === '/reservations/expire' && method === 'POST') {
      const denied = requireAdmin(user);
      if (denied) return denied;
      const now = isoNow();
      const expired = await expireReservations(env.DB, user!, now);
      return json({ expired });
    }

    if (path === '/sales' && method === 'GET') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const rows = await all<Record<string, unknown>>(env.DB, `
        SELECT sale.*, customer.name AS customer_name, customer.phone AS customer_phone,
          unit.stock_tag, product.brand, product.model, product.storage, product.colour
        FROM sales sale
        JOIN customers customer ON customer.id = sale.customer_id
        JOIN inventory_units unit ON unit.id = sale.inventory_unit_id
        JOIN products product ON product.id = unit.product_id
        WHERE sale.voided_at IS NULL
        ORDER BY sale.sold_at DESC LIMIT 200
      `);
      return json(rows.map(mapSale));
    }
    if (path === '/sales' && method === 'POST') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = createSaleSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const data = parsed.data;
      const now = isoNow();
      const expiredReservation = await expireOverdueReservation(env.DB, user!, data.inventoryUnitId, now);
      if (expiredReservation) {
        return json({ error: 'The reservation expired and the unit was released. Refresh inventory before recording a sale.' }, 409);
      }
      const unit = await first<{ id: string; status: string; sale_price_inr: number | null; inspection_passed: number }>(
        env.DB,
        `SELECT id, status, sale_price_inr, COALESCE(json_extract(inspection_json, '$.overallPass'), 0) AS inspection_passed
         FROM inventory_units WHERE id = ? AND deleted_at IS NULL`,
        [data.inventoryUnitId],
      );
      if (!unit) return json({ error: 'Inventory unit not found.' }, 404);
      if (unit.status === 'sold') return json({ error: 'This unit has already been sold.' }, 409);
      if (unit.status === 'retired') return json({ error: 'This unit is no longer available.' }, 400);
      if (unit.inspection_passed !== 1) return json({ error: 'A passed inspection is required before selling this unit.' }, 409);
      if (unit.status === 'available' && data.reservationId) {
        return json({ error: 'The supplied reservation does not match available stock.' }, 400);
      }
      if (unit.status === 'reserved') {
        if (!data.reservationId) return json({ error: 'Reservation ID required for reserved units.' }, 400);
        const reservation = await first<{ id: string }>(env.DB, `
          SELECT id FROM reservations
          WHERE id = ? AND inventory_unit_id = ? AND status IN ('pending', 'active') AND expires_at > ?
        `, [data.reservationId, unit.id, now]);
        if (!reservation) return json({ error: 'Reservation does not match this unit.' }, 400);
      }
      const customer = await resolveCustomer(env.DB, data);
      const saleId = uuid();
      const operationId = uuid();
      const operations = [
        statement(env.DB, `UPDATE inventory_units
          SET status = 'sold', sale_price_inr = ?, operation_id = ?, updated_at = ?
          WHERE id = ? AND status = ? AND deleted_at IS NULL
          AND json_extract(inspection_json, '$.overallPass') = 1
          AND (? != 'reserved' OR EXISTS (
            SELECT 1 FROM reservations
            WHERE id = ? AND inventory_unit_id = ? AND status IN ('pending', 'active')
          ))`, [
          data.salePriceInr, operationId, now, unit.id, unit.status, unit.status,
          data.reservationId || '', unit.id,
        ]),
        ...(customer.create ? [statement(env.DB, `INSERT INTO customers (
          id, name, phone, email, notes, created_at, updated_at
        ) SELECT ?, ?, ?, ?, '', ?, ?
        WHERE EXISTS (SELECT 1 FROM inventory_units WHERE id = ? AND operation_id = ?)`, [
          customer.id, customer.name, customer.phone, customer.email, now, now, unit.id, operationId,
        ])] : []),
        statement(env.DB, `UPDATE reservations SET status = 'converted', updated_at = ?
          WHERE inventory_unit_id = ? AND status IN ('pending', 'active')
          AND EXISTS (SELECT 1 FROM inventory_units WHERE id = ? AND operation_id = ?)`,
        [now, unit.id, unit.id, operationId]),
        statement(env.DB, `INSERT INTO sales (
          id, inventory_unit_id, customer_id, sold_by_id, seller_name, sale_price_inr,
          previous_sale_price_inr, discount_inr, notes, sold_at
        ) SELECT ?, unit.id, ?, ?, ?, ?, ?, ?, ?, ?
        FROM inventory_units unit
        WHERE unit.id = ? AND unit.operation_id = ? AND unit.status = 'sold'`, [
          saleId, customer.id, user!.id, user!.name, data.salePriceInr, unit.sale_price_inr,
          data.discountInr, data.notes || null, now, unit.id, operationId,
        ]),
        statement(env.DB, `INSERT INTO audit_logs (
          id, actor_id, actor_name, action, entity, entity_id, details_json, created_at
        ) SELECT ?, ?, ?, ?, ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM sales WHERE id = ?)`,
        [uuid(), user!.id, user!.name, 'SALE_CREATED', 'sale', saleId,
          JSON.stringify({ inventoryUnitId: unit.id, salePriceInr: data.salePriceInr }), now, saleId]),
      ];
      const saleInsertIndex = customer.create ? 3 : 2;
      const results = await env.DB.batch(operations);
      if (!results[0]?.meta.changes) return json({ error: 'Inventory status changed concurrently. Refresh and retry.' }, 409);
      if (!results[saleInsertIndex]?.meta.changes) return json({ error: 'Sale could not be recorded.' }, 409);
      return json({ id: saleId, inventoryUnitId: unit.id, salePriceInr: data.salePriceInr, soldAt: now }, 201);
    }
    if (path === '/sales/metrics' && method === 'GET') {
      const denied = requireAdmin(user);
      if (denied) return denied;
      const metrics = await first<Record<string, unknown>>(env.DB, `
        SELECT
          (SELECT COUNT(*) FROM products WHERE deleted_at IS NULL) AS total_products,
          SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) AS available_units,
          SUM(CASE WHEN status = 'reserved' THEN 1 ELSE 0 END) AS reserved_units,
          SUM(CASE WHEN status = 'sold' THEN 1 ELSE 0 END) AS sold_units,
          SUM(CASE WHEN status = 'available' THEN COALESCE(sale_price_inr, 0) ELSE 0 END) AS total_stock_value,
          SUM(CASE WHEN status = 'sold' THEN COALESCE(sale_price_inr, 0) ELSE 0 END) AS total_revenue,
          AVG(CASE WHEN status = 'available' AND sale_price_inr > 0 THEN sale_price_inr END) AS average_price
        FROM inventory_units WHERE deleted_at IS NULL
      `);
      return json({
        totalProducts: Number(metrics?.total_products || 0),
        availableUnits: Number(metrics?.available_units || 0),
        reservedUnits: Number(metrics?.reserved_units || 0),
        soldUnits: Number(metrics?.sold_units || 0),
        totalStockValue: Number(metrics?.total_stock_value || 0),
        totalRevenue: Number(metrics?.total_revenue || 0),
        avgUnitPrice: Math.round(Number(metrics?.average_price || 0)),
      });
    }

    if (path === '/customers' && method === 'GET') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const search = url.searchParams.get('search')?.trim();
      const rows = await all<Record<string, unknown>>(env.DB, `
        SELECT * FROM customers
        ${search ? "WHERE lower(name) LIKE lower(?) OR phone LIKE ? OR lower(COALESCE(email, '')) LIKE lower(?)" : ''}
        ORDER BY created_at DESC LIMIT 100
      `, search ? [`%${search}%`, `%${search}%`, `%${search}%`] : []);
      return json(rows.map(mapCustomer));
    }
    const customerDetail = path.match(/^\/customers\/([^/]+)$/);
    if (customerDetail && method === 'GET') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const customer = await first<Record<string, unknown>>(env.DB, 'SELECT * FROM customers WHERE id = ?', [customerDetail[1]]);
      return customer ? json(mapCustomer(customer)) : json({ error: 'Customer not found.' }, 404);
    }
    if (path === '/customers' && method === 'POST') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = createCustomerSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const data = parsed.data;
      const existing = await first<{ id: string }>(env.DB, 'SELECT id FROM customers WHERE phone = ? ORDER BY created_at LIMIT 1', [data.phone]);
      const id = existing?.id || uuid();
      const now = isoNow();
      const operation = existing
        ? statement(env.DB, `UPDATE customers SET name = ?, email = COALESCE(?, email), notes = COALESCE(?, notes), updated_at = ?
          WHERE id = ?`, [data.name, data.email || null, data.notes ?? null, now, id])
        : statement(env.DB, `INSERT INTO customers (id, name, phone, email, notes, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?)`, [id, data.name, data.phone, data.email || null, data.notes || '', now, now]);
      const audit = auditStatement(user!, existing ? 'CUSTOMER_UPDATED' : 'CUSTOMER_CREATED', 'customer', id, { name: data.name }, now);
      await env.DB.batch([operation, bound(env.DB, audit)]);
      const customer = await first<Record<string, unknown>>(env.DB, 'SELECT * FROM customers WHERE id = ?', [id]);
      if (!customer) throw new Error('Created customer could not be read back.');
      return json({
        id: customer.id,
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
        notes: customer.notes,
      }, 201);
    }
    if (customerDetail && method === 'PATCH') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = updateCustomerSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const data = parsed.data;
      const columns: Record<string, unknown> = {};
      if (data.name !== undefined) columns.name = data.name;
      if (data.phone !== undefined) columns.phone = data.phone;
      if (data.email !== undefined) columns.email = data.email;
      if (data.notes !== undefined) columns.notes = data.notes;
      if (!Object.keys(columns).length) return json({ error: 'No fields to update.' }, 400);
      const assignments = Object.keys(columns).map(key => `${key} = ?`);
      const now = isoNow();
      const values = [...Object.values(columns), now, customerDetail[1]];
      const result = await statement(env.DB, `UPDATE customers SET ${assignments.join(', ')}, updated_at = ? WHERE id = ?`, values).run();
      if (!result.meta.changes) return json({ error: 'Customer not found.' }, 404);
      const customer = await first<Record<string, unknown>>(env.DB, 'SELECT * FROM customers WHERE id = ?', [customerDetail[1]]);
      if (!customer) throw new Error('Updated customer could not be read back.');
      return json({
        id: customer.id,
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
      });
    }

    const publicInspection = path.match(/^\/inspections\/([^/]+)\/public$/);
    if (publicInspection && method === 'GET') {
      const row = await first<Record<string, unknown>>(env.DB, `
        SELECT overall_pass, physical_condition, created_at, inspector_name
        FROM device_inspections WHERE inventory_unit_id = ?
        ORDER BY created_at DESC LIMIT 1
      `, [publicInspection[1]]);
      if (!row) return json(null);
      return json({
        overallPass: row.overall_pass === 1,
        physicalCondition: row.physical_condition,
        inspectedAt: row.created_at,
        inspectorInitials: String(row.inspector_name || 'C').charAt(0).toUpperCase(),
      });
    }
    if (path === '/inspections' && method === 'GET') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const unitId = url.searchParams.get('unitId');
      const rows = await all<Record<string, unknown>>(env.DB, `
        SELECT inspection.*, unit.stock_tag, product.brand, product.model
        FROM device_inspections inspection
        JOIN inventory_units unit ON unit.id = inspection.inventory_unit_id
        JOIN products product ON product.id = unit.product_id
        ${unitId ? 'WHERE inspection.inventory_unit_id = ?' : ''}
        ORDER BY inspection.created_at DESC LIMIT 100
      `, unitId ? [unitId] : []);
      return json(rows.map(mapInspection));
    }
    if (path === '/inspections' && method === 'POST') {
      const denied = requireStaff(user);
      if (denied) return denied;
      const body = await readJsonBody(request);
      if (!body.ok) return json({ error: 'Invalid request body.' }, 400);
      const parsed = createInspectionSchema.safeParse(body.value);
      if (!parsed.success) return validationError(parsed.error);
      const data = parsed.data;
      const unit = await first<{ id: string }>(
        env.DB, 'SELECT id FROM inventory_units WHERE id = ? AND deleted_at IS NULL', [data.inventoryUnitId],
      );
      if (!unit) return json({ error: 'Inventory unit not found.' }, 404);
      const id = uuid();
      const now = isoNow();
      const overallPass = data.displayOk && data.touchOk && data.batteryOk && data.camerasOk
        && data.speakersOk && data.microphoneOk && data.chargingOk && data.biometricOk
        && data.sensorsOk && data.buttonsOk && data.networkOk && data.wifiOk && data.bluetoothOk;
      const summary = {
        overallPass,
        checkedAt: now,
        checkedBy: user!.email,
        display: data.displayOk,
        touch: data.touchOk,
        battery: data.batteryOk,
        cameras: data.camerasOk,
        speakers: data.speakersOk,
        mic: data.microphoneOk,
        charging: data.chargingOk,
        biometric: data.biometricOk,
        sensors: data.sensorsOk,
        buttons: data.buttonsOk,
        network: data.networkOk,
        wifi: data.wifiOk,
        bluetooth: data.bluetoothOk,
      };
      const values = [
        id, data.inventoryUnitId, user!.id, user!.name,
        data.displayOk ? 1 : 0, data.touchOk ? 1 : 0, data.batteryOk ? 1 : 0,
        data.camerasOk ? 1 : 0, data.speakersOk ? 1 : 0, data.microphoneOk ? 1 : 0,
        data.chargingOk ? 1 : 0, data.biometricOk ? 1 : 0,
        data.trueToneOk == null ? null : data.trueToneOk ? 1 : 0,
        data.sensorsOk ? 1 : 0, data.buttonsOk ? 1 : 0, data.networkOk ? 1 : 0,
        data.wifiOk ? 1 : 0, data.bluetoothOk ? 1 : 0, data.physicalCondition,
        data.replacedParts, data.technicianNotes, overallPass ? 1 : 0, now,
      ];
      const operations = [
        statement(env.DB, `INSERT INTO device_inspections (
          id, inventory_unit_id, inspected_by, inspector_name, display_ok, touch_ok, battery_ok,
          cameras_ok, speakers_ok, microphone_ok, charging_ok, biometric_ok, true_tone_ok,
          sensors_ok, buttons_ok, network_ok, wifi_ok, bluetooth_ok, physical_condition,
          replaced_parts, technician_notes, overall_pass, created_at
        ) SELECT ${new Array(values.length).fill('?').join(', ')}
        WHERE EXISTS (SELECT 1 FROM inventory_units WHERE id = ? AND deleted_at IS NULL)`,
        [...values, data.inventoryUnitId]),
        statement(env.DB, `UPDATE inventory_units SET inspection_json = ?, updated_at = ?
          WHERE id = ? AND deleted_at IS NULL`, [JSON.stringify(summary), now, data.inventoryUnitId]),
        statement(env.DB, `INSERT INTO audit_logs (
          id, actor_id, actor_name, action, entity, entity_id, details_json, created_at
        ) SELECT ?, ?, ?, ?, ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM device_inspections WHERE id = ?)`, [
          uuid(), user!.id, user!.name, 'INSPECTION_CREATED', 'inspection', id,
          JSON.stringify({ inventoryUnitId: data.inventoryUnitId, overallPass }), now, id,
        ]),
      ];
      const results = await env.DB.batch(operations);
      if (!results[0]?.meta.changes) return json({ error: 'Inventory unit not found.' }, 404);
      return json({ id, overallPass }, 201);
    }

    if (path === '/uploads/image' && method === 'POST') {
      const denied = requireStaff(user);
      if (denied) return denied;
      if (!env.IMAGES) return json({ error: 'Cloudflare Images storage is not configured for this Worker.' }, 503);

      const requestLength = request.headers.get('content-length');
      if (requestLength && Number.isFinite(Number(requestLength)) && Number(requestLength) > 5 * 1024 * 1024 + 65536) {
        return json({ error: 'Image uploads cannot exceed 5 MiB.' }, 413);
      }

      let form: FormData;
      try {
        form = await request.formData();
      } catch {
        return json({ error: 'Upload must use a valid multipart form.' }, 400);
      }
      const file = form.get('image');
      if (!(file instanceof File) || file.size === 0) return json({ error: 'Choose a non-empty image file.' }, 400);
      if (file.size > 5 * 1024 * 1024) return json({ error: 'Image uploads cannot exceed 5 MiB.' }, 413);

      const bytes = new Uint8Array(await file.arrayBuffer());
      const format = getRasterImageFormat(bytes);
      if (!format) return json({ error: 'Only JPEG, PNG, and WebP images are supported.' }, 415);
      if (file.type && file.type.toLowerCase() !== format.contentType) {
        return json({ error: 'The image content does not match its declared file type.' }, 415);
      }

      const imageId = uuid();
      let image: HostedImage;
      try {
        image = await env.IMAGES.hosted.upload(bytes.buffer, {
          filename: `mybudgetpc-${imageId}.${format.extension}`,
          metadata: { source: 'mybudgetpc' },
          requireSignedURLs: false,
        });
      } catch (error) {
        console.error('Cloudflare Images upload failed with code:', getErrorCode(error));
        return json({
          error: 'Cloudflare Images could not process the upload. Verify hosted-image storage is enabled and retry with a valid image.',
        }, 503);
      }

      const deliveryUrl = image.variants.find((variant) => variant.endsWith('/public')) ?? image.variants[0];
      if (!deliveryUrl) {
        await env.IMAGES.hosted.image(image.id).delete();
        return json({ error: 'Cloudflare Images returned no delivery variant for the uploaded image.' }, 502);
      }
      let parsedDeliveryUrl: URL;
      try {
        parsedDeliveryUrl = new URL(deliveryUrl);
      } catch {
        await env.IMAGES.hosted.image(image.id).delete();
        return json({ error: 'Cloudflare Images returned an invalid delivery URL.' }, 502);
      }
      if (parsedDeliveryUrl.protocol !== 'https:' || parsedDeliveryUrl.hostname !== 'imagedelivery.net') {
        await env.IMAGES.hosted.image(image.id).delete();
        return json({ error: 'Cloudflare Images returned an invalid delivery URL.' }, 502);
      }
      return json({ id: image.id, url: parsedDeliveryUrl.toString(), filename: image.id, size: file.size }, 201);
    }
    const uploadedFile = path.match(/^\/uploads\/file\/([a-zA-Z0-9-]+\.(?:jpg|png|webp|gif))$/);
    if (uploadedFile && method === 'GET') {
      if (!env.R2) return json({ error: 'Image is not available without the R2 binding.' }, 404);
      const object = await env.R2.get(uploadedFile[1]);
      if (!object) return json({ error: 'File not found.' }, 404);
      const extension = uploadedFile[1].split('.').pop();
      const contentType = extension === 'jpg' ? 'image/jpeg'
        : extension === 'png' ? 'image/png'
          : extension === 'webp' ? 'image/webp'
            : 'image/gif';
      return new Response(object.body, {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }
    const uploadedFileToDelete = path.match(/^\/uploads\/([a-zA-Z0-9-]+(?:\.(?:jpg|png|webp|gif))?)$/);
    if (uploadedFileToDelete && method === 'DELETE') {
      const denied = requireAdmin(user);
      if (denied) return denied;
      const imageId = uploadedFileToDelete[1];
      if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(imageId)) {
        if (!env.IMAGES) return json({ error: 'Cloudflare Images storage is not configured for this Worker.' }, 503);
        try {
          const deleted = await env.IMAGES.hosted.image(imageId).delete();
          if (!deleted) return json({ error: 'Image not found.' }, 404);
        } catch (error) {
          console.error('Cloudflare Images deletion failed with code:', getErrorCode(error));
          return json({ error: 'Cloudflare Images could not delete the image. Retry the request.' }, 503);
        }
      } else {
        if (!env.R2) return json({ error: 'R2 object storage is not configured.' }, 503);
        await env.R2.delete(imageId);
      }
      return json({ message: 'Image deleted.' });
    }

    return json({ error: 'Not found.' }, 404);
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (error instanceof Response) return json({ error: await error.text() }, error.status);
    if (/UNIQUE constraint failed|FOREIGN KEY constraint failed|CHECK constraint failed/i.test(message)) {
      return json({ error: 'The requested change conflicts with existing store data.' }, 409);
    }
    if (/D1_ERROR|SQLITE_ERROR|no such table|database is locked|D1 contains invalid normalized JSON/i.test(message)) {
      console.error('Cloudflare D1 operation failed for path:', path);
      return json({ error: 'Cloudflare D1 is unavailable or its normalized schema is not initialized. Apply the configured D1 migrations.' }, 503);
    }
    console.error('Cloudflare API request failed for path:', path);
    return json({ error: 'Store API request failed. Please retry.' }, 500);
  }
}

export { routeApi as onRequest };
