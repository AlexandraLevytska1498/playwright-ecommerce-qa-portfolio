class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.billingAddressHeading = page.getByRole('heading', {
      name: 'Billing Address',
    });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name*' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name*' });
    this.emailInput = page.getByRole('textbox', { name: 'E-mail*' });
    this.mobileInput = page.getByRole('spinbutton', { name: 'Mobile No.*' });
    this.addressInput = page.getByRole('textbox', { name: 'Address*' });
    this.stateInput = page.getByRole('textbox', { name: 'State*' });
    this.cityInput = page.getByRole('textbox', { name: 'City*' });
    this.pinCodeInput = page.getByRole('spinbutton', { name: 'Pin Code*' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  totalHeading(amount) {
    return this.page.getByRole('heading', { name: `$${amount}` });
  }

  async fillBillingAddress(details) {
    await this.firstNameInput.fill(details.firstName);
    await this.lastNameInput.fill(details.lastName);
    await this.emailInput.fill(details.email);
    await this.mobileInput.fill(details.mobile);
    await this.addressInput.fill(details.address);
    await this.stateInput.fill(details.state);
    await this.cityInput.fill(details.city);
    await this.pinCodeInput.fill(details.pinCode);
  }

  async continueToConfirmation() {
    await this.continueButton.click();
  }
}

module.exports = { CheckoutPage };
