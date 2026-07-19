import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Navbar from "../../page_objects/Navbar";
import data from "../../fixtures/testData.json";

When("I open the Pricing menu", () => {
  Navbar.openPricingMenu();
});

When("I select Voice AI pricing", () => {
  Navbar.selectVoiceAiPricing();
});

Then("I should be redirected to the Voice AI pricing URL", () => {
  Navbar.verifyUrl(data.urls.voiceAiPricing);
});
