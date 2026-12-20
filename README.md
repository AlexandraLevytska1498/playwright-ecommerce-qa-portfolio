# Playwright E-commerce QA Portfolio

An end-to-end QA automation portfolio project for the public QA Automation Labs
training shop. The suite demonstrates maintainable Playwright tests, critical
e-commerce coverage, and clear project documentation.

## Portfolio website

The project includes a responsive QA portfolio website in [`docs/`](docs/).
It presents the automation project together with two manual QA documentation
samples and is ready to be published with GitHub Pages.

**Live portfolio:** https://alexandralevytska1498.github.io/playwright-ecommerce-qa-portfolio/

## Automated test coverage

- autofill and login with the public demo account;
- rejection of invalid credentials;
- logout and checkout access protection;
- verification of the four shopping categories;
- navigation to the Electronics catalogue;
- filtering products by type;
- empty cart state;
- adding Samsung Mobile to the cart;
- changing product quantity and recalculating the total;
- removing a product from the cart;
- checking the cart product and total;
- opening the checkout form without placing an order;
- completing a full demo purchase with simulated payment and order confirmation.

## Project structure

```text
tests/                  Playwright specifications
tests/helpers/          Shared login helper
pages/                  Page Object Model classes
docs/                   Responsive portfolio website for GitHub Pages
output/pdf/             Manual QA case studies
playwright.config.js    Playwright configuration
```

## Tech stack

- Playwright Test
- JavaScript
- Page Object Model
- HTML report
- GitHub Pages-ready static portfolio

The project uses only the public demo account and fictional billing data. The
purchase test creates only a demo order. The site does not request card data or
process real money.

## Run all tests

```bash
npm test
```

## Run the tests in Playwright UI

```bash
npm run test:ui
```

## Open the HTML report

```bash
npm run test:report
```

## Demo data and safety

The project uses only the public demo account and fictional billing data. The
purchase scenario creates a demo order only. The training site does not request
card details or process real money.

## QA documentation samples

- [Manual QA — JPetStore cart and checkout](output/pdf/manual-qa-case-study-alexandra-levytska.pdf)
- [Jira plugin QA documentation sample](output/pdf/jira-plugin-qa-documentation-sample-alexandra-levytska.pdf)
