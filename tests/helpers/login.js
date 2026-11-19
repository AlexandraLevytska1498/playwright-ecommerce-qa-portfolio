const { expect } = require('@playwright/test');

async function loginAsDemoUser(page) {
  await page.goto('/');
  await page
    .getByRole('button', { name: /Autofill demo credentials/i })
    .click();
  await page.getByRole('button', { name: 'Login', exact: true }).click();

  await expect(page).toHaveURL(/\/shop\.php$/);
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
}

module.exports = { loginAsDemoUser };
