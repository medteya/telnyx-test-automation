import "cypress-mochawesome-reporter/register";

Cypress.on("uncaught:exception", () => {
  return false;
});

beforeEach(() => {
  cy.setCookie("telnyx_cookie_consent", "true");
});
