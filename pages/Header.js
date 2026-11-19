class Header {
  constructor(page) {
    this.cartLink = page.getByRole('link', { name: 'Cart' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async openCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.logoutButton.click();
  }
}

module.exports = { Header };
