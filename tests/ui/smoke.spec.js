
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/home.page');

test('Toolshop homepage loads', async ({ page }) => {
  test.setTimeout(60000);

  const homePage = new HomePage(page);

  await homePage.navigate();

  await expect(page).toHaveTitle(/toolshop|practice software testing/i);
  await expect(page.locator('body')).toBeVisible();
});
