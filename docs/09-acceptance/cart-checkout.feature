Feature: Cart and checkout
  As a shopper
  I want to manage my cart and enter checkout
  So that I can review my order

  @FR-PROD-01 @FR-PROD-02 @FR-PROD-03 @FR-PROD-04 @FR-PROD-05
  Scenario: Product details show information for the selected product
    Given I select a product from the catalog
    Then its details page shows the matching name, image, price and available description

  @FR-PROD-06 @FR-PROD-07 @FR-PROD-08
  Scenario: Product quantity can be changed before adding to cart
    Given I am on a product details page
    When I set the quantity to two and add the product to the cart
    Then the cart count reflects the added quantity

  @FR-CART-01 @FR-CART-02 @FR-CART-03 @FR-CART-04 @FR-CART-05
  Scenario: Cart shows product details and calculated item total
    Given I have added a product to the cart
    Then its image, name, unit price, quantity and quantity-based item total are shown

  @FR-CART-06
  Scenario: Cart quantity update changes item quantity and total
    Given a product is in my cart
    When I change its quantity from one to two
    Then the displayed quantity is two and the item total is twice the unit price

  @FR-CART-07 @FR-CART-08
  Scenario: Removing a product updates the cart contents and count
    Given a product is in my cart
    When I remove that product
    Then it is absent from the cart and the cart count is updated

  @FR-CART-09 @FR-CART-10 @FR-CHK-01 @FR-CHK-02 @FR-CHK-03
  Scenario: Guest checkout directs the shopper to registration or sign in
    Given I am a guest with a product in the cart
    When I choose Proceed to Checkout
    Then the registration or sign-in flow is presented before checkout continues

  @FR-CHK-04 @FR-CHK-05
  Scenario: Authenticated checkout shows the registered billing address
    Given I am authenticated and have a registered billing address
    When I proceed from the cart to checkout
    Then the billing stage shows my registered billing address
