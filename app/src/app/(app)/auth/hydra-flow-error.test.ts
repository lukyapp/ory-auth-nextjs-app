import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { HydraFlowError, toErrorPageHref, toErrorResponse } from './hydra-flow-error.ts';

describe('toErrorPageHref', () => {
  it('returns an auth error page href for Hydra flow errors', () => {
    const error = new HydraFlowError('Login failed', {
      code: 'hydra_login_accept_failed',
      description: 'Unable to continue the login flow right now.',
      status: 500,
    });

    assert.equal(
      toErrorPageHref(error),
      '/error?error=hydra_login_accept_failed&error_description=Unable+to+continue+the+login+flow+right+now.',
    );
  });

  it('returns a generic auth error page href for unknown errors', () => {
    assert.equal(
      toErrorPageHref(new Error('Boom')),
      '/error?error=auth_flow_error&error_description=Authentication+flow+failed.+Please+try+again.',
    );
  });
});

describe('toErrorResponse', () => {
  it('returns the explicit Hydra status and code for Hydra flow errors', () => {
    const error = new HydraFlowError('Consent failed', {
      code: 'hydra_consent_accept_failed',
      description: 'Unable to continue the consent flow right now.',
      status: 400,
    });

    assert.deepEqual(toErrorResponse(error, 'fallback'), {
      body: {
        code: 'hydra_consent_accept_failed',
        error: 'Unable to continue the consent flow right now.',
      },
      status: 400,
    });
  });

  it('returns a generic 500 response for unknown errors', () => {
    assert.deepEqual(toErrorResponse(new Error('Unexpected failure'), 'fallback'), {
      body: {
        code: 'auth_flow_error',
        error: 'fallback',
      },
      status: 500,
    });
  });
});
