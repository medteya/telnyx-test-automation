Feature: Freemium Sign-up

  Scenario: Display error on empty email
    Given I am on the sign-up page
    And I have selected the Freemium tab
    When I clear the email field
    And I click the Continue button
    Then I should see the error message "Please enter an email address."