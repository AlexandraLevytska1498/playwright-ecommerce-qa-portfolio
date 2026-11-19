const { test, expect } = require('@playwright/test');
const { loginAsDemoUser } = require('./helpers/login');

async function addSamsungMobileToCart(page) {
  await page.getByRole('link', { name: 'Shop Electronics' }).click();
  await page
    .getByRole('button', { name: 'Add Samsung Mobile to cart' })
    .click();
}

async function fillBillingAddress(page) {
  await page.getByRole('textbox', { name: 'First Name*' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name*' }).fill('User');
  await page.getByRole('textbox', { name: 'E-mail*' }).fill(
    'test@example.com',
  );
  await page.getByRole('spinbutton', { name: 'Mobile No.*' }).fill(
    '5550001234',
  );
  await page.getByRole('textbox', { name: 'Address*' }).fill(
    '123 Test Street',
  );
  await page.getByRole('textbox', { name: 'State*' }).fill('Test State');
  await page.getByRole('textbox', { name: 'City*' }).fill('Test City');
  await page.getByRole('spinbutton', { name: 'Pin Code*' }).fill('12345');
}

test.describe('E-commerce shopping flow', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsDemoUser(page);
  });

  test('shows all four shopping categories', async ({ page }) => {
    for (const category of [
      'Shop Men Fashion',
      'Shop Women Fashion',
      'Shop Kids Fashion',
      'Shop Electronics',
    ]) {
      await expect(page.getByRole('link', { name: category })).toBeVisible();
    }
  });

  test('shows an empty cart before shopping', async ({ page }) => {
    const cartLink = page.getByRole('link', { name: 'Cart' });
    await expect(cartLink).toContainText('0');
    await cartLink.click();

    await expect(page.getByRole('heading', { name: 'Your Cart is Empty' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Total: $0' })).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Proceed To Checkout' }),
    ).toBeHidden();
  });

  test('opens the electronics catalogue', async ({ page }) => {
    await page.getByRole('link', { name: 'Shop Electronics' }).click();

    await expect(page).toHaveURL(/\/electronics\.php$/);
    await expect(page.getByText('25 products', { exact: true })).toBeVisible();
    await expect(
      page.getByRole('combobox', { name: 'Sort products' }),
    ).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Mobile' })).toBeVisible();
  });

  test('filters the electronics catalogue by Mobile', async ({ page }) => {
    await page.getByRole('link', { name: 'Shop Electronics' }).click();
    // The shop redraws this filter while it is being clicked, so bypass the
    // short animation and click the checkbox directly.
    await page
      .getByRole('checkbox', { name: 'Mobile' })
      .click({ force: true });

    await expect(page.getByText('5 products', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Samsung Mobile' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sony Mobile' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Samsung Laptop' })).toBeHidden();
  });

  test('adds Samsung Mobile to the cart', async ({ page }) => {
    await addSamsungMobileToCart(page);

    const cartLink = page.getByRole('link', { name: 'Cart' });
    await expect(cartLink).toContainText('1');
    await cartLink.click();

    await expect(page).toHaveURL(/\/cart\.php$/);
    await expect(page.getByTestId('cart-item-name-61')).toContainText(
      'Samsung Mobile',
    );
    await expect(page.getByRole('heading', { name: 'Total: $150' })).toBeVisible();
  });

  test('updates the total when product quantity increases', async ({ page }) => {
    await addSamsungMobileToCart(page);
    await page.getByRole('link', { name: 'Cart' }).click();

    const quantity = page.getByRole('spinbutton', {
      name: 'Quantity for Samsung Mobile',
    });

    await expect(quantity).toHaveValue('1');
    await expect(page.getByRole('heading', { name: 'Total: $150' })).toBeVisible();

    await quantity.press('ArrowUp');

    await expect(quantity).toHaveValue('2');
    await expect(page.getByRole('heading', { name: 'Total: $300' })).toBeVisible();
  });

  test('removes a product and returns the cart to empty', async ({ page }) => {
    await addSamsungMobileToCart(page);
    await page.getByRole('link', { name: 'Cart' }).click();
    await page
      .getByRole('button', { name: 'Remove Samsung Mobile from cart' })
      .click();

    await expect(page.getByRole('heading', { name: 'Your Cart is Empty' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Total: $0' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cart' })).toContainText('0');
  });

  test('opens checkout with the selected product', async ({ page }) => {
    await addSamsungMobileToCart(page);
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('link', { name: 'Proceed To Checkout' }).click();

    await expect(page).toHaveURL(/\/checkout\.php$/);
    await expect(
      page.getByRole('heading', { name: 'Billing Address' }),
    ).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'First Name*' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'E-mail*' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
    await expect(page.getByRole('heading', { name: '$150' })).toBeVisible();
  });

  test('completes a purchase with simulated demo payment', async ({ page }) => {
    await addSamsungMobileToCart(page);
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('link', { name: 'Proceed To Checkout' }).click();

    await fillBillingAddress(page);
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page).toHaveURL(/\/confirm\.php$/);
    await expect(
      page.getByRole('heading', { name: 'CONFIRM DETAILS' }),
    ).toBeVisible();
    await expect(page.getByText('test@example.com', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible();
    await expect(page.getByRole('heading', { name: '$150' })).toBeVisible();

    await page.getByRole('link', { name: 'Place Order' }).click();

    await expect(page).toHaveURL(/\/thanks\.php$/);
    await expect(
      page.getByRole('heading', { name: '🎉 Thank You for Your Order!' }),
    ).toBeVisible();
    await expect(
      page.getByText('Your order has been placed successfully.'),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Shop Again' })).toBeVisible();
  });
});
