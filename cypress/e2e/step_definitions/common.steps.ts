import { Given } from "@badeball/cypress-cucumber-preprocessor";
import ResourcesPage from "../../page_objects/ResourcesPage";
import HomePage from "../../page_objects/HomePage";

Given("I am on the resources page", () => {
  ResourcesPage.visit();
});

Given("I am on the homepage", () => {
  HomePage.visit();
});
