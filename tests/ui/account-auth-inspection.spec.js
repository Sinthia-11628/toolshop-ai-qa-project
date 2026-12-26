
const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../../src/pages/register.page');

const {
  syntheticRegistrationData
} = require('../../src/fixtures/test-data');

test.describe('Account Authentication Diagnostics', () => {

  test('Inspect registration API response and conflict message', async ({ page }) => {

    const registerPage = new RegisterPage(page);

    await registerPage.navigate();

    // Capture the registration API response
    const registrationResponsePromise = page.waitForResponse(
      response =>
        response.url().includes('/users/register') &&
        response.request().method() === 'POST',
      { timeout: 30000 }
    );

    await registerPage.register(syntheticRegistrationData);

    const response = await registrationResponsePromise;

    // Read response body
    let responseBody;

    try {
      responseBody = await response.json();
    } catch {
      responseBody = await response.text();
    }

    // Allow UI to display the server response
    await page.waitForTimeout(1500);

    console.log('\n========== REGISTRATION DIAGNOSTICS ==========');
    console.log('HTTP STATUS:', response.status());
    console.log('RESPONSE BODY:', JSON.stringify(responseBody, null, 2));
    console.log('CURRENT URL:', page.url());

    console.log(
      'VISIBLE PAGE CONTENT:',
      await page.locator('body').innerText()
    );

    console.log('==============================================');

    // Diagnostic test: do not assume registration success or failure.
    expect(response.status()).toBeGreaterThanOrEqual(200);
    expect(response.status()).toBeLessThan(500);
  });

});
