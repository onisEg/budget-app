Feature: Price calculation
  As a potential client
  I want to see the price of my selection
  So that I understand the cost

  Scenario: No services selected
    Given no service is selected
    Then the total is 0 €

  Scenario Outline: Services without configuration
    When I select "<services>"
    Then the total is <total> €

    Examples:
      | services | total |
      | SEO      | 300   |
      | Ads      | 400   |
      | SEO, Ads | 700   |

  Scenario Outline: Web service configuration
    Given I have selected the Web service
    When I set <pages> pages and <languages> languages
    Then the total is <total> €

    Examples:
      | pages | languages | total |
      | 1     | 1         | 560   |
      | 1     | 3         | 620   |
      | 4     | 2         | 680   |

  Scenario: All services combined
    Given I have selected SEO, Ads and Web
    When I set 1 pages and 1 languages
    Then the total is 1260 €

  Scenario: Deselecting a service
    Given I have selected SEO and Ads
    When I deselect SEO
    Then the total is 400 €

  Scenario: Pages cannot go below the minimum
    Given I have selected the Web service with 1 page
    When I try to remove a page
    Then the number of pages is still 1
