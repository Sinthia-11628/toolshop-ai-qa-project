
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/home.page');
const { API_BASE_URL } = require('../../src/fixtures/test-data');

test('@P1 @FR-CART-07 @FR-CART-08 User can remove a product from cart and view empty cart state', async ({ page, request }) => {
  test.setTimeout(90000);

  const productsResponse = await request.get(`${API_BASE_URL}/products?page=1`);
  expect(productsResponse.status()).toBe(200);
  const productsPage = await productsResponse.json();
  const availableProduct = productsPage.data.find(product => product.in_stock);
  expect(
    availableProduct,
    'The product list should contain an in-stock product'
  ).toBeTruthy();

  const homePage = new HomePage(page);
  await homePage.navigate();

  const productCard = page.locator(
    `a[data-test="product-${availableProduct.id}"]`
  );
  await expect(productCard).toBeVisible({ timeout: 20000 });
  await productCard.click();

  const productName = availableProduct.name;
  const unitPriceText = (
    await page.locator('[data-test="unit-price"]').innerText()
  ).trim();
  const expectedPrice = Number(unitPriceText.replace(/[^0-9.]/g, ''));
  expect(expectedPrice).toBe(availableProduct.price);
  const expectedPriceFormatted = `$${expectedPrice.toFixed(2)}`;

  // Add the available product to cart.
  await page.locator('[data-test="add-to-cart"]').click();

  const cartBadge = page.locator('[data-test="cart-quantity"]');
  await expect(cartBadge).toHaveText('1', { timeout: 20000 });

  // Navigate to cart.
  await page.locator('[data-test="nav-cart"]').click();
  await expect(page).toHaveURL(/\/checkout/);

  // Verify product and price.
  const cartProduct = page.locator('[data-test="product-title"]');
  const productPrice = page.locator('[data-test="product-price"]');
  const linePrice = page.locator('[data-test="line-price"]');
  const cartTotal = page.locator('[data-test="cart-total"]');

  await expect(cartProduct).toHaveText(productName);
  await expect(productPrice).toHaveText(expectedPriceFormatted);
  await expect(linePrice).toHaveText(expectedPriceFormatted);
  await expect(cartTotal).toHaveText(expectedPriceFormatted);

  console.log('Product added:', productName);
  console.log('Product price:', expectedPriceFormatted);
  console.log('Cart total before removal:', await cartTotal.innerText());

  // Remove product.
  const removeButton = page.locator('a.btn.btn-danger');
  await expect(removeButton).toBeVisible();
  await removeButton.click();

  // Verify empty cart state.
  await expect(cartProduct).toHaveCount(0);
  await expect(page.locator('tbody tr')).toHaveCount(0);

  await expect(page.locator('body')).toContainText(
    'The cart is empty. Nothing to display.'
  );

  console.log('Product successfully removed.');
  console.log('Page content after removal:', await page.locator('body').innerText());
});
