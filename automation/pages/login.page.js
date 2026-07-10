import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page, baseUrl) {
    this.page = page;
    this.url = `${baseUrl}/index.php?route=account/login`;
    this.email = page.locator('#input-email');
    this.password = page.locator('#input-password');
    this.loginButton = page.locator('input[type="submit"][value="Login"]');
    this.alert = page.locator('.alert-danger');
    this.forgottenPassword = page.getByRole('link', { name: 'Forgotten Password' }).first();
    this.newCustomerContinue = page.locator('#content a.btn-primary').first();
  }

  async open() {
    await this.page.goto(this.url);
    await expect(this.page.getByRole('heading', { name: 'Returning Customer' })).toBeVisible();
  }

  async login(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
