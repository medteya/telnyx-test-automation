Feature: AI Glossary Article Navigation

  Scenario: Verify clicking an article card loads the detailed page
    Given I am on the AI Glossary page
    When I click the "Mastering AI scalability for content efficiency" article
    Then I should be redirected to the "Mastering AI scalability for content efficiency" article page