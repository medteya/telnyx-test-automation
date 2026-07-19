Feature: Homepage Navigation

  Scenario: Verify clicking link redirects to Voice AI Agents
    Given I am on the homepage
    When I scroll to the "Transform workflows" section
    And I click the "EXPLORE OUR AI ASSISTANT" button
    Then I should be redirected to the "Voice AI Agents" product page