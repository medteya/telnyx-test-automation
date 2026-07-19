import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ResourcesPage from "../../page_objects/ResourcesPage";
import data from "../../fixtures/testData.json";

When("I select {string} as the product filter", (product: string) => {
  ResourcesPage.selectProductFilter(product);
});

When("I select {string} as the content filter", (content: string) => {
  ResourcesPage.selectContentFilter(content);
});

Then('I should see the "No results" message', () => {
  ResourcesPage.verifyNoResultsMessage(data.noResultsText);
});
