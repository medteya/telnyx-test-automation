import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import ContactPage from "../../page_objects/ContactPage";
import data from "../../fixtures/testData.json";

Given("I am on the contact us page", () => {
  ContactPage.visit();
});

When("I select {string} from the dropdown", (value: string) => {
  ContactPage.selectReason(value);
});

When("I click the Submit button", () => {
  ContactPage.clickSubmit();
});

Then("I should see the first name error message", () => {
  ContactPage.getFirstNameError()
    .should("be.visible")
    .and("have.text", data.contact.errorMessage);
});
