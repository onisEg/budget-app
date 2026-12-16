Feature: Budget request
  As a potential client
  I want to enter my details
  So that I receive a personalized budget

  Scenario: Valid request
    Given I have selected the SEO service
    When I submit a valid name, phone and email
    Then a budget with a unique ID is created
    And I see its date, client details, services, breakdown and total

  Scenario: No service selected
    Given no service is selected
    When I submit a valid name, phone and email
    Then no budget is created
    And I see a message asking me to select a service

  Scenario Outline: Invalid client details
    Given I have selected the SEO service
    When I submit the form with "<value>" as "<field>"
    Then no budget is created
    And I see an error next to "<field>"

    Examples:
      | field | value     |
      | name  |           |
      | phone | abc       |
      | email | ona.costa |
