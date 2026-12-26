
const { test } = require('@playwright/test');
const { ContactPage } = require('../../src/pages/contact.page');

test('Inspect contact attachment validation messages', async ({ page }) => {
  const contactPage = new ContactPage(page);

  await contactPage.navigate();

  await contactPage.uploadAttachment({
    name: 'non-empty.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('This file is not empty.')
  });

  await page.waitForTimeout(1000);

  console.log('\nNON-EMPTY TXT:');
  console.log(await contactPage.getPageContent());

  await contactPage.uploadAttachment({
    name: 'document.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.4 test')
  });

  await page.waitForTimeout(1000);

  console.log('\nPDF ATTACHMENT:');
  console.log(await contactPage.getPageContent());

  console.log(
    '\nFILE INPUT ACCEPT:',
    await contactPage.attachment.getAttribute('accept')
  );
});
