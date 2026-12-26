
class SearchPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByRole('textbox', { name: /search/i });
    this.searchButton = page.getByRole('button', { name: /^search$/i });
    this.resultsHeading = page.getByRole('heading', {
      name: /searched for:/i
    });
    this.productLinks = page.locator('a[href^="/product/"]');
    this.sortDropdown = page.locator('[data-test="sort"]');
  }

  async searchProduct(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async sortProducts(sortValue) {
    await this.sortDropdown.selectOption(sortValue);
  }

  async getProductNames() {
    return (await this.page.locator('a[href^="/product/"] h5').allTextContents())
      .map(name => name.trim());
  }

  getResults() {
    return this.productLinks;
  }

  getResultsHeading() {
    return this.resultsHeading;
  }
}

module.exports = { SearchPage };
