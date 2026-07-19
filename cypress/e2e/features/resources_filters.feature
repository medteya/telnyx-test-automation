Feature: Resources Page Filters

  Scenario Outline: Display no results message for incompatible filters
    Given I am on the resources page
    When I select "<product>" as the product filter
    And I select "<content>" as the content filter
    Then I should see the "No results" message

    Examples:
      | product | content         |
      | Video   | News and Events |