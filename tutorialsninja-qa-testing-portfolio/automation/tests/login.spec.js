import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { captureEvidence } from '../utils/evidence.js';

const BASE_URL = process.env.TUTORIALSNINJA_BASE_URL || 'https://tutorialsninja.com/demo';
const EMAIL = process.env.TUTORIALSNINJA_EMAIL;
const PASSWORD = process.env.TUTORIALSNINJA_PASSWORD;

test.describe('TutorialsNinja Login portfolio', () => {
  test('Login happy path and logout protection', async ({ page }) => {
    test.skip(!EMAIL || !PASSWORD, 'Set TUTORIALSNINJA_EMAIL and TUTORIALSNINJA_PASSWORD in .env');

    const login = new LoginPage(page, BASE_URL);
    await login.open();
    await login.login(EMAIL, PASSWORD);

    await expect(page).toHaveURL(/route=account\/account/);
    await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();
    await captureEvidence(page, '08-login-success.png');

    const logoutLink = page.locator('a[href*="route=account/logout"]').first();
    await logoutLink.click();
    await expect(page.getByRole('heading', { name: 'Account Logout' })).toBeVisible();

    await page.goBack();
    await expect(page).not.toHaveURL(/route=account\/account/);
    await captureEvidence(page, '09-logout-back-protection.png');
  });

  test('Login validation, navigation and password masking', async ({ page }) => {
    const login = new LoginPage(page, BASE_URL);
    await login.open();

    await expect(login.email).toHaveAttribute('placeholder', 'E-Mail Address');
    await expect(login.password).toHaveAttribute('placeholder', 'Password');
    await expect(login.password).toHaveAttribute('type', 'password');
    await captureEvidence(page, '10-login-placeholders.png');

    await login.login('invalid.user@example.com', 'WrongPass123!');
    await expect(login.alert).toContainText(/Warning|No match/i);
    await captureEvidence(page, '11-login-invalid-credentials.png', [login.email]);

    await login.open();
    await login.forgottenPassword.click();
    await expect(page).toHaveURL(/route=account\/forgotten/);
    await expect(page.getByRole('heading', { name: 'Forgot Your Password?' })).toBeVisible();
    await captureEvidence(page, '12-forgotten-password.png');

    await login.open();
    await login.newCustomerContinue.click();
    await expect(page).toHaveURL(/route=account\/register/);
    await expect(page.getByRole('heading', { name: 'Register Account' })).toBeVisible();
    await captureEvidence(page, '13-new-customer-register-navigation.png');
  });
});
