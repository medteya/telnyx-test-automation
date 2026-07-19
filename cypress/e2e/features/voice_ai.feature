Feature: Voice AI Localization

  Scenario: Switch page language to Spanish
    Given I am on the Voice AI page
    When I select "Spanish" from the language menu
    Then the page content should be updated to Spanish