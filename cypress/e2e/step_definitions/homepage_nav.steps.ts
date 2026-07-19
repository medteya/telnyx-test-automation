import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../page_objects/HomePage";
import data from "../../fixtures/testData.json";

When("I scroll to the {string} section", (sectionName: string) => {
  HomePage.scrollToSection(sectionName);
});

When("I click the {string} button", (linkText: string) => {
  HomePage.clickLink(linkText);
});

Then(
  "I should be redirected to the {string} product page",
  (_pageName: string) => {
    cy.url().should("include", data.urls.voiceAiAgents);
  },
);
