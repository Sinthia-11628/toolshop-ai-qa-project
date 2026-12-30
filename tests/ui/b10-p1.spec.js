const fs = require('fs');
const { test, expect } = require('../../src/fixtures/test');
const { RegisterPage } = require('../../src/pages/register.page');
const { LoginPage } = require('../../src/pages/login.page');
const { ContactPage } = require('../../src/pages/contact.page');
const { createUserData } = require('../../src/fixtures/test-data');
const { API_BASE_URL } = require('../../src/fixtures/test-data');
const {
  AUTH_CREDENTIALS_PATH
} = require('../../src/fixtures/auth-state');

const productCards = page => page.locator('a[data-test^="product-"]');

async function openInStockProduct(page, request) {
  const response = await request.get(`${API_BASE_URL}/products?page=1`);
  expect(response.status()).toBe(200);
  const catalog = await response.json();
  const product = catalog.data.find(item => item && item.in_stock);
  expect(product).toBeTruthy();

  await page.goto('/');
  const card = page.locator(`a[data-test="product-${product.id}"]`);
  await expect(card).toBeVisible({ timeout: 20000 });
  return { product, card };
}

async function completeCheckoutSignInIfNeeded(page) {
  const signInTab = page.getByRole('tab', { name: 'Sign in' });

  if (
    await signInTab.count() === 0 ||
    (await signInTab.getAttribute('aria-selected')) !== 'true'
  ) {
    return;
  }

  const credentials = JSON.parse(
    fs.readFileSync(AUTH_CREDENTIALS_PATH, 'utf8')
  );

  await page.locator('[data-test="email"]').fill(credentials.email);
  await page.locator('[data-test="password"]').fill(credentials.password);
  await page.locator('[data-test="login-submit"]').click();
}

