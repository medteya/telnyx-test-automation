Feature: Resources Page

  Scenario: User opens an article from the resources list
    Given I am on the resources page
    When I click on the first available article
    Then I should be navigated to the article detail page