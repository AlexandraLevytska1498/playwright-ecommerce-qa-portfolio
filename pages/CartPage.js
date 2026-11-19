class CartPage {
  constructor(page) {
    this.page = page;
    this.emptyCartHeading = page.getByRole('heading', {
      name: 'Your Cart is Empty',
    });
    this.checkoutLink = page.getByRole('link', {
      name: 'Proceed To Checkout',
    });
    this.samsungMobileName = page.getByTestId('cart-item-name-61');
    this.samsungMobileQuantity = page.getByRole('spinbutton', {
      name: 'Quantity for Samsung Mobile',
    });
    this.removeSamsungMobileButton = page.getByRole('button', {
      name: 'Remove Samsung Mobile from cart',
    });
  }

  totalHeading(amount) {
    return this.page.getByRole('heading', { name: `Total: $${amount}` });
  }

  async increaseSamsungMobileQuantity() {
    await this.samsungMobileQuantity.press('ArrowUp');
  }

  async removeSamsungMobile() {
    await this.removeSamsungMobileButton.click();
  }

  async openCheckout() {
    await this.checkoutLink.click();
  }
}

module.exports = { CartPage };
