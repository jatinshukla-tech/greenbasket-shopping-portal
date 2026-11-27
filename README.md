# GreenBasket Shopping Portal

A simple static grocery-shopping website built with HTML, CSS and JavaScript for the GreenBasket DevOps assignment.

## Features
- Three pages: home, products and basket
- Add products and update quantities
- Basket persists between pages using browser localStorage
- Subtotal, 10% discount on orders of ₹500 or more, and final payable amount
- Four automated tests using Node.js built-in test runner
- GitHub Actions CI followed by GitHub Pages deployment

## Run locally
1. Install Node.js 20 or later.
2. Run `npm test` to run the automated tests.
3. Run `npm run check` to check JavaScript syntax.
4. Open `index.html` in a browser (or use the VS Code Live Server extension).

## GitHub Pages setup
1. Create a GitHub repository named `greenbasket-shopping-portal`.
2. Push this project to the `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open **Actions** and watch the GreenBasket CI-CD workflow.
6. When the workflow succeeds, open the deployment URL shown in the `github-pages` environment.

## Assignment sprint checklist
- Sprint 1: three pages, GitHub repository, file/syntax checks, first deployment.
- Sprint 2: add-to-cart, quantity validation, calculations, first three tests.
- Sprint 3: 10% discount from ₹500, fourth test, successful deployment, deliberate failure and recovery.

## Test cases
- TC-01: ₹120 × 2 = ₹240
- TC-02: ₹240 + ₹60 + ₹120 = ₹420
- TC-03: empty cart = ₹0
- TC-04: ₹600 less 10% = ₹540

This is a front-end demonstration only. It does not include a backend, database, login or payment processing.
