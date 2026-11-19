class ThankYouPage {
  constructor(page) {
    this.heading = page.getByRole('heading', {
      name: '🎉 Thank You for Your Order!',
    });
    this.successMessage = page.getByText(
      'Your order has been placed successfully.',
    );
    this.shopAgainLink = page.getByRole('link', { name: 'Shop Again' });
  }
}

module.exports = { ThankYouPage };
