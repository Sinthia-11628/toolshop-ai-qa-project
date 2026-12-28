
const { test, expect } = require('@playwright/test');
const { ContactPage } = require('../../src/pages/contact.page');

test.describe('Contact Form UI Tests', () => {
  test.describe.configure({ timeout: 90000 });

  test('@P1 @FR-CON-01 Contact form displays all required fields and subject options', async ({ page }) => {
    const contact = new ContactPage(page);

    await contact.navigate();

    await expect(contact.firstName).toBeVisible();
    await expect(contact.lastName).toBeVisible();
    await expect(contact.email).toBeVisible();
    await expect(contact.subject).toBeVisible();
    await expect(contact.message).toBeVisible();
    await expect(contact.attachment).toBeVisible();
    await expect(contact.submitButton).toBeVisible();

    const options = await contact.subject.locator('option').allTextContents();

    expect(options.map(option => option.trim())).toEqual([
      'Select a subject *',
      'Customer service',
      'Webmaster',
      'Return',
      'Payments',
      'Warranty',
      'Status of my order'
    ]);
  });

  
  test('@P1 @FR-CON-02 Empty contact form submission displays required validation messages', async ({ page }) => {
    const contact = new ContactPage(page);

    await contact.navigate();
    await contact.submit();

    await expect(contact.form).toHaveClass(/ng-submitted/);

    await expect(contact.firstName).toHaveClass(/is-invalid/);
    await expect(contact.lastName).toHaveClass(/is-invalid/);
    await expect(contact.email).toHaveClass(/is-invalid/);
    await expect(contact.subject).toHaveClass(/is-invalid/);
    await expect(contact.message).toHaveClass(/is-invalid/);

    const content = await contact.getPageContent();

    expect(content).toContain('First name is required');
    expect(content).toContain('Last name is required');
    expect(content).toContain('Email is required');
    expect(content).toContain('Subject is required');
    expect(content).toContain('Message is required');
  });


  test('Contact form email field uses email input type', async ({ page }) => {
    const contact = new ContactPage(page);

    await contact.navigate();

    await expect(contact.email).toHaveAttribute('type', 'email');
  });

  test('Attachment field accepts TXT files only', async ({ page }) => {
    const contact = new ContactPage(page);

    await contact.navigate();

    await expect(contact.attachment).toHaveAttribute('accept', '.txt');

    await expect(
      page.getByText(
        'Only files with the txt extension are allowed, and files must be 0kb.'
      )
    ).toBeVisible();
  });

});
