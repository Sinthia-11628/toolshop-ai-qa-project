
class ContactPage {
  constructor(page) {
    this.page = page;

    this.form = page.locator('form').first();
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.email = page.locator('[data-test="email"]');
    this.subject = page.locator('[data-test="subject"]');
    this.message = page.locator('[data-test="message"]');
    this.attachment = page.locator('[data-test="attachment"]');
    this.submitButton = page.locator('[data-test="contact-submit"]');
  }

  async navigate() {
    await this.page.goto('/contact', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await this.form.waitFor({
      state: 'visible',
      timeout: 60000
    });
  }

  async fillContactForm(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.email.fill(data.email);
    await this.subject.selectOption({ label: data.subject });
    await this.message.fill(data.message);
  }

  async submit() {
    await this.submitButton.click();
  }

  async uploadAttachment(file) {
    await this.attachment.setInputFiles(file);
  }

  async getPageContent() {
    return this.page.locator('body').innerText();
  }
}

module.exports = { ContactPage };
