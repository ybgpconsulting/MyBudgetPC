import { isIP } from 'node:net';

type PostgresTlsOptions = { rejectUnauthorized: true } | undefined;

const SSL_OVERRIDE_PARAMETERS = ['ssl', 'sslmode', 'sslnegotiation', 'uselibpqcompat'];

function isLocalHost(host: string): boolean {
  const normalized = host.toLowerCase().replace(/^\[|\]$/g, '');
  if (!normalized || normalized === 'localhost' || normalized.startsWith('/')) return true;
  if (normalized === '::1') return true;
  return isIP(normalized) === 4 && normalized.startsWith('127.');
}

export function getPostgresConnectionSecurity(
  connectionString: string,
  configuredSsl: string | undefined,
): { connectionString: string; ssl: PostgresTlsOptions } {
  const setting = configuredSsl?.trim().toLowerCase();
  if (setting && setting !== 'true' && setting !== 'false') {
    throw new Error('DATABASE_SSL must be set to true or false.');
  }

  if (connectionString.startsWith('/')) {
    if (setting === 'true') return { connectionString, ssl: { rejectUnauthorized: true } };
    return { connectionString, ssl: undefined };
  }

  let url: URL;
  try {
    url = new URL(connectionString);
  } catch {
    throw new Error('DATABASE_URL must be a PostgreSQL connection URI so its TLS policy can be checked.');
  }

  if (url.protocol !== 'postgres:' && url.protocol !== 'postgresql:') {
    throw new Error('DATABASE_URL must use the postgres or postgresql scheme.');
  }

  const host = url.searchParams.get('host') || url.hostname;
  const hosts = host ? host.split(',') : ['localhost'];
  const localDatabase = hosts.every(isLocalHost);
  if (setting === 'false' && !localDatabase) {
    throw new Error('DATABASE_SSL=false is only permitted for a local PostgreSQL connection.');
  }

  const ssl = setting === 'true' || (!setting && !localDatabase)
    ? { rejectUnauthorized: true as const }
    : undefined;

  for (const parameter of SSL_OVERRIDE_PARAMETERS) url.searchParams.delete(parameter);

  return { connectionString: url.toString(), ssl };
}
