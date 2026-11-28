import 'dotenv/config';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export function validateCloudflareLaunch(config, siteUrl, demoCatalog, preview = false) {
  const errors = [];

  const isPages = Boolean(config.pages_build_output_dir);
  if (!['mybudgetpc', 'my-budget-pc'].includes(config.name)) {
    errors.push('Cloudflare config must target the My Budget PC Worker or Pages project.');
  }
  if (Object.keys(config.vars || {}).some((name) => /(?:SECRET|PASSWORD|TOKEN|PRIVATE_KEY)/i.test(name))) {
    errors.push('Do not put secrets in Wrangler vars; configure them with the Cloudflare secrets command.');
  }
  if (isPages) {
    if (preview) {
      errors.push('Temporary workers.dev preview is available only for the Workers deployment.');
    }
    if (config.pages_build_output_dir !== './dist') {
      errors.push('Cloudflare Pages must publish the ./dist build output.');
    }
  } else {
    if (config.main !== 'worker.ts') {
      errors.push('wrangler.jsonc must use worker.ts as the Worker entry point.');
    }
    if (config.workers_dev !== true && !config.route && !config.routes?.length) {
      errors.push('Configure a Worker route or enable workers.dev so the deployed Worker is reachable.');
    }
    if (preview && config.workers_dev !== true) {
      errors.push('Enable workers.dev in Wrangler config for a temporary preview deployment.');
    }
    if (config.assets?.directory !== './dist' || config.assets?.binding !== 'ASSETS') {
      errors.push('Worker static assets must use ./dist and the ASSETS binding.');
    }
    if (!config.assets?.run_worker_first?.includes('/api')
      || !config.assets.run_worker_first.includes('/api/*')) {
      errors.push('Worker API routes must run before static asset handling.');
    }
    const loginRateLimiter = config.ratelimits?.find((binding) => binding.name === 'LOGIN_RATE_LIMITER');
    if (!loginRateLimiter) {
      errors.push('Configure the LOGIN_RATE_LIMITER binding required by staff login.');
    } else {
      const namespaceId = String(loginRateLimiter.namespace_id ?? '');
      const limit = loginRateLimiter.simple?.limit;
      const period = loginRateLimiter.simple?.period;
      if (!/^\d+$/.test(namespaceId) || !Number.isSafeInteger(Number(namespaceId)) || Number(namespaceId) < 1
        || !Number.isSafeInteger(limit) || limit < 1 || ![10, 60].includes(period)) {
        errors.push('Configure LOGIN_RATE_LIMITER with a positive namespace ID, request limit, and supported period.');
      }
    }
  }

  const database = config.d1_databases?.find((binding) => binding.binding === 'DB');
  if (!database) {
    errors.push('Add the verified My Budget PC D1 database as the DB binding in the selected Wrangler config.');
  } else {
    if (!database.database_name?.trim()) {
      errors.push('Set the verified D1 database name for the DB binding.');
    }
    if (!uuidPattern.test(database.database_id || '')) {
      errors.push('Set the verified Cloudflare D1 database UUID for the DB binding.');
    }
    if (!isPages && database.migrations_dir !== 'db/d1-migrations') {
      errors.push('Configure the Worker D1 migrations directory as db/d1-migrations.');
    }
  }

  if (!siteUrl && !preview) {
    errors.push('Set VITE_SITE_URL to the production site origin before building.');
  } else if (siteUrl) {
    try {
      const url = new URL(siteUrl);
      if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/'
        || url.search || url.hash || ['localhost', '127.0.0.1'].includes(url.hostname)) {
        errors.push('VITE_SITE_URL must be the production HTTPS origin only (no path, credentials, query, or fragment).');
      }
    } catch {
      errors.push('VITE_SITE_URL must be an absolute HTTPS origin.');
    }
  }

  if (demoCatalog?.trim().toLowerCase() === 'true' && !preview) {
    errors.push('VITE_DEMO_CATALOG must not enable demo data for a Cloudflare production deploy.');
  }

  return errors;
}

async function main(configPath = 'wrangler.jsonc') {
  let config;
  try {
    config = JSON.parse(await readFile(resolve(projectRoot, configPath), 'utf8'));
  } catch (error) {
    throw new Error(`Unable to read valid JSON from ${configPath}: ${error instanceof Error ? error.message : String(error)}`);
  }

  const migrationDirectory = resolve(projectRoot, 'db/d1-migrations');
  const migrationFiles = (await readdir(migrationDirectory))
    .filter((name) => /^\d+_[\w-]+\.sql$/.test(name))
    .sort();
  for (const requiredMigration of [
    '0001_normalized_storage.sql',
    '0002_catalog_import.sql',
    '0003_catalogue_publication_safety.sql',
  ]) {
    if (!migrationFiles.includes(requiredMigration)) {
      throw new Error(`Required D1 migration is missing: ${requiredMigration}.`);
    }
  }
  const [schema, catalogueSafety] = await Promise.all([
    readFile(resolve(migrationDirectory, '0001_normalized_storage.sql'), 'utf8'),
    readFile(resolve(migrationDirectory, '0003_catalogue_publication_safety.sql'), 'utf8'),
  ]);
  if (!schema.includes('CREATE TABLE products') || !schema.includes('CREATE TABLE inventory_units')
    || !catalogueSafety.includes("DEFAULT 'draft'") || !catalogueSafety.includes('price_verified')) {
    throw new Error('D1 migrations do not include the expected schema and catalogue safety controls.');
  }

  const preview = process.argv.includes('--preview');
  const errors = validateCloudflareLaunch(
    config,
    process.env.VITE_SITE_URL?.trim(),
    process.env.VITE_DEMO_CATALOG,
    preview,
  );
  if (errors.length) {
    console.error('Cloudflare deployment preflight failed:');
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
    return;
  }

  console.info(preview
    ? 'Temporary workers.dev preview preflight passed; VITE_SITE_URL and sitemap generation are optional.'
    : 'Cloudflare static deployment preflight passed.');
  console.info('Verify applied D1 migrations, Worker secrets, domain routing, backups, inventory, and production data before launch.');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const configPath = process.argv.slice(2).find((argument) => !argument.startsWith('--')) || 'wrangler.jsonc';
  await main(configPath);
}
