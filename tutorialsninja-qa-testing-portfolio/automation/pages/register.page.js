import { expect } from '@playwright/test';

export class RegisterPage {
  constructor(page, baseUrl) {
    this.page = page;
    this.url = `${baseUrl}/index.php?route=account/register`;
    this.firstName = page.locator('#input-firstname');
    this.lastName = page.locator('#input-lastname');
    this.email = page.locator('#input-email');
    this.telephone = page.locator('#input-telephone');
    this.password = page.locator('#input-password');
    this.confirmPassword = page.locator('#input-confirm');
    this.newsletterNo = page.locator('input[name="newsletter"][value="0"]');
    this.privacyPolicy = page.locator('input[name="agree"]');
    this.continueButton = page.locator('input[type="submit"][value="Continue"]');
    this.alert = page.locator('.alert-danger');
    this.fieldErrors = page.locator('.text-danger');
  }

  async open() {
    await this.page.goto(this.url);
    await expect(this.page.getByRole('heading', { name: 'Register Account' })).toBeVisible();
  }

  async fillForm(data, options = {}) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.email.fill(data.email);
    await this.telephone.fill(data.telephone);
    await this.password.fill(data.password);
    await this.confirmPassword.fill(options.confirmPassword ?? data.password);

    if (options.acceptPrivacy !== false) {
      await this.privacyPolicy.check();
    }
  }

  async submit() {
    await this.continueButton.click();
  }
}
