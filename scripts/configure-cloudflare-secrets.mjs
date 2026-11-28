import 'dotenv/config';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const wranglerBin = resolve(projectRoot, 'node_modules/wrangler/bin/wrangler.js');

export function generateAuthSecret() {
  return crypto.randomBytes(48).toString('base64url');
}

export function getSalesSecretAction({
  salesEmail = '',
  salesPassword = '',
  revokeSalesAccess = false,
} = {}) {
  if (revokeSalesAccess && (salesEmail || salesPassword)) {
    throw new Error('Do not provide sales credentials when --revoke-sales is used.');
  }
  if ((salesEmail && !salesPassword) || (!salesEmail && salesPassword)) {
    throw new Error('Both MBPC_SALES_EMAIL and MBPC_SALES_PASSWORD must be provided together if sales access is enabled.');
  }
  return revokeSalesAccess ? 'revoke' : salesEmail ? 'set' : 'keep';
}

/**
 * @param {{
 *   authSecret?: string;
 *   adminEmail?: string;
 *   adminPassword?: string;
 *   salesEmail?: string;
 *   salesPassword?: string;
 *   revokeSalesAccess?: boolean;
 * }} [inputs]
 */
export function validateSecretInputs({
  authSecret = '',
  adminEmail = '',
  adminPassword = '',
  salesEmail = '',
  salesPassword = '',
  revokeSalesAccess = false,
} = {}) {
  const errors = [];
  if (!authSecret || authSecret.length < 32) {
    errors.push('MBPC_AUTH_SECRET must be at least 32 characters long.');
  }
  if (!adminEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail.trim())) {
    errors.push('MBPC_ADMIN_EMAIL must be a valid email address.');
  }
  if (!adminPassword || adminPassword.length < 12) {
    errors.push('MBPC_ADMIN_PASSWORD must be at least 12 characters long.');
  }
  if (salesEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(salesEmail.trim())) {
    errors.push('MBPC_SALES_EMAIL must be a valid email address.');
  }
  if (salesPassword && salesPassword.length < 12) {
    errors.push('MBPC_SALES_PASSWORD must be at least 12 characters long.');
  }
  try {
    getSalesSecretAction({ salesEmail, salesPassword, revokeSalesAccess });
  } catch (error) {
    errors.push(error.message);
  }
  return errors;
}

export function putSecret(key, value) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, [wranglerBin, 'secret', 'put', key], {
      stdio: ['pipe', 'inherit', 'inherit'],
      cwd: projectRoot,
    });

    child.on('error', rejectPromise);
    child.on('close', (code) => {
      if (code === 0) resolvePromise();
      else rejectPromise(new Error(`Failed to set Cloudflare secret ${key} (exit code ${code}).`));
    });

    child.stdin.write(`${value}\n`);
    child.stdin.end();
  });
}

export function deleteSecret(key) {
  if (!input.isTTY || !output.isTTY || process.env.CI) {
    return Promise.reject(new Error('Sales-secret revocation requires an interactive terminal for Wrangler confirmation.'));
  }

  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, [wranglerBin, 'versions', 'secret', 'delete', key], {
      stdio: 'inherit',
      cwd: projectRoot,
    });

    child.on('error', rejectPromise);
    child.on('close', (code) => {
      if (code === 0) resolvePromise();
      else rejectPromise(new Error(`Failed to stage deletion of Cloudflare secret ${key} (exit code ${code}).`));
    });
  });
}

async function promptIfMissing(rl, label, currentValue) {
  if (currentValue) return currentValue;
  if (!input.isTTY) return '';
  const answer = await rl.question(`${label}: `);
  return answer.trim();
}

