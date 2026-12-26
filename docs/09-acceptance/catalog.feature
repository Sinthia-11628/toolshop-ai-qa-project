Feature: Product catalog
  As a shopper
  I want to browse and refine the catalog
  So that I can find products

  @FR-CAT-01 @FR-CAT-02 @FR-CAT-03 @FR-CAT-04
  Scenario: Product cards show the available product information
    Given the homepage product listing has loaded
    Then product cards show image, name and price
    And available sustainability badges and out-of-stock labels are shown where applicable

  @FR-CAT-05 @FR-CAT-14
  Scenario: Products can be browsed and filtered by category
    Given the product catalog is displayed
    When I choose a category from navigation and apply a category filter
    Then the selected category is shown and results belong to that category

  @FR-CAT-06
  Scenario: Search returns products matching the search term
    Given the product catalog is displayed
    When I search for "hammer"
    Then the heading identifies the search term and matching products are displayed

  @FR-CAT-07 @FR-CAT-08
  Scenario: Product names can be sorted in either direction
    Given products are displayed
    When I select name ascending and then name descending
    Then the product names are ordered alphabetically in the selected direction

  @FR-CAT-09 @FR-CAT-10
  Scenario: Product prices can be sorted in either direction
    Given products are displayed
    When I select price high-to-low and then low-to-high
    Then the prices follow the selected order

  @FR-CAT-11 @FR-CAT-12
  Scenario: CO2 ratings can be sorted in either direction
    Given products with CO2 ratings are displayed
    When I select rating A-to-E and then E-to-A
    Then the displayed ratings follow the selected direction

  @FR-CAT-13
  Scenario: Price range filter updates catalog results
    Given products are displayed
    When I select a price range
    Then the displayed products satisfy the selected range

  @FR-CAT-15 @FR-CAT-16
  Scenario: Brand and sustainability filters update catalog results
    Given products are displayed
    When I select a brand and a sustainability filter
    Then the displayed products match the selected criteria
