import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import FooterPage from "../../page_objects/FooterPage";
import data from "../../fixtures/testData.json";

When("I scroll to the footer", () => {
  cy.scrollTo("bottom");
});

When("I click the {string} link", (linkText: string) => {
  FooterPage.clickFooterLink(linkText);
});

Then("the social link for {string} should be valid", (domain: string) => {
  const linkData = data.socialLinks.find((link) => link.domain === domain);
  if (!linkData) {
    throw new Error(`Could not find social link data for domain: ${domain}`);
  }
  FooterPage.getSocialLink(linkData.selector)
    .should("have.attr", "href")
    .and("include", domain);

  FooterPage.getSocialLink(linkData.selector)
    .should("have.attr", "target", "_blank")
    .and("have.attr", "rel")
    .and("contain", "noreferrer");
});

Then("I should be redirected to the AI Glossary page", () => {
  cy.url().should("eq", data.urls.aiGlossary);
});
