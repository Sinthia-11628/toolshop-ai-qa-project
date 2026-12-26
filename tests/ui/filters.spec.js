
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/home.page');

test('User can filter eco-friendly products', async ({ page, request }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  await homePage.navigate();

  const ecoFilter = page.locator('[data-test="eco-friendly-filter"]');
  const productCards = page.locator('a[data-test^="product-"]');

  await expect(ecoFilter).toBeVisible();
  await expect(ecoFilter).not.toBeChecked();

  // Wait for the initial product list to load.
  await expect.poll(async () => {
    return await productCards.count();
  }, { timeout: 20000 }).toBeGreaterThan(0);

  const initialUrls = await productCards.evaluateAll(cards =>
    cards.map(card => card.getAttribute('href'))
  );

  console.log('Initial product count:', initialUrls.length);

  // Apply the eco-friendly filter.
  await ecoFilter.check();
  await expect(ecoFilter).toBeChecked();

  // Wait for the product list to update.
  await expect.poll(async () => {
    return await productCards.evaluateAll(cards =>
      cards.map(card => card.getAttribute('href'))
    );
  }, {
    timeout: 20000,
    message: 'Product list should update after applying the eco-friendly filter'
  }).not.toEqual(initialUrls);

  const filteredUrls = await productCards.evaluateAll(cards =>
    cards.map(card => card.getAttribute('href'))
  );

  expect(filteredUrls.length).toBeGreaterThan(0);

  console.log('Filtered product count:', filteredUrls.length);

  // Verify the API configuration exists.
  const apiBaseUrl = process.env.API_BASE_URL;
  expect(apiBaseUrl, 'API_BASE_URL must be configured in .env').toBeTruthy();

  const baseUrl = apiBaseUrl.replace(/\/$/, '');

  // Verify every displayed product using its API response.
  for (const productUrl of filteredUrls) {
    const productId = productUrl.split('/').pop();

    const response = await request.get(
      `${baseUrl}/products/${productId}`
    );

    expect(
      response.status(),
      `API request failed for product ${productId}`
    ).toBe(200);

    const product = await response.json();

    expect(
      product.is_eco_friendly,
      `Product ${product.name} should be eco-friendly`
    ).toBe(true);

    console.log(
      `Verified: ${product.name} | Eco-friendly: ${product.is_eco_friendly}`
    );
  }
});
