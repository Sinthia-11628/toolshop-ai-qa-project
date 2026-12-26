Feature: Non-functional requirements
  As a Toolshop user
  I want measurable performance, compatibility and quality checks
  So that core journeys remain usable and predictable

  @NFR-01
  Scenario: Homepage becomes usable within the stated performance target
    When I measure homepage usability in five consecutive runs on a stable network
    Then each run completes within three seconds

  @NFR-02
  Scenario: Search and filters update within the stated performance target
    When I measure catalog search and filter updates in five consecutive runs
    Then each update completes within three seconds on a stable network

  @NFR-03
  Scenario: Core journeys work in the supported desktop browsers
    Given the latest stable Chrome and Edge are available
    When I exercise homepage, registration, login, catalog and checkout entry in both browsers
    Then no critical UI or functional failure occurs

  @NFR-04
  Scenario: Main journeys remain accessible at target viewport widths
    When I inspect navigation, product listing, forms and cart at widths 375, 768 and 1366 pixels
    Then the listed controls remain accessible at each width

  @NFR-05
  Scenario: Protected account resources reject unauthenticated requests
    When I request protected account resources without a valid token
    Then the documented unauthorized response is returned

  @NFR-06
  Scenario: Registration and contact reject invalid or missing input
    When I submit registration and contact forms with invalid or missing required values
    Then the invalid submissions are rejected with validation feedback

  @NFR-07
  Scenario: Cart totals remain consistent across repeated quantity updates
    Given a product is in the cart
    When I update its quantity five times
    Then each displayed item total equals unit price multiplied by quantity

  @NFR-08
  Scenario: Form validation feedback identifies invalid input
    When I submit forms with missing required values or invalid formats
    Then the relevant validation feedback is visible

  @NFR-09
  Scenario: Main controls can be operated using the keyboard
    When I navigate the main pages using keyboard input only
    Then navigation, form fields, buttons and product actions can be reached and operated

  @NFR-10
  Scenario: Failed operations provide an observable error response
    When a form submission or protected API request fails
    Then an error response or visible error message is presented instead of silent failure
