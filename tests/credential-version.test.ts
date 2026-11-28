import assert from 'node:assert/strict';
import test from 'node:test';
import { credentialVersionMatches, getCredentialVersion } from '../server/utils/credentialVersion';

test('staff credential versions remain valid only while the stored password hash is unchanged', () => {
  const secret = 'test-secret-with-more-than-thirty-two-characters';
  const originalPasswordHash = 'scrypt$original-salt$original-digest';
  const version = getCredentialVersion(originalPasswordHash, secret);

  assert.equal(credentialVersionMatches(version, originalPasswordHash, secret), true);
  assert.equal(credentialVersionMatches(version, 'scrypt$rotated-salt$rotated-digest', secret), false);
  assert.equal(credentialVersionMatches(version, originalPasswordHash, `${secret}-rotated`), false);
  assert.equal(credentialVersionMatches('invalid', originalPasswordHash, secret), false);
});
