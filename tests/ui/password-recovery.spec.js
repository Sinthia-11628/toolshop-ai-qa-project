
const { test, expect } = require('@playwright/test');

test.describe('Password Recovery Tests', () => {

  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000);

    await page.goto('/auth/forgot-password', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await expect(
      page.getByRole('heading', { name: 'Forgot Password' })
    ).toBeVisible({ timeout: 20000 });
  });

  test('Forgot Password page displays the email field and submit control', async ({ page }) => {
    const emailInput = page.locator('[data-test="email"]');
    const submitButton = page.locator(
      '[data-test="forgot-password-submit"]'
    );

    await expect(emailInput).toBeVisible();
    await expect(emailInput).toHaveAttribute('type', 'email');
    await expect(emailInput).toHaveAttribute('placeholder', 'Your email');

    await expect(submitButton).toBeVisible();
    await expect(submitButton).toHaveValue('Set New Password');
  });

  test('Empty email submission keeps the recovery form visible', async ({ page }) => {
    const emailInput = page.locator('[data-test="email"]');
    const submitButton = page.locator(
      '[data-test="forgot-password-submit"]'
    );

    await expect(emailInput).toBeEmpty();

    await submitButton.click();

    await expect(emailInput).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/forgot-password$/);

    console.log(
      'Empty submission page content:',
      (await page.locator('body').innerText()).slice(0, 1500)
    );

    console.log(
      'Email aria-invalid:',
      await emailInput.getAttribute('aria-invalid')
    );
  });

  test('Invalid email format is rejected by browser email validation', async ({ page }) => {
    const emailInput = page.locator('[data-test="email"]');
    const submitButton = page.locator(
      '[data-test="forgot-password-submit"]'
    );

    await emailInput.fill('invalid-email');

    const validity = await emailInput.evaluate(element => ({
      valid: element.checkValidity(),
      typeMismatch: element.validity.typeMismatch
    }));

    expect(validity.valid).toBe(false);
    expect(validity.typeMismatch).toBe(true);

    await submitButton.click();

    await expect(emailInput).toHaveValue('invalid-email');
    await expect(page).toHaveURL(/\/auth\/forgot-password$/);

    console.log('Invalid email browser validity:', validity);

    console.log(
      'Invalid email page content:',
      (await page.locator('body').innerText()).slice(0, 1500)
    );
  });

  test('Email field accepts a syntactically valid email address', async ({ page }) => {
    const emailInput = page.locator('[data-test="email"]');

    await emailInput.fill('qa.tester@example.com');

    await expect(emailInput).toHaveValue('qa.tester@example.com');

    const validity = await emailInput.evaluate(
      element => element.checkValidity()
    );

    expect(validity).toBe(true);
  });

});
