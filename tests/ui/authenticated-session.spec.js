const { test, expect } = require('../../src/fixtures/test');
const fs = require('fs');
const { AUTH_STATE_PATH } = require('../../src/fixtures/auth-state');

const hasAuthenticatedState = fs.existsSync(AUTH_STATE_PATH);

test.describe('Authenticated session fixture', () => {
  test.skip(
    !hasAuthenticatedState,
    'Fresh account registration or login did not produce an authenticated session.'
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
