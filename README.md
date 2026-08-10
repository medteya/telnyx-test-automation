# Telnyx Test Automation Framework

## Summary of Repo

End-to-end test automation framework built using **WebdriverIO**, **TypeScript**, and the **Page Object Model (POM)** design pattern. It includes multi-browser support, cross-platform headless execution, automated CI/CD pipeline integration via GitHub Actions, and detailed Allure reporting.

## Requirements

- Node.js (v20 or higher recommended)
- npm (Node Package Manager)

## Steps to Install

1. Clone the repository to your local machine.
2. Open your terminal in the project root directory.
3. Run the following command to install all dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

## Steps to Launch

- To run tests with visible browser UI (defaults to Microsoft Edge, or replace with your preferred browser script):
  ```bash
  npm run test:edge
  ```
- To run tests in headless mode (defaults to Microsoft Edge, or replace with your preferred browser script):
  ```bash
  npm run test:edge:headless
  ```

## Steps to Generate Reports

Run your test suite (which automatically cleans old results and generates new ones via lifecycle hooks):

```bash
npm run test
```

Or generate the report manually from existing test results using:

```bash
npm run allure:open
```
