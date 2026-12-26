
class HomePage {
  constructor(page) {
    this.page = page;
    this.homeUrl = '/';
  }

  async navigate() {
    await this.page.goto(this.homeUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }
}

module.exports = { HomePage };
