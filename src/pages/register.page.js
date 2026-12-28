
class RegisterPage {
  constructor(page) {
    this.page = page;

    // Registration form
    this.form = page.locator('[data-test="register-form"]');

    // Personal information
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.dob = page.locator('[data-test="dob"]');
    // Backward-compatible alias used by existing specs.
    this.dateOfBirth = this.dob;

    // Address information
    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.street = page.locator('[data-test="street"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');

    // Contact and account information
    this.phone = page.locator('[data-test="phone"]');
    this.email = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');

    // Password guidance
    this.passwordHelp = page.locator('#passwordHelp');

    // Submit button
    this.registerButton = page.locator('[data-test="register-submit"]');
  }

  // Navigate to registration page
  async navigate() {
    await this.page.goto('/auth/register', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await this.form.waitFor({
      state: 'visible',
      timeout: 60000
    });
  }

  // Fill the complete registration form
  async fillRegistrationForm(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.dob.fill(data.dob);

    await this.country.selectOption({
      label: data.country
    });

    await this.postalCode.fill(data.postalCode);
    await this.houseNumber.fill(data.houseNumber);
    await this.street.fill(data.street);

    // Fill city and state after postal code
    // because postal-code lookup may populate address fields.
    await this.city.fill(data.city);
    await this.state.fill(data.state);

    await this.phone.fill(data.phone);
    await this.email.fill(data.email);
    await this.password.fill(data.password);
  }

  // Submit registration form
  async submit() {
    await this.registerButton.click();
  }

  // Complete registration workflow
  async register(data) {
    await this.fillRegistrationForm(data);
    await this.submit();
  }

  // Read registration page content
  async getPageContent() {
    return await this.page.locator('body').innerText();
  }
}

module.exports = { RegisterPage };
