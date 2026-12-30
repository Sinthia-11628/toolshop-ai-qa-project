
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/home.page');

test('User can filter eco-friendly products', async ({ page }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  await homePage.navigate();

  const ecoFilter = page.getByRole('checkbox', {
    name: 'Show only eco-friendly products'
  });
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

  // Verify each filtered product displays the application's eco-friendly badge.
  for (let index = 0; index < filteredUrls.length; index += 1) {
    await expect(
      productCards.nth(index).locator('[data-test="eco-badge"]')
    ).toBeVisible();
  }
});
