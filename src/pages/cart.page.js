
class CartPage {
  constructor(page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('/checkout');
  }

  async getCartItems() {
    return this.page.locator('app-cart-item');
  }

  async getCartCount() {
    return this.getCartItems().count();
  }

  async removeItem(index = 0) {
    const item = this.getCartItems().nth(index);
    await item.getByRole('button', { name: /remove/i }).click();
  }
}

module.exports = { CartPage };
