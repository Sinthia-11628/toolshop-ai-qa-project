const fs = require('fs/promises');
const path = require('path');
const { chromium } = require('@playwright/test');

const { RegisterPage } = require('../src/pages/register.page');
const { LoginPage } = require('../src/pages/login.page');
const { createUserData } = require('../src/fixtures/test-data');
const {
  AUTH_DIR,
  AUTH_STATE_PATH,
  AUTH_CREDENTIALS_PATH
} = require('../src/fixtures/auth-state');

module.exports = async config => {
  await fs.rm(AUTH_DIR, { recursive: true, force: true });
  await fs.mkdir(AUTH_DIR, { recursive: true });

  const chromiumProject = config.projects.find(
    project => project.name === 'chromium'
  );

  const baseURL =
    (chromiumProject && chromiumProject.use.baseURL) ||
    config.use.baseURL ||
    'https://practicesoftwaretesting.com';

  const browser = await chromium.launch();

  try {
    const context = await browser.newContext({ baseURL });

    try {
      const page = await context.newPage();
      const userData = createUserData();

      const registerPage = new RegisterPage(page);
      await registerPage.navigate();

      const registrationResponsePromise = page.waitForResponse(
        response =>
          response.url().includes('/users/register') &&
          response.request().method() === 'POST',
        { timeout: 60000 }
      );

      await registerPage.register(userData);
      const registrationResponse = await registrationResponsePromise;

      if (registrationResponse.status() !== 201) {
        throw new Error(
          `[auth setup] Fresh account registration failed with HTTP ${registrationResponse.status()}.`
        );
      }

      console.log('[auth setup] Fresh synthetic account registered successfully.');

      // Some Toolshop builds establish a session immediately after successful
      // registration. Do not force an already-authenticated user back to login.
      await page.waitForTimeout(1000);

      let currentPath = new URL(page.url()).pathname;
      const alreadyAuthenticated =
        currentPath === '/account' || currentPath.startsWith('/account/');

      if (!alreadyAuthenticated) {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();

        const loginResponsePromise = page.waitForResponse(
          response =>
            response.url().includes('/users/login') &&
            response.request().method() === 'POST',
          { timeout: 60000 }
        );

        await loginPage.login(userData.email, userData.password);
        const loginResponse = await loginResponsePromise;

        if (loginResponse.status() !== 200) {
          throw new Error(
            `[auth setup] Login with the newly registered account failed with HTTP ${loginResponse.status()}.`
          );
        }

        await page.waitForURL(
          url =>
            url.pathname === '/account' ||
            url.pathname.startsWith('/account/'),
          { timeout: 60000 }
        );
      } else {
        console.log(
          '[auth setup] Registration already established an authenticated account session; separate login skipped.'
        );
      }

      currentPath = new URL(page.url()).pathname;
      if (!(currentPath === '/account' || currentPath.startsWith('/account/'))) {
        const bodyText = (await page.locator('body').innerText().catch(() => ''))
          .replace(/\s+/g, ' ')
          .slice(0, 500);

        throw new Error(
          `[auth setup] Expected authenticated account page, reached ${page.url()}. Page text: ${bodyText}`
        );
      }

      await context.storageState({ path: AUTH_STATE_PATH });
      await fs.writeFile(
        AUTH_CREDENTIALS_PATH,
        JSON.stringify(
          { email: userData.email, password: userData.password },
          null,
          2
        ),
        { encoding: 'utf8', mode: 0o600 }
      );

      await fs.access(AUTH_STATE_PATH);
      await fs.access(AUTH_CREDENTIALS_PATH);

      console.log(
        '[auth setup] Authenticated state and per-run credentials saved.'
      );
    } finally {
      await context.close();
    }
  } finally {
    await browser.close();
  }
};
