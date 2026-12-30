const { test, expect } = require('@playwright/test');

const productCards = page => page.locator('a[data-test^="product-"]');

async function waitForCatalog(page) {
  await expect(productCards(page).first()).toBeVisible({
    timeout: 30000
  });
}

async function openFirstInStockProduct(page) {
  await page.goto('/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await waitForCatalog(page);

  const cards = productCards(page);
  const cardCount = await cards.count();

  for (let index = 0; index < cardCount; index += 1) {
    const card = cards.nth(index);
    const productName = (
      await card.locator('[data-test="product-name"]').innerText()
    ).trim();

    await card.click();

    const addToCartButton = page.locator('[data-test="add-to-cart"]');
    await expect(addToCartButton).toBeVisible({
      timeout: 20000
    });

    if (await addToCartButton.isEnabled()) {
      return productName;
    }

    // Return to the catalog and inspect the next visible product.
    await page.goto('/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
    await waitForCatalog(page);
  }

  throw new Error(
    'No in-stock product with an enabled Add to cart button was found on the first catalog page.'
  );
}

test('@P2 @FR-CAT-06 searching for an unmatched phrase shows no products', async ({
  page
}) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('[data-test="search-query"]')).toBeVisible({
    timeout: 20000
  });

  await page.locator('[data-test="search-query"]').fill('nonexistentproduct123');
  await page.locator('[data-test="search-submit"]').click();

  await expect(page.getByRole('heading', { name: /searched for:/i })).toBeVisible({
    timeout: 20000
  });
  await expect(productCards(page)).toHaveCount(0);
});

test('@P2 @FR-CAT-06 clearing search restores the catalog', async ({ page }) => {
  test.setTimeout(90000);

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await waitForCatalog(page);

  const searchInput = page.locator('[data-test="search-query"]');
  await searchInput.fill('hammer');
  await page.locator('[data-test="search-submit"]').click();

  await expect.poll(
    async () => productCards(page).count(),
    { timeout: 30000 }
  ).toBeGreaterThan(0);

  await page.locator('[data-test="search-reset"]').click();

  await expect(searchInput).toHaveValue('');
  await waitForCatalog(page);
});

test('@P2 @FR-CAT-14 selecting a category filter updates the catalog', async ({
  page
}) => {
  test.setTimeout(90000);

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await waitForCatalog(page);

  const cards = productCards(page);
  const initialProductIds = await cards.evaluateAll(elements =>
    elements.map(element => element.getAttribute('data-test'))
  );

  const categoryFilter = page.getByLabel('Hammer', { exact: true });
  await expect(categoryFilter).toBeVisible();
  await categoryFilter.check();
  await expect(categoryFilter).toBeChecked();

  await expect.poll(
    async () => cards.count(),
    { timeout: 30000 }
  ).toBeGreaterThan(0);

  await expect.poll(
    async () => cards.evaluateAll(elements =>
      elements.map(element => element.getAttribute('data-test'))
    ),
    { timeout: 30000 }
  ).not.toEqual(initialProductIds);
});

test('@P2 @FR-CAT-01 catalog pagination displays a different product page', async ({
  page
}) => {
  test.setTimeout(90000);

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await waitForCatalog(page);

  const cards = productCards(page);
  const initialFirstProduct = await cards.first().getAttribute('data-test');

  await page.locator('[data-test="pagination-next"]').click();

  await expect.poll(
    async () => cards.first().getAttribute('data-test'),
    { timeout: 30000 }
  ).not.toBe(initialFirstProduct);

  await expect(cards.first()).toBeVisible({ timeout: 20000 });
});

test('@P1 @FR-PROD-02 product details identify the selected catalog product', async ({
  page
}) => {
  test.setTimeout(90000);

  const selectedProductName = await openFirstInStockProduct(page);

  await expect(page.locator('[data-test="product-name"]')).toHaveText(
    selectedProductName,
    { timeout: 20000 }
  );
});

test('@P1 @FR-CART-01 @FR-CHK-01 guest checkout stops at the sign-in prompt', async ({
  page
}) => {
  test.setTimeout(90000);

  const selectedProductName = await openFirstInStockProduct(page);

  await page.locator('[data-test="add-to-cart"]').click();
  await expect(page.locator('[data-test="cart-quantity"]')).toHaveText('1', {
    timeout: 20000
  });

  await page.locator('[data-test="nav-cart"]').click();
  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.locator('[data-test="product-title"]')).toHaveText(
    selectedProductName
  );

  await page.getByRole('button', { name: /proceed to checkout/i }).click();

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
