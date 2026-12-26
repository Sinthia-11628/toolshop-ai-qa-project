
class AccountPage {
  constructor(page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('/account');
  }

  async openSection(sectionName) {
    await this.page.getByText(sectionName, {
      exact: true
    }).click();
  }

  async getPageContent() {
    return this.page.locator('body').innerText();
  }
}

module.exports = { AccountPage };
