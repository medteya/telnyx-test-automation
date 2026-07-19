Feature: AI Widget Functionality

  Background:
    Given I am on the homepage

  Scenario: Verify the AI Widget displays the correct welcome message
    When I open the AI Widget
    Then the widget message should display the correct welcome message

  Scenario: Verify the AI Widget support link
    When I open the AI Widget
    Then the support link should be valid

  Scenario: Close the AI Widget
    When I open the AI Widget
    And I close the AI Widget
    Then the widget should be closed