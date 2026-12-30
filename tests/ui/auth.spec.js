
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../src/pages/login.page');
const { RegisterPage } = require('../../src/pages/register.page');

test.describe('Authentication UI Tests', () => {
  test.beforeEach(() => {
    test.setTimeout(60000);
  });

  test('@P1 @FR-AUTH-07 Login page displays all required controls', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    await expect(
      page.getByText('Not yet an account? Register your account')
    ).toBeVisible();

    await expect(
      page.getByText('Forgot your Password?')
    ).toBeVisible();
  });

  test('@P1 @FR-AUTH-01 Registration page displays required form fields', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.navigate();

    await expect(registerPage.form).toBeVisible();

    await expect(registerPage.firstName).toBeVisible();
    await expect(registerPage.lastName).toBeVisible();
    await expect(registerPage.dateOfBirth).toBeVisible();
    await expect(registerPage.country).toBeVisible();
    await expect(registerPage.postalCode).toBeVisible();
    await expect(registerPage.houseNumber).toBeVisible();
    await expect(registerPage.street).toBeVisible();
    await expect(registerPage.city).toBeVisible();
    await expect(registerPage.state).toBeVisible();
    await expect(registerPage.phone).toBeVisible();
    await expect(registerPage.email).toBeVisible();
    await expect(registerPage.password).toBeVisible();
    await expect(registerPage.registerButton).toBeVisible();
  });

  test('Country dropdown contains Bangladesh', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.navigate();

    const bangladeshOption = registerPage.country.locator(
      'option[value="BD"]'
    );

    await expect(bangladeshOption).toHaveCount(1);
    await expect(bangladeshOption).toHaveText('Bangladesh');
  });

  test('@P1 @FR-AUTH-05 Registration page displays password requirements', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.navigate();

    await expect(registerPage.password).toBeVisible();

    await registerPage.password.fill('abc123');

    await expect(
      page.getByText(/at least 8 characters/i)
    ).toBeVisible();

    await registerPage.password.fill('Abc12345!');

    await expect(registerPage.passwordHelp).toBeVisible();
  });

  test('@P1 @FR-AUTH-08 Login form shows validation for empty submission', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.loginButton.click();

    await expect(
      page.getByText('Email is required', { exact: true })
    ).toBeVisible();

    await expect(
      page.getByText('Password is required', { exact: true })
    ).toBeVisible();

    await expect(page).toHaveURL(/\/auth\/login$/);
  });

  test('@P1 @FR-AUTH-09 Login form rejects invalid email format', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.emailInput.fill('invalid-email');
    await loginPage.passwordInput.fill('SomePassword123!');
    await loginPage.loginButton.click();

    await expect(
      page.getByText('Email format is invalid', { exact: true })
    ).toBeVisible();

    await expect(page).toHaveURL(/\/auth\/login$/);
  });

});
