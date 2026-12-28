const { test, expect } = require('@playwright/test');
const { API_BASE_URL } = require('../../src/fixtures/test-data');

const productCards = page => page.locator('a[data-test^="product-"]');

test('@P2 @FR-CAT-06 searching for an unmatched phrase shows no products', async ({
  page
}) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-test="search-query"]').fill('nonexistentproduct123');
  await page.locator('[data-test="search-submit"]').click();

  await expect(page.getByRole('heading', { name: /searched for:/i })).toBeVisible();
  await expect(productCards(page)).toHaveCount(0);
});

test('@P2 @FR-CAT-06 clearing search restores the catalog', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const searchInput = page.locator('[data-test="search-query"]');
  await searchInput.fill('hammer');
  await page.locator('[data-test="search-submit"]').click();
  await expect(productCards(page)).toHaveCount(6);

  await page.locator('[data-test="search-reset"]').click();

  await expect(searchInput).toHaveValue('');
  await expect(productCards(page).first()).toBeVisible();
});

test('@P2 @FR-CAT-14 selecting a category filter updates the catalog', async ({
  page
}) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const cards = productCards(page);
  await expect(cards.first()).toBeVisible();
  const initialProductIds = await cards.evaluateAll(elements =>
    elements.map(element => element.getAttribute('data-test'))
  );

  const categoryFilter = page.getByLabel('Hammer', { exact: true });
  await categoryFilter.check();
  await expect(categoryFilter).toBeChecked();
  await expect.poll(async () => cards.count(), { timeout: 20000 })
    .toBeGreaterThan(0);

  await expect.poll(async () =>
    cards.evaluateAll(elements =>
      elements.map(element => element.getAttribute('data-test'))
    )
  ).not.toEqual(initialProductIds);
});

test('@P2 @FR-CAT-01 catalog pagination displays a different product page', async ({
  page
}) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const cards = productCards(page);
  await expect(cards.first()).toBeVisible();
  const initialFirstProduct = await cards.first().getAttribute('data-test');

  await page.locator('[data-test="pagination-next"]').click();

  await expect.poll(async () => cards.first().getAttribute('data-test'), {
    timeout: 20000
  }).not.toBe(initialFirstProduct);
  await expect(cards.first()).toBeVisible();
});

test('@P1 @FR-PROD-02 product details identify the selected catalog product', async ({
  page,
  request
}) => {
  test.setTimeout(90000);

  const response = await request.get(`${API_BASE_URL}/products?page=1`);
  expect(response.status()).toBe(200);
  const catalog = await response.json();
  const product = catalog.data.find(item => item && item.in_stock);
  expect(product).toBeTruthy();

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator(`a[data-test="product-${product.id}"]`).click();

  await expect(page.locator('[data-test="product-name"]')).toHaveText(product.name);
});

test('@P1 @FR-CART-01 @FR-CHK-01 guest checkout stops at the sign-in prompt', async ({
  page,
  request
}) => {
  test.setTimeout(90000);

  const response = await request.get(`${API_BASE_URL}/products?page=1`);
  expect(response.status()).toBe(200);
  const catalog = await response.json();
  const product = catalog.data.find(item => item && item.in_stock);
  expect(product).toBeTruthy();

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator(`a[data-test="product-${product.id}"]`).click();
  await page.locator('[data-test="add-to-cart"]').click();
  await page.locator('[data-test="nav-cart"]').click();
  await expect(page.locator('[data-test="product-title"]')).toHaveText(product.name);

  await page.getByRole('button', { name: /proceed to checkout/i }).click();

  await expect(page).toHaveURL(/\/checkout$/);
  await expect(
    page.getByRole('tabpanel').getByRole('heading', { name: 'Login' })
  ).toBeVisible();
  await expect(
    page.getByRole('tab', { name: 'Continue as Guest' })
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Register your account' })
  ).toHaveAttribute('href', '/auth/register');
});
