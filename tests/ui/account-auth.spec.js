const { test, expect } = require('@playwright/test');

const { createUserData } = require('../../src/fixtures/test-data');
const { RegisterPage } = require('../../src/pages/register.page');
const { LoginPage } = require('../../src/pages/login.page');

test.describe('Registration and Login Flow', () => {
  test('@P1 @FR-AUTH-01 @FR-AUTH-07 newly registered user can log in successfully', async ({ page }) => {
    test.setTimeout(60000);

    const userData = createUserData();

    const registerPage = new RegisterPage(page);
    const loginPage = new LoginPage(page);

    // Step 1: Open registration page
    await registerPage.navigate();

    // Step 2: Listen for registration API response
    const registrationResponsePromise = page.waitForResponse(response =>
      response.url().includes('/users/register') &&
      response.request().method() === 'POST'
    );

    // Step 3: Register a new user
    await registerPage.register(userData);

    const registrationResponse = await registrationResponsePromise;
    const registrationStatus = registrationResponse.status();

    console.log('Registration status:', registrationStatus);
    console.log('Test email:', userData.email);

    // Step 4: Verify successful registration
    expect(
      registrationStatus,
      'Registration API should return HTTP 201'
    ).toBe(201);

    // Step 5: Wait for the application's automatic redirect
    await page.waitForURL(/\/auth\/login/, {
      timeout: 30000
    });

    // Step 6: Wait for the login form to become available
    await loginPage.navigate();

    // Step 7: Login using the newly registered credentials
    await loginPage.login(userData.email, userData.password);

    // Step 8: Verify successful login
    await expect(page).toHaveURL(/\/account/, {
      timeout: 30000
    });

    // Step 9: Verify account name
    await expect(
      page.getByText('Test User', { exact: true })
    ).toBeVisible();

    console.log('Login successful.');
    console.log('Account page URL:', page.url());
  });
});