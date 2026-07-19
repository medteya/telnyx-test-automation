Feature: Homepage Interactions

  Background:
    Given I am on the homepage

  Scenario: Chat: Select AI Model and Send
    When I select the AI model "Kimi K2.5"
    And I send a message "Hello"
    Then the message should be sent successfully
    And the AI model should respond

  Scenario: Chat: Multi-Message Flow
    When I send the following messages:
      | What is Telnyx?        |
      | How do I get started?  |
      | Where can I use your servises? |
    Then the chat history should display the full conversation