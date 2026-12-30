const fs = require('fs');
const { test: base, expect } = require('@playwright/test');
const { ApiClient } = require('../api/client');
const { LoginPage } = require('../pages/login.page');
const {
  AUTH_STATE_PATH,
  AUTH_CREDENTIALS_PATH
} = require('./auth-state');

const test = base.extend({
  authenticatedPage: async ({ browser }, use, testInfo) => {
    if (!fs.existsSync(AUTH_CREDENTIALS_PATH)) {
      throw new Error(
        'Authenticated test credentials are unavailable. Global setup must complete successfully.'
      );
    }

    const credentials = JSON.parse(
      fs.readFileSync(AUTH_CREDENTIALS_PATH, 'utf8')
    );

    const baseURL =
      testInfo.project.use.baseURL ||
      process.env.BASE_URL ||
      'https://practicesoftwaretesting.com';

    const contextOptions = { baseURL };

    if (fs.existsSync(AUTH_STATE_PATH)) {
      contextOptions.storageState = AUTH_STATE_PATH;
    }

    const context = await browser.newContext(contextOptions);

    try {
      const page = await context.newPage();

      // Verify the restored session in this browser engine. If the saved
      // Chromium state is not accepted by Firefox/WebKit, authenticate in
      // that browser context using the same fresh per-run account.
      await page.goto('/account', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
      });

      if (/\/auth\/login(?:\/|$)/.test(new URL(page.url()).pathname)) {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();

        const loginResponsePromise = page.waitForResponse(
          response =>
            response.url().includes('/users/login') &&
            response.request().method() === 'POST',
          { timeout: 60000 }
        );

        await loginPage.login(credentials.email, credentials.password);
        const loginResponse = await loginResponsePromise;

        if (loginResponse.status() !== 200) {
          throw new Error(
            `[authenticatedPage] Login failed in ${testInfo.project.name} with HTTP ${loginResponse.status()}.`
          );
        }

        await page.waitForURL(
          url =>
            url.pathname === '/account' ||
            url.pathname.startsWith('/account/'),
          { timeout: 60000 }
        );
      }

      if (!/\/account(?:\/|$)/.test(new URL(page.url()).pathname)) {
        throw new Error(
          `[authenticatedPage] Expected an authenticated account page in ${testInfo.project.name}, but reached ${page.url()}.`
        );
      }

      await use(page);
    } finally {
      await context.close();
    }
  },

  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  isolatedCart: async ({ apiClient }, use) => {
    const productsResponse = await apiClient.get('/products?page=1');
    if (productsResponse.status() !== 200) {
      throw new Error(
        `Unable to load products for isolated cart setup: HTTP ${productsResponse.status()}`
      );
    }

    const catalog = await productsResponse.json();
    const product = catalog.data.find(item => item && item.in_stock);
    if (!product) {
      throw new Error('No in-stock product is available for isolated cart setup.');
    }

    const createResponse = await apiClient.post('/carts');
    if (createResponse.status() !== 201) {
      throw new Error(
        `Unable to create isolated cart: HTTP ${createResponse.status()}`
      );
    }

    const cart = await createResponse.json();
    const cartId = cart.id;
    if (typeof cartId !== 'string' || cartId.length === 0) {
      throw new Error('Cart creation response did not contain a valid cart ID.');
    }

    try {
      const addResponse = await apiClient.post(
        `/carts/${encodeURIComponent(cartId)}`,
        { product_id: product.id, quantity: 1 }
      );
      if (addResponse.status() !== 200) {
        throw new Error(
          `Unable to add the test product to the isolated cart: HTTP ${addResponse.status()}`
        );
      }

      await use({ id: cartId, productId: product.id });
    } finally {
      const cleanupResponse = await apiClient.delete(
        `/carts/${encodeURIComponent(cartId)}`
      );
      if (cleanupResponse.status() !== 204) {
        throw new Error(
          `Unable to clean up isolated cart: HTTP ${cleanupResponse.status()}`
        );
      }
    }
  }
});

module.exports = { test, expect };
