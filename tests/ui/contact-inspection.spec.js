
const { test } = require('@playwright/test');

test('Inspect contact form fields, validation and submission controls', async ({ page }) => {
  await page.goto('/contact', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await page.locator('form').first().waitFor({
    state: 'visible',
    timeout: 60000
  });

  const formDetails = await page.locator('form').evaluateAll(forms =>
    forms.map(form => ({
      action: form.getAttribute('action'),
      method: form.getAttribute('method'),
      className: form.className,

      fields: Array.from(
        form.querySelectorAll('input, textarea, select, button')
      ).map(field => ({
        tag: field.tagName,
        type: field.getAttribute('type'),
        name: field.getAttribute('name'),
        id: field.id,
        placeholder: field.getAttribute('placeholder'),
        dataTest: field.getAttribute('data-test'),
        required: field.required,
        disabled: field.disabled,
        ariaLabel: field.getAttribute('aria-label'),
        value: field.value
      })),

      labels: Array.from(form.querySelectorAll('label')).map(label => ({
        text: label.innerText.trim(),
        for: label.htmlFor
      })),

      subjectOptions: Array.from(
        form.querySelectorAll('select option')
      ).map(option => ({
        text: option.textContent.trim(),
        value: option.value
      }))
    }))
  );

  console.log('\nCONTACT FORM DETAILS:');
  console.log(JSON.stringify(formDetails, null, 2));

  const submitButton = page.locator(
    'form button[type="submit"], form input[type="submit"]'
  ).first();

  console.log('\nSUBMIT BUTTON COUNT:', await page.locator(
    'form button[type="submit"], form input[type="submit"]'
  ).count());

  if (await submitButton.count()) {
    await submitButton.click();

    await page.waitForTimeout(1000);

    console.log('\nAFTER EMPTY SUBMISSION:');
    console.log(await page.locator('body').innerText());

    console.log(
      '\nINVALID FIELDS:',
      await page.locator('form :invalid').count()
    );
  }

  console.log('\nCURRENT URL:', page.url());
});
