const fs = require('fs/promises');
const path = require('path');
const { chromium } = require('@playwright/test');
const { LoginPage } = require('../src/pages/login.page');
const { AUTH_STATE_PATH } = require('../src/fixtures/auth-state');

module.exports = async config => {
  // Never reuse a stale session from an earlier run.
  await fs.rm(AUTH_STATE_PATH, { force: true });

  const email = process.env.TEST_USER_EMAIL?.trim();
  const password = process.env.TEST_USER_PASSWORD;
  const hasEmail = Boolean(email);
  const hasPassword = Boolean(password);

  // Allow public/UI/API tests to run before the owner configures the account.
  // The authenticated-session smoke test is skipped in this state.
  if (!hasEmail && !hasPassword) {
    console.warn(
      '[auth setup] TEST_USER_EMAIL and TEST_USER_PASSWORD are blank. Authenticated-session test will be skipped; other tests may run.'
    );
    return;
  }

  // A partially configured account is a configuration error, not a skip.
  if (!hasEmail || !hasPassword) {
    throw new Error(
      '[auth setup] Configure BOTH TEST_USER_EMAIL and TEST_USER_PASSWORD in .env, or leave BOTH blank.'
    );
  }

  await fs.mkdir(path.dirname(AUTH_STATE_PATH), { recursive: true });

  const chromiumProject = config.projects.find(project => project.name === 'chromium');
  const baseURL =
    (chromiumProject && chromiumProject.use.baseURL) || config.use.baseURL;
  const browser = await chromium.launch();

  try {
    const context = await browser.newContext({ baseURL });

    try {
      const page = await context.newPage();
      const loginPage = new LoginPage(page);
      await loginPage.navigate();

      const loginResponsePromise = page.waitForResponse(
        response =>
          response.url().includes('/users/login') &&
          response.request().method() === 'POST',
        { timeout: 30000 }
      );

      await loginPage.login(email, password);
      const loginResponse = await loginResponsePromise;
      const status = loginResponse.status();

      if (status === 401) {
        console.warn(
          '[auth setup] Login was rejected with HTTP 401. The authenticated-session smoke test will be skipped; other tests may run. Check the dedicated synthetic account credentials in your local .env. Credentials are not printed.'
        );
        return;
      }

      if (status !== 200) {
        throw new Error(
          `[auth setup] Login returned unexpected HTTP ${status}; expected HTTP 200.`
        );
      }

      await page.waitForURL(
        url => url.pathname === '/account' || url.pathname.startsWith('/account/'),
        { timeout: 60000 }
      );

      await context.storageState({ path: AUTH_STATE_PATH });
      await fs.access(AUTH_STATE_PATH);
      console.log('[auth setup] Login succeeded; temporary storage state was created.');
    } finally {
      await context.close();
    }
  } finally {
    await browser.close();
  }
};
