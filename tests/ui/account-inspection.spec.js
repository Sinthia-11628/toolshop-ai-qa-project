
const { test } = require('@playwright/test');
const { AccountPage } = require('../../src/pages/account.page');

test('Inspect account navigation and favourites functionality', async ({ page }) => {
  const account = new AccountPage(page);

  await page.goto('/auth/login');

  console.log('\nLOGIN PAGE URL:', page.url());

  console.log('\nLOGIN FORM:');
  console.log(await page.locator('body').innerText());

  console.log('\nLOGIN INPUTS:');
  console.log(await page.locator('input').evaluateAll(inputs =>
    inputs.map(input => ({
      type: input.type,
      placeholder: input.placeholder,
      dataTest: input.getAttribute('data-test')
    }))
  ));

  console.log('\nACCOUNT ACCESS CHECK:');

  await account.navigate();
  await page.waitForTimeout(1500);

  console.log('ACCOUNT URL:', page.url());
  console.log(await account.getPageContent());

  console.log('\nBUTTONS:');
  console.log(await page.locator('button, a').evaluateAll(elements =>
    elements.map(element => ({
      tag: element.tagName,
      text: element.innerText.trim(),
      dataTest: element.getAttribute('data-test'),
      href: element.getAttribute('href')
    })).filter(element => element.text || element.dataTest)
  ));
});
