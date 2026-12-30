
const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../../src/pages/register.page');

test.describe('Registration Validation Tests', () => {

  test('Registration form remains visible after empty submission', async ({ page }) => {
    test.setTimeout(60000);

    const registerPage = new RegisterPage(page);

    await registerPage.navigate();
    await registerPage.registerButton.click();

    await expect(registerPage.form).toBeVisible();
    await expect(registerPage.firstName).toBeVisible();
    await expect(registerPage.email).toBeVisible();
    await expect(registerPage.password).toBeVisible();

    await expect(page).toHaveURL(/\/auth\/register$/);
  });

  test('Registration fields expose required accessibility attributes', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.navigate();

    const requiredFields = [
      registerPage.firstName,
      registerPage.lastName,
      registerPage.dateOfBirth,
      registerPage.country,
      registerPage.postalCode,
      registerPage.houseNumber,
      registerPage.street,
      registerPage.city,
      registerPage.state,
      registerPage.phone,
      registerPage.email
    ];

    for (const field of requiredFields) {
      await expect(field).toHaveAttribute('aria-required', 'true');
    }
  });

  test('Registration password displays minimum length guidance', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.navigate();

    await registerPage.password.fill('Abc123');

    await expect(
      page.getByText(/at least 8 characters/i)
    ).toBeVisible();

    await registerPage.password.fill('Abc12345!');

    await expect(registerPage.passwordHelp).toBeVisible();
  });

  test('Registration email field accepts text input', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.navigate();

    // The observed registration email input uses type="text".
    await expect(registerPage.email).toHaveAttribute('type', 'text');

    // Verify that an invalid-looking email string can be entered.
    await registerPage.email.fill('invalid-email');

    await expect(registerPage.email).toHaveValue('invalid-email');

    // Verify that a valid-looking email string can also be entered.
    await registerPage.email.fill('qa.tester@example.com');

    await expect(registerPage.email).toHaveValue('qa.tester@example.com');
  });

});
