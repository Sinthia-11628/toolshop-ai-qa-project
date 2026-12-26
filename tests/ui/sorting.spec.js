
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/home.page');
const { SearchPage } = require('../../src/pages/search.page');

const productCards = (page) =>
  page.locator('a[data-test^="product-"]');

async function getProductValues(page, selector, transform = value => value) {
  const cards = productCards(page);
  const count = await cards.count();
  const values = [];

  for (let i = 0; i < count; i++) {
    const text = await cards.nth(i).locator(selector).innerText();
    values.push(transform(text.trim()));
  }

  return values;
}

async function verifySorting(page, sortValue, selector, compare, transform) {
  const searchPage = new SearchPage(page);

  await searchPage.sortProducts(sortValue);

  await expect(page.locator('[data-test="sort"]'))
    .toHaveValue(sortValue);

  await expect.poll(async () => {
    const values = await getProductValues(page, selector, transform);

    return values.length > 0 &&
      values.every((value, index) =>
        index === 0 || compare(values[index - 1], value)
      );
  }, {
    timeout: 15000,
    message: `Products should be sorted using ${sortValue}`
  }).toBe(true);
}

test('Products are sorted by name in ascending order', async ({ page }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  const searchPage = new SearchPage(page);

  await homePage.navigate();

  const initialNames = await searchPage.getProductNames();

  await verifySorting(
    page,
    'name,asc',
    '[data-test="product-name"]',
    (a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }) <= 0
  );

  const sortedNames = await searchPage.getProductNames();

  expect(sortedNames.length).toBeGreaterThan(0);
  expect(sortedNames).not.toEqual(initialNames);
});

test('Products are sorted by name in descending order', async ({ page }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  await homePage.navigate();

  await verifySorting(
    page,
    'name,desc',
    '[data-test="product-name"]',
    (a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }) >= 0
  );
});

test('Products are sorted by price from high to low', async ({ page }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  await homePage.navigate();

  await verifySorting(
    page,
    'price,desc',
    '[data-test="product-price"]',
    (a, b) => a >= b,
    value => Number(value.replace(/[^0-9.]/g, ''))
  );
});

test('Products are sorted by price from low to high', async ({ page }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  await homePage.navigate();

  await verifySorting(
    page,
    'price,asc',
    '[data-test="product-price"]',
    (a, b) => a <= b,
    value => Number(value.replace(/[^0-9.]/g, ''))
  );
});

test('Products are sorted by CO2 rating from A to E', async ({ page }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  await homePage.navigate();

  await verifySorting(
    page,
    'co2_rating,asc',
    '[data-test="co2-rating-badge"] .co2-letter.active',
    (a, b) => a <= b
  );
});

test('Products are sorted by CO2 rating from E to A', async ({ page }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  await homePage.navigate();

  await verifySorting(
    page,
    'co2_rating,desc',
    '[data-test="co2-rating-badge"] .co2-letter.active',
    (a, b) => a >= b
  );
});
