import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ResourcesPage from "../../page_objects/ResourcesPage";

When("I click on the first available article", () => {
  ResourcesPage.clickFirstPopularArticle();
});

Then("I should be navigated to the article detail page", () => {
  ResourcesPage.verifyNavigatedToArticle();
});