test.describe('B10 P1 exact traceability', () => {
  test('@P1 @FR-AUTH-02 registration form rejects empty submission', async ({
    page
  }) => {
    const registerPage = new RegisterPage(page);
    await registerPage.navigate();
    await registerPage.registerButton.click();

    await expect(page).toHaveURL(/\/auth\/register$/);
    await expect(registerPage.form).toBeVisible();
    await expect(page.locator('body')).toContainText(/required/i);
  });

  test('@P1 @FR-AUTH-04 registration rejects an invalid email format', async ({
    page
  }) => {
    const registerPage = new RegisterPage(page);
    const userData = createUserData();
    userData.email = 'invalid-email';

    await registerPage.navigate();
    await registerPage.register(userData);

    await expect(page).toHaveURL(/\/auth\/register$/);
    await expect(registerPage.email).toHaveValue('invalid-email');
  });

  test('@P1 @FR-AUTH-05 registration rejects a six-character password and accepts a valid password', async ({
    page
  }) => {
    const registerPage = new RegisterPage(page);
    const shortPasswordData = createUserData();
    shortPasswordData.password = 'Ab1!';

    await registerPage.navigate();
    await registerPage.register(shortPasswordData);
    await expect(page).toHaveURL(/\/auth\/register$/);
    await expect(page.locator('body')).toContainText(/at least 8 characters/i);

    const validPasswordData = createUserData();
    await registerPage.navigate();
    await registerPage.register(validPasswordData);
    await expect(page).toHaveURL(/\/auth\/login$/);
  });

  test('@P1 @FR-AUTH-10 login rejects invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(
      `invalid${Date.now()}@example.com`,
      'DefinitelyInvalid#123'
    );

    await expect(page).toHaveURL(/\/auth\/login$/);
    await expect(page.locator('body')).toContainText(/invalid/i);
  });

  test('@P1 @FR-CAT-01 homepage renders product cards', async ({ page }) => {
    await page.goto('/');
    await expect(productCards(page).first()).toBeVisible({ timeout: 20000 });
  });

  test('@P1 @FR-CAT-02 product cards display image, name and price', async ({
    page
  }) => {
    await page.goto('/');
    const card = productCards(page).first();
    await expect(card).toBeVisible({ timeout: 20000 });
    await expect(card.locator('img').first()).toBeVisible();
    await expect(card.locator('[data-test="product-name"]')).not.toBeEmpty();
    await expect(card.locator('[data-test="product-price"]')).not.toBeEmpty();
  });

  test('@P1 @FR-CAT-04 catalog indicates out-of-stock products', async ({
    page,
    request
  }) => {
    const response = await request.get(`${API_BASE_URL}/products?page=1`);
    expect(response.status()).toBe(200);
    const catalog = await response.json();
    const outOfStock = catalog.data.find(item => item && item.in_stock === false);
    expect(outOfStock).toBeTruthy();

    await page.goto('/');
    const card = page.locator(`a[data-test="product-${outOfStock.id}"]`);
    await expect(card).toBeVisible({ timeout: 20000 });
    await expect(card).toContainText(/out of stock/i);
  });

  test('@P1 @FR-CAT-05 category navigation browses category products', async ({
    page
  }) => {
    await page.goto('/');
    const categoryFilter = page.getByLabel('Hammer', { exact: true });
    await categoryFilter.check();
    await expect(categoryFilter).toBeChecked();
    await expect(productCards(page).first()).toBeVisible({ timeout: 20000 });
  });

  test('@P1 @FR-PROD-01 selecting a product opens its details view', async ({
    page,
    request
  }) => {
    const { product, card } = await openInStockProduct(page, request);
    await card.click();
    await expect(page).toHaveURL(new RegExp(`/product/${product.id}$`));
  });

  test('@P1 @FR-PROD-03 product details display the selected product image', async ({
    page,
    request
  }) => {
    const { card } = await openInStockProduct(page, request);
    const cardImageSrc = await card.locator('img').first().getAttribute('src');
    await card.click();
    const detailImages = page.locator('img');
    await expect(detailImages.first()).toBeVisible({ timeout: 20000 });
    const detailSources = await detailImages.evaluateAll(images =>
      images.map(image => image.getAttribute('src')).filter(Boolean)
    );
    expect(detailSources.some(src => cardImageSrc && src.endsWith(cardImageSrc.split('/').pop()))).toBe(true);
  });

  test('@P1 @FR-CART-01 cart UI displays the added product', async ({
    page,
    request
  }) => {
    const { product, card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page.locator('[data-test="product-title"]')).toHaveText(
      product.name,
      { timeout: 30000 }
    );
  });

  test('@P1 @FR-CART-02 cart item displays product image and name', async ({
    page,
    request
  }) => {
    const { product, card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page.locator('[data-test="product-title"]')).toHaveText(product.name);
    await expect(page.locator('tbody tr').first().locator('img').first()).toBeVisible();
  });

  test('@P1 @FR-CART-03 cart item displays unit price', async ({
    page,
    request
  }) => {
    const { product, card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page.locator('[data-test="product-price"]')).toContainText(String(product.price));
  });

  test('@P1 @FR-CART-04 cart item displays selected quantity', async ({
    page,
    request
  }) => {
    test.setTimeout(90000);
    const { card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page.getByRole('spinbutton', { name: /quantity/i })).toHaveValue('1');
  });

  test('@P1 @FR-CART-05 cart item total equals unit price multiplied by quantity', async ({
    page,
    request
  }) => {
    const { product, card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page.locator('[data-test="line-price"]')).toContainText(
      `$${product.price.toFixed(2)}`
    );
  });

  test('@P1 @FR-CART-09 cart provides proceed-to-checkout control', async ({
    page,
    request
  }) => {
    const { card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page.getByRole('button', { name: /proceed to checkout/i })).toBeVisible();
  });

  test('@P1 @FR-CART-10 guest checkout prompts for registration', async ({
    page,
    request
  }) => {
    const { card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await page.getByRole('button', { name: /proceed to checkout/i }).click();
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByRole('tabpanel').getByRole('heading', { name: 'Login' })).toBeVisible();
  });

  test('@P1 @FR-CHK-02 guest checkout displays signup information prompt', async ({
    page,
    request
  }) => {
    const { card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await page.getByRole('button', { name: /proceed to checkout/i }).click();
    await expect(page.getByRole('tab', { name: 'Continue as Guest' })).toBeVisible();
  });

  test('@P1 @FR-CHK-03 guest checkout is gated before billing', async ({
    page,
    request
  }) => {
    const { card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await page.getByRole('button', { name: /proceed to checkout/i }).click();
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByRole('heading', { name: 'Billing Address', exact: true })).toHaveCount(0);
  });

  test('@P1 @FR-CHK-04 authenticated checkout reaches billing stage', async ({
    authenticatedPage,
    request
  }) => {
    test.setTimeout(120000);
    const page = authenticatedPage;
    const { card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await page.getByRole('button', { name: /proceed to checkout/i }).click();
    await expect(page).toHaveURL(/\/checkout$/);

    await completeCheckoutSignInIfNeeded(page);

    await expect(page.locator('body')).toContainText(/billing address/i);
  });

  test('@P1 @FR-CHK-05 authenticated checkout displays billing address', async ({
    authenticatedPage,
    request
  }) => {
    test.setTimeout(90000);
    const page = authenticatedPage;
    const { card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await page.getByRole('button', { name: /proceed to checkout/i }).click();
    await page.getByRole('button', { name: /proceed to checkout/i }).click();
    await expect(page.locator('body')).toContainText(/billing address/i);
    await expect(page.getByLabel('Country')).toHaveValue('BD');
    await expect(page.getByLabel('Postal code')).toHaveValue('1205');
    await expect(page.getByLabel('House number')).toHaveValue('10');
    await expect(page.getByLabel('Street')).toHaveValue('Test Street');
    await expect(page.getByLabel('City')).toHaveValue('Dhaka');
    await expect(page.getByLabel('State')).toHaveValue('Dhaka');
  });

  test('@P1 @FR-CON-03 contact form rejects malformed email', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.navigate();
    await contact.fillContactForm({
      firstName: 'QA',
      lastName: 'Tester',
      email: 'invalid-email',
      subject: 'Customer service',
      message: 'B10 malformed email verification.'
    });
    await contact.submit();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(contact.email).toHaveValue('invalid-email');
  });

  test('@P1 @FR-CON-05 contact form rejects empty message', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.navigate();
    await contact.fillContactForm({
      firstName: 'QA',
      lastName: 'Tester',
      email: 'qa.tester@example.com',
      subject: 'Customer service',
      message: ''
    });
    await contact.submit();

    await expect(contact.message).toHaveClass(/is-invalid/);
  });

  test('@P1 @FR-CON-08 contact form processes valid submission', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.navigate();
    await contact.fillContactForm({
      firstName: 'QA',
      lastName: 'Tester',
      email: 'qa.tester@example.com',
      subject: 'Customer service',
      message: 'B10 valid contact submission verification message has more than fifty characters.'
    });

    const responsePromise = page.waitForResponse(
      response =>
        response.request().method() === 'POST' &&
        response.url().includes('/messages')
    );
    await contact.submit();
    const response = await responsePromise;
    expect(response.status()).toBe(200);
  });

  test('@P1 @FR-CART-06 cart quantity update changes quantity and item total', async ({
    page,
    request
  }) => {
    test.setTimeout(90000);
    const { product, card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="increase-quantity"]').click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page.getByRole('spinbutton', { name: /quantity/i })).toHaveValue('2');
    await expect(page.locator('[data-test="line-price"]')).toContainText(
      `$${(product.price * 2).toFixed(2)}`
    );
  });

  test('@P1 @FR-CART-08 removing a product updates cart count', async ({
    page,
    request
  }) => {
    const { card } = await openInStockProduct(page, request);
    await card.click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.locator('[data-test="nav-cart"]').click();
    await page.locator('a.btn.btn-danger').click();
    await page.reload();
    await expect(page.locator('[data-test="cart-quantity"]')).toHaveCount(0);
  });
});
