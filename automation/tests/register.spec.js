import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register.page.js';
import { captureEvidence } from '../utils/evidence.js';
import { publicTestUser, uniqueEmail } from '../utils/test-data.js';

const BASE_URL = process.env.TUTORIALSNINJA_BASE_URL || 'https://tutorialsninja.com/demo';

test.describe('TutorialsNinja Register portfolio', () => {
  test('Register happy path and account creation', async ({ page }) => {
    const register = new RegisterPage(page, BASE_URL);
    const user = { ...publicTestUser, email: uniqueEmail('register') };

    await register.open();
    await expect(register.newsletterNo).toBeChecked();
    await register.fillForm(user);
    await captureEvidence(page, '01-register-form-completed.png', [register.email, register.telephone]);
    await register.submit();

    await expect(
      page.getByRole('heading', { name: 'Your Account Has Been Created!' })
    ).toBeVisible({ timeout: 15000 });

    await captureEvidence(page, '02-register-account-created.png');
  });

  test('Register validation coverage', async ({ page }) => {
    const register = new RegisterPage(page, BASE_URL);

    await register.open();
    await register.submit();
    await expect(register.alert).toContainText('Privacy Policy');
    await expect(register.fieldErrors).not.toHaveCount(0);
    await captureEvidence(page, '03-register-required-fields.png');

    await register.open();
    await register.fillForm(
      { ...publicTestUser, email: uniqueEmail('mismatch') },
      { confirmPassword: 'DifferentPass456!' }
    );
    await register.submit();
    await expect(register.fieldErrors).toContainText('Password confirmation does not match password!');
    await captureEvidence(page, '04-register-password-mismatch.png', [register.email, register.telephone]);

    await register.open();
    await register.fillForm(
      { ...publicTestUser, email: uniqueEmail('privacy') },
      { acceptPrivacy: false }
    );
    await register.submit();
    await expect(register.alert).toContainText('Privacy Policy');
    await captureEvidence(page, '05-register-privacy-policy.png', [register.email, register.telephone]);

    await register.open();
    await register.fillForm({ ...publicTestUser, email: 'invalid-email' });
    const emailIsValid = await register.email.evaluate((element) => element.checkValidity());
    expect(emailIsValid).toBe(false);
    await captureEvidence(page, '06-register-invalid-email.png', [register.telephone]);

    const existingEmail = process.env.TUTORIALSNINJA_EXISTING_EMAIL;
    if (existingEmail) {
      await register.open();
      await register.fillForm({ ...publicTestUser, email: existingEmail });
      await register.submit();
      await expect(register.alert).toContainText('already registered');
      await captureEvidence(page, '07-register-duplicate-email.png', [register.email, register.telephone]);
    }
  });
});
