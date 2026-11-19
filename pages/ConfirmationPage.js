class ConfirmationPage {
  constructor(page) {
    this.page = page;
    this.confirmDetailsHeading = page.getByRole('heading', {
      name: 'CONFIRM DETAILS',
    });
    this.paymentHeading = page.getByRole('heading', { name: 'Payment' });
    this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
  }

  email(value) {
    return this.page.getByText(value, { exact: true });
  }

  totalHeading(amount) {
    return this.page.getByRole('heading', { name: `$${amount}` });
  }

  async placeOrder() {
    await this.placeOrderLink.click();
  }
}

module.exports = { ConfirmationPage };
