
class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('/checkout');
  }

  async continueCheckout() {
    await this.page.getByRole('button', {
      name: /proceed|continue|checkout/i
    }).click();
  }

  async fillField(label, value) {
    await this.page.getByLabel(label).fill(value);
  }
}

module.exports = { CheckoutPage };
