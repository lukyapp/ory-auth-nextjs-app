import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { isNextRedirectError } from './is-next-redirect-error.ts';

describe('isNextRedirectError', () => {
  it('returns true when the error message is NEXT_REDIRECT', () => {
    assert.equal(isNextRedirectError({ message: 'NEXT_REDIRECT' }), true);
  });

  it('returns true when the digest starts with NEXT_REDIRECT', () => {
    assert.equal(isNextRedirectError({ digest: 'NEXT_REDIRECT;replace;/dashboard' }), true);
  });

  it('returns false for non redirect errors', () => {
    assert.equal(isNextRedirectError(new Error('Boom')), false);
    assert.equal(isNextRedirectError(null), false);
    assert.equal(isNextRedirectError({ digest: 'SOMETHING_ELSE' }), false);
  });
});
