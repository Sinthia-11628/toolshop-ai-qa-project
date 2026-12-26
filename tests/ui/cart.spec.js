
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/home.page');

test('User can remove a product from cart and view empty cart state', async ({ page }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  await homePage.navigate();

  // Open the first product.
  const firstProduct = page.locator('a[data-test^="product-"]').first();
  await firstProduct.waitFor({ state: 'visible' });
  await firstProduct.click();

  // Get product details.
  const productName = page.locator('[data-test="product-name"]');
  const unitPrice = page.locator('[data-test="unit-price"]');

  await expect(productName).toBeVisible({ timeout: 20000 });

  const expectedName = (await productName.innerText()).trim();
  const expectedPriceText = (await unitPrice.innerText()).trim();
  const expectedPrice = Number(expectedPriceText.replace(/[^0-9.]/g, ''));
  const expectedPriceFormatted = `$${expectedPrice.toFixed(2)}`;

  expect(expectedPrice).toBeGreaterThan(0);

  // Add product to cart.
  await page.locator('[data-test="add-to-cart"]').click();

  const cartBadge = page.locator('[data-test="cart-quantity"]');
  await expect(cartBadge).toHaveText('1');

  // Navigate to cart.
  await page.locator('[data-test="nav-cart"]').click();
  await expect(page).toHaveURL(/\/checkout/);

  // Verify product and price.
  const cartProduct = page.locator('[data-test="product-title"]');
  const productPrice = page.locator('[data-test="product-price"]');
  const linePrice = page.locator('[data-test="line-price"]');
  const cartTotal = page.locator('[data-test="cart-total"]');

  await expect(cartProduct).toHaveText(expectedName);
  await expect(productPrice).toHaveText(expectedPriceFormatted);
  await expect(linePrice).toHaveText(expectedPriceFormatted);
  await expect(cartTotal).toHaveText(expectedPriceFormatted);

  console.log('Product added:', expectedName);
  console.log('Product price:', expectedPriceFormatted);
  console.log('Cart total before removal:', await cartTotal.innerText());

  // Remove product.
  const removeButton = page.locator('a.btn.btn-danger');
  await expect(removeButton).toBeVisible();
  await removeButton.click();

  // Verify product has been removed.
  await expect(cartProduct).toHaveCount(0);
  await expect(page.locator('tbody tr')).toHaveCount(0);

  await expect(page.locator('body')).toContainText(
  'The cart is empty. Nothing to display.'
);

  // Inspect the resulting empty cart state.
  const finalPageText = await page.locator('body').innerText();
  const remainingBadgeCount = await cartBadge.count();

  console.log('Product successfully removed.');
  console.log('Cart badge elements remaining:', remainingBadgeCount);
  console.log('Page content after removal:', finalPageText);
});