function promptSecret(label) {
  if (!input.isTTY || typeof input.setRawMode !== 'function') return Promise.resolve(null);

  return new Promise((resolvePromise, rejectPromise) => {
    const wasRaw = input.isRaw;
    const wasPaused = input.isPaused();
    let value = '';
    let finished = false;

    const cleanup = () => {
      input.removeListener('data', onData);
      input.removeListener('error', onError);
      input.setRawMode(wasRaw);
      input.setEncoding(null);
      if (wasPaused) input.pause();
      output.write('\n');
    };
    const finish = (result) => {
      if (finished) return;
      finished = true;
      cleanup();
      resolvePromise(result);
    };
    const onData = (chunk) => {
      for (const character of chunk) {
        if (character === '\r' || character === '\n') {
          finish(value);
          return;
        }
        if (character === '\u0003' || character === '\u0004') {
          finish(null);
          return;
        }
        if (character === '\u007f' || character === '\b') {
          value = Array.from(value).slice(0, -1).join('');
        } else if (character >= ' ') {
          value += character;
        }
      }
    };
    const onError = (error) => {
      if (finished) return;
      finished = true;
      cleanup();
      rejectPromise(error);
    };

    output.write(`${label}: `);
    input.setEncoding('utf8');
    input.setRawMode(true);
    input.on('data', onData);
    input.once('error', onError);
    input.resume();
  });
}

async function main() {
  console.info('Configuring Cloudflare Worker authentication secrets for My Budget PC...');

  const revokeSalesAccess = process.argv.includes('--revoke-sales');
  let salesEmail = process.env.MBPC_SALES_EMAIL?.trim() || '';
  let salesPassword = process.env.MBPC_SALES_PASSWORD || '';
  let salesAction;
  try {
    salesAction = getSalesSecretAction({
      salesEmail,
      salesPassword,
      revokeSalesAccess,
    });
  } catch (error) {
    console.error(`Validation failed: ${error.message}`);
    process.exitCode = 1;
    return;
  }
  if (salesAction === 'revoke') {
    await deleteSecret('MBPC_SALES_EMAIL');
    await deleteSecret('MBPC_SALES_PASSWORD');
    console.info('If Wrangler confirmed both deletions, deploy the created Worker version before considering sales access revoked.');
    return;
  }

  let authSecret = process.env.MBPC_AUTH_SECRET?.trim() || '';
  if (!authSecret) {
    authSecret = generateAuthSecret();
    console.info('Generated cryptographically secure MBPC_AUTH_SECRET.');
  }

  let adminEmail = process.env.MBPC_ADMIN_EMAIL?.trim() || '';
  let adminPassword = process.env.MBPC_ADMIN_PASSWORD || '';

  if (!adminEmail && input.isTTY) {
    const rl = readline.createInterface({ input, output });
    try {
      adminEmail = await promptIfMissing(rl, 'Enter MBPC_ADMIN_EMAIL', adminEmail);
    } finally {
      rl.close();
    }
  }

  if (!adminPassword && input.isTTY) {
    const password = await promptSecret('Enter MBPC_ADMIN_PASSWORD (min 12 chars)');
    if (password === null) {
      console.info('Secret entry cancelled.');
      return;
    }
    adminPassword = password;
  }

  const errors = validateSecretInputs({
    authSecret,
    adminEmail,
    adminPassword,
    salesEmail,
    salesPassword,
  });

  if (errors.length > 0) {
    console.error('Validation failed:');
    for (const error of errors) {
      console.error(`- ${error}`);
    }
    console.error('\nUsage: Pass via environment variables or run interactively in a TTY:');
    console.error('  $env:MBPC_ADMIN_EMAIL="admin@example.com"');
    console.error('  $env:MBPC_ADMIN_PASSWORD="min-12-character-password"');
    console.error('  npm run cloudflare:secrets\n');
    process.exitCode = 1;
    return;
  }

  console.info(`Uploading secrets to Cloudflare Worker (mybudgetpc)...`);
  await putSecret('MBPC_AUTH_SECRET', authSecret);
  await putSecret('MBPC_ADMIN_EMAIL', adminEmail);
  await putSecret('MBPC_ADMIN_PASSWORD', adminPassword);

  if (salesAction === 'set') {
    await putSecret('MBPC_SALES_EMAIL', salesEmail);
    await putSecret('MBPC_SALES_PASSWORD', salesPassword);
  } else {
    console.warn('Sales credentials were omitted; existing Worker sales secrets are unchanged. Use --revoke-sales to stage their removal.');
  }

  console.info('All authentication secrets successfully registered in Cloudflare.');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
