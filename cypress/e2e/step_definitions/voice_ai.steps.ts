import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import VoiceAiPage from "../../page_objects/VoiceAiPage";
import data from "../../fixtures/testData.json";

Given("I am on the Voice AI page", () => {
  VoiceAiPage.visit();
});

When("I select {string} from the language menu", (language: string) => {
  VoiceAiPage.selectLanguage(language);
});

Then("the page content should be updated to Spanish", () => {
  VoiceAiPage.bodyContent(data.spanishTranslation);
});
