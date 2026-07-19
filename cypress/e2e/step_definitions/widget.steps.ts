import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Widget from "../../page_objects/Widget";
import data from "../../fixtures/testData.json";

When("I open the AI Widget", () => {
  Widget.open();
});

Then("the widget message should display the correct welcome message", () => {
  Widget.getWidgetMessage()
    .should("be.visible")
    .and("contain", data.widgetMessage);
});

Then("the support link should be valid", () => {
  Widget.verifySupportLink();
});

When("I close the AI Widget", () => {
  Widget.close();
});

Then("the widget should be closed", () => {
  Widget.verifyIsClosed();
});
