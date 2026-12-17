Feature: Budget sharing
  As a potential client
  I want to share my budget
  So that others can review it

  Scenario: Copy the link
    Given I am viewing a budget
    When I press the share button
    Then the budget link is copied
    And I see a confirmation message

  Scenario: Open the link on another device
    Given I have received a valid budget link
    When I open it on a device that has no saved budgets
    Then I see the full budget

  Scenario: Open an invalid link
    When I open a damaged budget link
    Then I see an error message and a link to the home page
