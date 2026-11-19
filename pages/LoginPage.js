class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.autofillDemoButton = page.getByRole('button', {
      name: /Autofill demo credentials/i,
    });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.signInHeading = page.getByRole('heading', { name: 'Sign in' });
    this.invalidCredentialsMessage = page.getByText(
      'Invalid email or password!',
    );
  }

  async goto() {
    await this.page.goto('/');
  }

  async autofillDemoCredentials() {
    await this.autofillDemoButton.click();
  }

  async fillCredentials(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submit() {
    await this.loginButton.click();
  }

  async loginWithDemoAccount() {
    await this.autofillDemoCredentials();
    await this.submit();
  }
}

module.exports = { LoginPage };
