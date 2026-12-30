
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/home.page');
const { SearchPage } = require('../../src/pages/search.page');

test('@P1 @FR-CAT-06 User can search for a product', async ({ page }) => {
  test.setTimeout(90000);

  const homePage = new HomePage(page);
  const searchPage = new SearchPage(page);

  await homePage.navigate();
  await searchPage.searchProduct('hammer');

  await expect(searchPage.getResultsHeading()).toBeVisible({
    timeout: 30000
  });

  await expect.poll(
    async () => searchPage.getResults().count(),
    { timeout: 30000 }
  ).toBeGreaterThan(0);

  await expect(page.locator('body')).toContainText(/hammer/i);
});
