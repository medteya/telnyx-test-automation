import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HomePage from "../../page_objects/HomePage";

When("I select the AI model {string}", (model: string) => {
  HomePage.selectAIModel(model);
});

When("I send a message {string}", (message: string) => {
  HomePage.sendMessage(message);
});

Then("the message should be sent successfully", () => {
  HomePage.getMessages().should("contain", "Hello");
});

Then("the AI model should respond", () => {
  HomePage.getMessages().should("be.visible", { timeout: 10000 });
});

When("I send the following messages:", (table: any) => {
  table.raw().forEach((row: string[]) => {
    const message = row[0];

    HomePage.sendMessage(message);
    HomePage.waitForInputDisabled();
  });
});

Then("the chat history should display the full conversation", () => {
  HomePage.getMessages().should("have.length.at.least", 6, { timeout: 20000 });
});
