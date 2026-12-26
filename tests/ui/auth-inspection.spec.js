
const { test } = require('@playwright/test');

test('Inspect login and registration forms', async ({ page }) => {
  test.setTimeout(90000);

  // Inspect Login Page
  await page.goto('/auth/login', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.locator('form').first().waitFor({
    state: 'visible',
    timeout: 20000
  });

  console.log('\n========== LOGIN PAGE ==========');
  console.log('URL:', page.url());
  console.log('BODY TEXT:\n', await page.locator('body').innerText());

  const loginInputs = await page.locator('form input').evaluateAll(inputs =>
    inputs.map(input => ({
      type: input.type,
      name: input.name,
      id: input.id,
      placeholder: input.placeholder,
      required: input.required,
      dataTest: input.getAttribute('data-test')
    }))
  );

  console.log('LOGIN INPUTS:', JSON.stringify(loginInputs, null, 2));

  const loginButtons = await page.locator('form button').allTextContents();
  console.log('LOGIN BUTTONS:', loginButtons);

  // Inspect Registration Page
  await page.goto('/auth/register', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.locator('form').first().waitFor({
    state: 'visible',
    timeout: 20000
  });

  console.log('\n========== REGISTRATION PAGE ==========');
  console.log('URL:', page.url());
  console.log('BODY TEXT:\n', await page.locator('body').innerText());

  const registerInputs = await page.locator('form input').evaluateAll(inputs =>
    inputs.map(input => ({
      type: input.type,
      name: input.name,
      id: input.id,
      placeholder: input.placeholder,
      required: input.required,
      minLength: input.minLength,
      dataTest: input.getAttribute('data-test')
    }))
  );

  console.log('REGISTRATION INPUTS:', JSON.stringify(registerInputs, null, 2));

  const registerButtons = await page.locator('form button').allTextContents();
  console.log('REGISTRATION BUTTONS:', registerButtons);

  const formHTML = await page.locator('form').first().evaluate(form => form.outerHTML);
  console.log('REGISTRATION FORM HTML:\n', formHTML);
});
