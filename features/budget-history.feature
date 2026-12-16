Feature: Budget history
  As a sales team member
  I want to find generated budgets
  So that I can follow them up

  Background:
    Given these budgets exist:
      | name         | services | total | date       |
      | Ona Costa    | Web, SEO | 980   | 2026-01-10 |
      | Joan Farrés  | Ads, SEO | 700   | 2026-01-12 |

  Scenario: Budgets survive a reload
    When I reload the page
    Then I see 2 budgets

  Scenario: Search ignores case and accents
    When I search for "farres"
    Then I only see the budget of "Joan Farrés"

  Scenario: Search without results
    When I search for "Maria"
    Then I see a message saying there are no results

  Scenario Outline: Sort budgets
    When I sort by "<field>" in "<direction>" order
    Then the first budget is from "<first>"

    Examples:
      | field  | direction  | first       |
      | date   | descending | Joan Farrés |
      | amount | descending | Ona Costa   |
      | name   | ascending  | Joan Farrés |

  Scenario: Filter by service
    When I filter by "Web"
    Then I only see the budget of "Ona Costa"

  Scenario: Open the detail
    When I open the budget of "Ona Costa"
    Then I see its full detail
