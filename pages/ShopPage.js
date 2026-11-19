class ShopPage {
  constructor(page) {
    this.page = page;
    this.electronicsLink = page.getByRole('link', {
      name: 'Shop Electronics',
    });
  }

  categoryLink(name) {
    return this.page.getByRole('link', { name });
  }

  async openElectronics() {
    await this.electronicsLink.click();
  }
}

module.exports = { ShopPage };
