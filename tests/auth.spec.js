const { test, expect } = require('@playwright/test');
const { loginAsDemoUser } = require('./helpers/login');

test.describe('Demo account authentication', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('autofills the public demo credentials', async ({ page }) => {
    await page
      .getByRole('button', { name: /Autofill demo credentials/i })
      .click();

    await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue(
      'demo@demo.com',
    );
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue(
      'demo',
    );
  });

  test('logs in with the public demo account', async ({ page }) => {
    await loginAsDemoUser(page);

    await expect(
      page.getByRole('link', { name: 'Shop Electronics' }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cart' })).toContainText('0');
  });

  test('rejects invalid credentials', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email' }).fill(
      'wrong@example.com',
    );
    await page.getByRole('textbox', { name: 'Password' }).fill(
      'wrong-password',
    );
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    await expect(page.getByText('Invalid email or password!')).toBeVisible();
    await expect(page).not.toHaveURL(/\/shop\.php$/);
  });

  test('logs out and returns to the sign-in page', async ({ page }) => {
    await loginAsDemoUser(page);
    await page.getByRole('button', { name: 'Logout' }).click();

    await expect(page).toHaveURL(/\/index\.php$/);
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Login', exact: true }),
    ).toBeVisible();
  });

  test('protects checkout from unauthenticated users', async ({ page }) => {
    await page.goto('/checkout.php');

    await expect(page).toHaveURL(/\/index\.php$/);
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  });
});
