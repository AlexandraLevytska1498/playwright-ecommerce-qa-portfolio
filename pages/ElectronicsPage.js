class ElectronicsPage {
  constructor(page) {
    this.page = page;
    this.productCount = page.getByText('25 products', { exact: true });
    this.filteredProductCount = page.getByText('5 products', { exact: true });
    this.sortSelect = page.getByRole('combobox', { name: 'Sort products' });
    this.mobileFilter = page.getByRole('checkbox', { name: 'Mobile' });
    this.addSamsungMobileButton = page.getByRole('button', {
      name: 'Add Samsung Mobile to cart',
    });
  }

  productLink(name) {
    return this.page.getByRole('link', { name });
  }

  async filterByMobile() {
    // The shop redraws the filter while it is clicked.
    await this.mobileFilter.click({ force: true });
  }

  async addSamsungMobileToCart() {
    await this.addSamsungMobileButton.click();
  }
}

module.exports = { ElectronicsPage };
