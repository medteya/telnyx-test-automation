Feature: Footer Functionality

  Background:
    Given I am on the homepage

  Scenario Outline: Verify social media links in the footer
    Then the social link for "<domain>" should be valid

    Examples:
      | domain        |
      | facebook.com  |
      | linkedin.com  |
      | x.com         |

  Scenario: Verify AI Glossary link in the footer
  When I scroll to the footer
  And I click the "AI Glossary" link
  Then I should be redirected to the AI Glossary page