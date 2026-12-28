
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/home.page');
const { API_BASE_URL } = require('../../src/fixtures/test-data');

test('@P1 @FR-PROD-02 @FR-PROD-06 @FR-PROD-07 @FR-PROD-08 User can view product details, update quantity and add product to cart', async ({ page, request }) => {
  test.setTimeout(90000);

  const productsResponse = await request.get(`${API_BASE_URL}/products?page=1`);
  expect(productsResponse.status()).toBe(200);

  const productsPage = await productsResponse.json();
  expect(Array.isArray(productsPage.data)).toBe(true);

  const availableProduct = productsPage.data.find(product => product.in_stock);
  expect(
    availableProduct,
    'The product list should contain an in-stock product'
  ).toBeTruthy();

  const homePage = new HomePage(page);
  await homePage.navigate();

  // Open an in-stock product from the current product list.
  const productCard = page.locator(
    `a[data-test="product-${availableProduct.id}"]`
  );
  await expect(productCard).toBeVisible({ timeout: 20000 });
  await productCard.click();

  // Product details locators.
  const productName = page.locator('[data-test="product-name"]');
  const unitPrice = page.locator('[data-test="unit-price"]');
  const description = page.locator('[data-test="product-description"]');
  const quantity = page.locator('[data-test="quantity"]');
  const increaseButton = page.locator('[data-test="increase-quantity"]');
  const decreaseButton = page.locator('[data-test="decrease-quantity"]');
  const addToCartButton = page.locator('[data-test="add-to-cart"]');
  const cartQuantity = page.locator('[data-test="cart-quantity"]');

  // Verify product information.
  await expect(productName).toBeVisible({ timeout: 20000 });
  await expect(unitPrice).toBeVisible();
  await expect(description).not.toBeEmpty();

  console.log('Product:', await productName.innerText());
  console.log('Unit price:', await unitPrice.innerText());

  // Verify initial quantity.
  await expect(quantity).toHaveValue('1');

  // Increase quantity.
  await increaseButton.click();
  await expect(quantity).toHaveValue('2');

  // Decrease quantity.
  await decreaseButton.click();
  await expect(quantity).toHaveValue('1');

  // Set quantity to 2.
  await increaseButton.click();
  await expect(quantity).toHaveValue('2');

  // Add product to cart.
  await addToCartButton.click();

  // Verify cart quantity.
  await expect(cartQuantity).toHaveText('2');

  console.log('Verified cart quantity:', await cartQuantity.innerText());
});
