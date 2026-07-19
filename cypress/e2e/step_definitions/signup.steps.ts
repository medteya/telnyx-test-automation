import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import SignupPage from "../../page_objects/SignupPage";

Given("I am on the sign-up page", () => {
  SignupPage.visit();
});

Given("I have selected the Freemium tab", () => {
  SignupPage.clickFreemium();
});

When("I clear the email field", () => {
  SignupPage.clearEmail();
});

When("I click the Continue button", () => {
  SignupPage.clickContinue();
});

Then("I should see the error message {string}", (expectedMessage: string) => {
  SignupPage.verifyErrorMessage(expectedMessage);
});
