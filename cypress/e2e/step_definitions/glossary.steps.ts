import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import GlossaryPage from "../../page_objects/GlossaryPage";
import data from "../../fixtures/testData.json";

Given("I am on the AI Glossary page", () => {
  GlossaryPage.visit();
});

When("I click the {string} article", (articleTitle: string) => {
  GlossaryPage.clickArticleCard(articleTitle);
});

Then(
  "I should be redirected to the {string} article page",
  (articleTitle: string) => {
    const articles = data.articles as any;
    const articleData = articles[articleTitle];
    if (!articleData) {
      throw new Error(`Data not found for article: ${articleTitle}`);
    }

    cy.url().should("include", articleData.url);
    cy.get("h1").should("contain", articleData.title);
  },
);
