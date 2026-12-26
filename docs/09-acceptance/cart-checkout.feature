Feature: Product details, cart and checkout
  As a shopper
  I want to inspect products, manage my cart and enter checkout
  So that I can review my intended purchase

  @FR-PROD-01 @FR-PROD-02 @FR-PROD-03 @FR-PROD-04 @FR-PROD-05
  Scenario: Product details show information for the selected product
    Given the catalog displays a selectable product with available details
    When I open that product's details page
    Then the page identifies the same product
    And its available name, image, price and description are displayed

  @FR-PROD-06 @FR-PROD-07 @FR-PROD-08
  Scenario: Adding a product with quantity one updates the cart count
    Given I am on a product details page and the cart count is recorded
    When I confirm the quantity selector is set to one and select Add to Cart
    Then the selected product is added to the cart
    And the cart count increases to reflect one added item

  @FR-PROD-06 @FR-PROD-07
  Scenario: Product quantity selector allows a shopper to choose a quantity before adding
    Given I am on a product details page with the quantity selector visible
    When I change the quantity from one to two and select Add to Cart
    Then the selected product is added with the chosen quantity
    And the cart displays the selected quantity for that product

  @FR-CART-01 @FR-CART-02 @FR-CART-03 @FR-CART-04 @FR-CART-05
  Scenario: Cart shows product details and calculated item total
    Given I have added a known product to my isolated test cart
    When I open the shopping cart
    Then the cart contains that product with its image, name, unit price and quantity
    And the item total equals the unit price multiplied by the displayed quantity

  @FR-CART-06
  Scenario: Cart quantity update changes item quantity and total
    Given a product with a quantity of one is in my isolated test cart
    When I change its quantity from one to two
    Then the displayed quantity is two
    And the item total is twice the unit price

  @FR-CART-07 @FR-CART-08
  Scenario: Removing a product updates the cart contents and count
    Given a product is present in my isolated test cart and the cart count is recorded
    When I remove that product
    Then the product is absent from the cart
    And the cart count reflects the updated cart contents

  @FR-CART-09 @FR-CART-10 @FR-CHK-01 @FR-CHK-02 @FR-CHK-03
  Scenario: Guest checkout directs the shopper to registration or sign in
    Given I am signed out and have a product in my isolated cart
    When I select Proceed to Checkout
    Then the registration or sign-in prompt is presented before checkout continues
    And no payment is submitted and no production order is placed

  @FR-CHK-04 @FR-CHK-05
  Scenario: Authenticated checkout shows the registered billing address
    Given I am authenticated with the dedicated synthetic test account and a registered billing address
    When I proceed from the cart to checkout
    Then the billing stage displays the account's registered billing address
    And the scenario stops before payment submission
