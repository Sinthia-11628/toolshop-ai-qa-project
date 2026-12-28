class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('[data-test="email"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-submit"]');
  }

  async navigate() {
    const currentPath = new URL(this.page.url()).pathname;

    // Avoid unnecessary navigation if already on the login page.
    if (currentPath !== '/auth/login') {
      await this.page.goto('/auth/login', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
      });
    }

    await this.emailInput.waitFor({
      state: 'visible',
      timeout: 60000
    });
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };