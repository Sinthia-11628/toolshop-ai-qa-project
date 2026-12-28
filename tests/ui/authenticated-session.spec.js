const { test, expect } = require('../../src/fixtures/test');
const fs = require('fs');
const { AUTH_STATE_PATH } = require('../../src/fixtures/auth-state');

const hasDedicatedAccount = Boolean(
  process.env.TEST_USER_EMAIL?.trim() && process.env.TEST_USER_PASSWORD
);
const hasAuthenticatedState = fs.existsSync(AUTH_STATE_PATH);

test.describe('Authenticated session fixture', () => {
  test.skip(
    !hasDedicatedAccount || !hasAuthenticatedState,
    hasDedicatedAccount
      ? 'The configured test account did not produce an authenticated session; check the authentication setup warning.'
      : 'Set TEST_USER_EMAIL and TEST_USER_PASSWORD in local .env to run this authenticated-session smoke test.'
  );

  test('reuses the one-time login state to open the account page', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.goto('/account', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await expect(authenticatedPage).toHaveURL(/\/account(?:\/|$)/, {
      timeout: 30000
    });
    await expect(authenticatedPage.locator('body')).not.toBeEmpty();
  });
});
