Feature: Contact Us Form

  Scenario: Display error message when submitting contact form without first name
    Given I am on the contact us page
    When I select "Support" from the dropdown
    And I click the Submit button
    Then I should see the first name error message