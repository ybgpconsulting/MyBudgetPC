import { resolve, relative, sep } from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
import readXlsxFile from 'read-excel-file/node';

const args = process.argv.slice(2);
const workbookPath = args.find((argument) => !argument.startsWith('--'));
const writeMigrationIndex = args.indexOf('--write-migration');
const outputPath = writeMigrationIndex === -1 ? undefined : args[writeMigrationIndex + 1];

if (!workbookPath || (writeMigrationIndex !== -1 && !outputPath)) {
  throw new Error('Usage: node scripts/generate-catalog.mjs <catalog.xlsx> [--write-migration <db/d1-migrations/file.sql>]');
}

function sqlText(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function optionalText(value) {
  const text = String(value ?? '').trim();
  return text ? sqlText(text) : 'NULL';
}

function safeId(value) {
  return `catalog-${String(value).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

async function main() {
  const sheets = await readXlsxFile(resolve(workbookPath), { getSheets: true });
  const sheet = sheets.find((item) => item.sheet === 'Website Catalogue');
  if (!sheet?.data.length) throw new Error('Workbook must contain a non-empty "Website Catalogue" sheet.');

  const headers = sheet.data[0].map((header) => String(header ?? '').trim());
  const rows = sheet.data.slice(1).map((cells, index) => {
    const row = Object.fromEntries(headers.map((header, column) => [header, cells[column]]));
    return { rowNumber: index + 2, row };
  });
  const seenSkus = new Set();
  const seenIds = new Set();
  const accepted = [];
  const rejected = [];

  for (const { rowNumber, row } of rows) {
    const sku = String(row.SKU ?? '').trim();
    const brand = String(row.Brand ?? '').trim();
    const model = String(row.Model ?? '').trim();
    const category = String(row.Category || row['Product Type'] || '').trim();
    const id = safeId(sku);
    const problems = [];
    if (!sku) problems.push('SKU is required');
    if (!brand) problems.push('Brand is required');
    if (!model) problems.push('Model is required');
    if (!category) problems.push('Category is required');
    if (sku && seenSkus.has(sku.toLowerCase())) problems.push(`duplicate SKU "${sku}"`);
    if (sku && seenIds.has(id)) problems.push(`SKU "${sku}" collides with another normalized product ID`);

    const imageUrl = String(row.ImageUrl ?? '').trim();
    if (imageUrl && !/^(?:https?:\/\/|\/)/i.test(imageUrl)) {
      problems.push('ImageUrl must be an absolute HTTP(S) URL or a root-relative path');
    }

    if (problems.length) {
      rejected.push({ rowNumber, sku: sku || '(missing)', reason: problems.join('; ') });
      continue;
    }

    seenSkus.add(sku.toLowerCase());
    seenIds.add(id);
    accepted.push({
      id,
      sku,
      brand,
      model,
      category,
      storage: String(row.Storage ?? '').trim(),
      colour: String(row.Colour ?? '').trim(),
      screenSize: String(row.ScreenSize ?? '').trim(),
      ram: String(row.RAM ?? '').trim(),
      processor: String(row.Processor ?? '').trim(),
      imageUrl: imageUrl || '/product-placeholder.svg',
      rowNumber,
    });
  }

  console.info(`Preview: ${accepted.length} catalogue rows ready; ${rejected.length} rejected.`);
  for (const item of accepted) {
    console.info(`Row ${item.rowNumber}: ${item.sku} | ${item.brand} ${item.model} | draft, unverified, no inventory unit`);
  }
  for (const item of rejected) {
    console.error(`Rejected row ${item.rowNumber} (${item.sku}): ${item.reason}`);
  }

  if (!outputPath) {
    console.info('Dry run only. No files or database records were changed.');
    return;
  }

  const migrationDirectory = resolve('db', 'd1-migrations');
  const resolvedOutput = resolve(outputPath);
  const outputRelative = relative(migrationDirectory, resolvedOutput);
  if (outputRelative.startsWith(`..${sep}`) || outputRelative === '..' || !resolvedOutput.endsWith('.sql')) {
    throw new Error('Migration output must be a .sql file inside db/d1-migrations.');
  }

  const statements = ['-- Generated catalogue draft import. Review this file before applying migrations.'];
  for (const item of accepted) {
    const fields = [
      item.id,
      item.category,
      item.brand,
      item.model,
      item.storage || 'N/A',
      item.colour,
      item.screenSize,
      item.ram,
      item.processor,
    ];
    statements.push(`INSERT OR IGNORE INTO products (
  id, category, brand, model, storage, colour, screen_size, ram, processor,
  condition_grade, condition_description, price_inr, bill_available, price_drop, featured,
  stock_tag, in_box_json, key_features_json, publication_status, details_verified,
  price_verified, date_added, created_at, updated_at
) VALUES (
  ${sqlText(fields[0])}, ${sqlText(fields[1])}, ${sqlText(fields[2])}, ${sqlText(fields[3])},
  ${sqlText(fields[4])}, ${sqlText(fields[5])}, ${optionalText(fields[6])}, ${optionalText(fields[7])},
  ${optionalText(fields[8])}, 'Unverified', '', 0, 0, 0, 0, ${sqlText(item.sku)},
  '{}', '[]', 'draft', 0, 0, date('now'), datetime('now'), datetime('now')
);`);
    statements.push(`INSERT OR IGNORE INTO product_images (
  id, product_id, url, alt_text, sort_order, is_primary, created_at
) VALUES (
  ${sqlText(`${item.id}-img-1`)}, ${sqlText(item.id)}, ${sqlText(item.imageUrl)},
  'Illustrative or unverified supplied image; not confirmed as a photo of a specific unit.',
  0, 1, datetime('now')
);`);
  }

  await mkdir(migrationDirectory, { recursive: true });
  await writeFile(resolvedOutput, `${statements.join('\n\n')}\n`, { encoding: 'utf8', flag: 'wx' });
  console.info(`Wrote ${accepted.length} draft product records to ${resolvedOutput}. No inventory units or live data were created.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
