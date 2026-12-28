const fs = require('fs');
const { test: base, expect } = require('@playwright/test');
const { ApiClient } = require('../api/client');
const { AUTH_STATE_PATH } = require('./auth-state');

const test = base.extend({
  authenticatedPage: async ({ browser }, use, testInfo) => {
    if (!fs.existsSync(AUTH_STATE_PATH)) {
      throw new Error(
        'Authenticated state is unavailable. Configure TEST_USER_EMAIL and TEST_USER_PASSWORD in .env.'
      );
    }

    const baseURL =
      testInfo.project.use.baseURL ||
      process.env.BASE_URL ||
      'https://practicesoftwaretesting.com';

    const context = await browser.newContext({
      baseURL,
      storageState: AUTH_STATE_PATH
    });

    try {
      await use(await context.newPage());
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
