import assert from 'node:assert/strict';
import test from 'node:test';
import { getPostgresConnectionSecurity } from '../server/databaseTls';

test('local PostgreSQL connections keep TLS disabled by default', () => {
  const config = getPostgresConnectionSecurity(
    'postgresql://user:password@localhost:5432/my_budget_pc',
    undefined,
  );

  assert.equal(config.ssl, undefined);
});

test('remote PostgreSQL connections default to certificate-verified TLS', () => {
  const config = getPostgresConnectionSecurity(
    'postgresql://user:password@db.example.test:5432/my_budget_pc',
    undefined,
  );

  assert.deepEqual(config.ssl, { rejectUnauthorized: true });
});

test('remote PostgreSQL connections cannot opt out of TLS', () => {
  assert.throws(
    () => getPostgresConnectionSecurity(
      'postgresql://user:password@db.example.test:5432/my_budget_pc',
      'false',
    ),
    /only permitted for a local PostgreSQL connection/,
  );
});

test('host overrides cannot make a remote PostgreSQL connection appear local', () => {
  assert.throws(
    () => getPostgresConnectionSecurity(
      'postgresql://user:password@localhost:5432/my_budget_pc?host=db.example.test',
      'false',
    ),
    /only permitted for a local PostgreSQL connection/,
  );
});

test('URL options cannot override the verified TLS policy', () => {
  const config = getPostgresConnectionSecurity(
    'postgresql://user:password@db.example.test:5432/my_budget_pc?sslmode=no-verify&ssl=false',
    'true',
  );
  const url = new URL(config.connectionString);

  assert.equal(url.searchParams.has('sslmode'), false);
  assert.equal(url.searchParams.has('ssl'), false);
  assert.deepEqual(config.ssl, { rejectUnauthorized: true });
});

test('explicit TLS remains available for local PostgreSQL', () => {
  const config = getPostgresConnectionSecurity(
    'postgresql://user:password@localhost:5432/my_budget_pc',
    'true',
  );

  assert.deepEqual(config.ssl, { rejectUnauthorized: true });
});
