Feature: Toolshop API contracts
  As a client of the Toolshop API
  I want documented customer-facing operations to return contract-consistent responses
  So that UI and service integrations can rely on the documented contract

  @API-01
  Scenario: Product catalog can be retrieved
    When I send GET /products without modifying production data
    Then the response status is 200
    And the response contains catalog data

  @API-02
  Scenario: Product search returns paginated matching products and required query input is checked
    When I send GET /products/search with a non-empty q query parameter
    Then the response status is 200
    And the response contains paginated products matching the query
    When I send GET /products/search without the required q query parameter
    Then I capture the response status and body
    And I compare the outcome with the OpenAPI requirement that q is required and its documented response definitions
    And I record any undocumented outcome as a contract discrepancy rather than assuming an unlisted status is expected

  @API-03
  Scenario: Product details distinguish existing and unknown IDs
    When I request an existing product ID using GET /products/{id}
    Then the response status is 200 and contains that product
    When I request a known non-existent product ID using GET /products/{id}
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
    Given I use unique synthetic registration data not associated with a real person
    When I submit valid new-user data to POST /users/register
    Then the response status is 201
    When I submit the same email again using a controlled duplicate-registration check
    Then the response status is 409
    When I submit invalid registration data
    Then the response is compared with the documented validation response and the actual status/body are captured

  @API-07
  Scenario: Login distinguishes valid and invalid credentials
    Given the dedicated synthetic test account is available
    When I submit its valid credentials to POST /users/login
    Then the response status is 200 and an authentication token is returned
    When I submit invalid synthetic credentials
    Then the response status is 401

  @API-08
  Scenario: Current-user endpoint requires authentication
    When I send GET /users/me without a token
    Then the response status is 401
    When I send GET /users/me with the dedicated synthetic user's valid token
    Then the response status is 200 and current-user data is returned

  @API-09
  Scenario: Messages endpoint requires authentication
    When I send GET /messages without a token
    Then the response status is 401
    When I send GET /messages with the dedicated synthetic user's valid token
    Then the response status is 200 and a paginated message response is returned

  @API-10
  Scenario: Invoices endpoint requires authentication
    When I send GET /invoices without a token
    Then the response status is 401
    When I send GET /invoices with the dedicated synthetic user's valid token
    Then the response status is 200 and a paginated invoice response is returned
