# Telnyx Test Automation Suite

## Summary

This repository contains an automated end-to-end testing suite for the Telnyx website. The framework is built using Cypress, TypeScript, and Cucumber (Gherkin), implementing the Page Object Model (POM) for maximum maintainability and readability.

## Requirements

- Node.js (v20 or higher recommended)
- npm

## Steps to Install

1. Clone the repository to your local machine.
2. Open your terminal in the project root directory.
3. Run the following command to install all dependencies:
   ```bash
   npm install
   ```

## Steps to Launch

1. To open the Cypress Test Runner (for interactive testing):
   ```bash
   npm run cy:open
   ```
2. To run all feature files in headless mode:
   ```bash
   npm run cy:run:headless
   ```

## Steps to Generate Reports

This project uses `cypress-mochawesome-reporter` to generate detailed test reports.

1. Run the report generation script:
   ```bash
   npm run cy:run:report
   ```
2. Once the execution completes, the report will be available in the `/cypress/reports` directory. Open `index.html` in your browser to view the results.
