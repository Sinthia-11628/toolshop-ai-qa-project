Feature: Toolshop API contracts
  As a client of the Toolshop API
  I want documented operations to return their stated responses
  So that UI and service integrations can rely on the contract

  @API-01
  Scenario: Product catalog can be retrieved
    When I send GET /products
    Then the response status is 200 and the response contains catalog data

  @API-02
  Scenario: Product search returns paginated matching products
    When I send GET /products/search with a non-empty query
    Then the response status is 200 and the response contains paginated matching products

  @API-03
  Scenario: Product details distinguish existing and unknown IDs
    When I request an existing product ID
    Then the response status is 200 and contains that product
    When I request an unknown product ID
    Then the response status is 404

  @API-04
  Scenario: Product categories can be retrieved
    When I send GET /categories
    Then the response status is 200 and the response contains category data

  @API-05
  Scenario: Product brands can be retrieved
    When I send GET /brands
    Then the response status is 200 and the response contains brand data

  @API-06
  Scenario: Registration distinguishes valid, duplicate and invalid requests
    When I submit valid new-user data to POST /users/register
    Then the response status is 201
    When I submit the same email again
    Then the response status is 409
    When I submit invalid registration data
    Then the response status is 422

  @API-07
  Scenario: Login distinguishes valid and invalid credentials
    When I submit valid dedicated test credentials to POST /users/login
    Then the response status is 200 and an authentication token is returned
    When I submit invalid credentials
    Then the response status is 401

  @API-08
  Scenario: Current-user endpoint requires authentication
    When I send GET /users/me without a token
    Then the response status is 401
    When I send GET /users/me with a valid user token
    Then the response status is 200 and current-user data is returned

  @API-09
  Scenario: Messages endpoint requires authentication
    When I send GET /messages without a token
    Then the response status is 401
    When I send GET /messages with a valid user token
    Then the response status is 200 and a paginated message response is returned

  @API-10
  Scenario: Invoices endpoint requires authentication
    When I send GET /invoices without a token
    Then the response status is 401
    When I send GET /invoices with a valid user token
    Then the response status is 200 and a paginated invoice response is returned
