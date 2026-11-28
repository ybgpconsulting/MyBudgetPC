import assert from 'node:assert/strict';
import test from 'node:test';
import { createLoginRateLimiter } from '../server/loginRateLimiter';

test('login attempts are reserved synchronously before asynchronous checks', () => {
  const limiter = createLoginRateLimiter(5, 60_000);
  const results = Array.from({ length: 10 }, () => limiter.consume('192.0.2.1', 1_000));

  assert.equal(results.filter((result) => result.allowed).length, 5);
  assert.equal(results.filter((result) => !result.allowed).length, 5);
});

test('blocked attempts report remaining time and the limit resets after its window', () => {
  const limiter = createLoginRateLimiter(1, 10_000);

  assert.deepEqual(limiter.consume('192.0.2.2', 1_000), { allowed: true });
  assert.deepEqual(limiter.consume('192.0.2.2', 2_500), {
    allowed: false,
    retryAfterSeconds: 9,
  });
  assert.deepEqual(limiter.consume('192.0.2.2', 11_000), { allowed: true });
});

test('successful authentication clears the IP attempt window', () => {
  const limiter = createLoginRateLimiter(1, 10_000);
  limiter.consume('192.0.2.3', 1_000);
  limiter.reset('192.0.2.3');

  assert.deepEqual(limiter.consume('192.0.2.3', 2_000), { allowed: true });
});
