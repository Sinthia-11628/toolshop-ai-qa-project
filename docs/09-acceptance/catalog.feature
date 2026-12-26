Feature: Product catalog
  As a shopper
  I want to browse and refine the catalog
  So that I can find products

  @FR-CAT-01 @FR-CAT-02 @FR-CAT-03 @FR-CAT-04
  Scenario: Product cards show the available product information
    Given the homepage has loaded and the product listing is visible
    When I inspect the displayed product cards
    Then each card shows its available image, name and price
    And sustainability badges and out-of-stock labels appear where the product data indicates they apply

  @FR-CAT-05 @FR-CAT-14
  Scenario: Products can be browsed and filtered by category
    Given the product catalog is displayed
    When I choose a category from navigation and apply the corresponding category filter
    Then the selected category is identified
    And every displayed result belongs to that category

  @FR-CAT-06
  Scenario: Search returns products matching the search term
    Given the product catalog is displayed
    When I search for the term "hammer"
    Then the search heading identifies the term
    And the displayed results match the search term

  @FR-CAT-07 @FR-CAT-08
  Scenario: Product names can be sorted in either direction
    Given the catalog displays at least two products with names
    When I select name ascending and then name descending
    Then the displayed product names follow the selected alphabetical direction each time

  @FR-CAT-09 @FR-CAT-10
  Scenario: Product prices can be sorted in either direction
    Given the catalog displays at least two products with prices
    When I select price high-to-low and then low-to-high
    Then the displayed prices follow the selected order each time

  @FR-CAT-11 @FR-CAT-12
  Scenario: CO2 ratings can be sorted in either direction
    Given the catalog displays at least two products with CO2 ratings
    When I select rating A-to-E and then E-to-A
    Then the displayed ratings follow the selected direction each time

  @FR-CAT-13
  Scenario: Price range filter updates catalog results
    Given the catalog displays products with prices
    When I select a price range supported by the filter
    Then every displayed product price falls within the selected range

  @FR-CAT-15 @FR-CAT-16
  Scenario: Brand and sustainability filters update catalog results
    Given the catalog contains products with brand and sustainability attributes
    When I select a brand and a sustainability filter
    Then the displayed products match both selected criteria
