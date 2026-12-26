
class ProductPage {
  constructor(page) {
    this.page = page;
  }

  async openProduct(productUrl) {
    await this.page.goto(productUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async getProductTitle() {
    return await this.page.title();
  }
}

module.exports = { ProductPage };
