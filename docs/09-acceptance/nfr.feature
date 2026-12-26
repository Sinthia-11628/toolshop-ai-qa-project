Feature: Non-functional requirements
  As a Toolshop user
  I want measurable performance, compatibility and quality checks
  So that core journeys remain usable and predictable

  @NFR-01
  Scenario: Homepage usability is measured across five runs
    Given the test environment is stable and the network condition is recorded
    When I measure homepage usability in five runs using the same measurement definition
    Then I record all five individual measurements and their median
    And I compare the median with the proposed three-second project target
    And I do not treat the target as a vendor SLA or report results before execution

  @NFR-02
  Scenario: Search and filter response are measured across five runs
    Given the catalog is available and the same search term and filter data can be reused safely
    When I measure catalog search and filter updates in five runs per selected operation
    Then I record all individual measurements and the median for each operation
    And I compare each median with the proposed three-second project target

  @NFR-03
  Scenario: SRS Chrome and Edge compatibility checks are reported separately from the automation browser matrix
    Given the latest stable Google Chrome and Microsoft Edge are available for the SRS compatibility check
    When I exercise the SRS-listed homepage, registration, login, catalog and checkout-entry journeys in each browser
    Then I record Chrome and Edge outcomes separately without assuming Chromium is identical to branded Chrome
    And I record the selected B1 P1 automation results for Chromium, Firefox and WebKit as a separate browser matrix
    And I do not infer Edge compatibility from a WebKit or Chromium result

  @NFR-04
  Scenario: Main journeys remain accessible at target viewport widths
    Given the same test account and safe product data are available
    When I inspect navigation, product listing, forms and cart at widths 375, 768 and 1366 pixels
    Then I record whether the listed controls remain visible, reachable and usable at each width

  @NFR-05
  Scenario: Protected account resources reject unauthenticated requests
    When I request the documented protected account resources without a valid token
    Then each response is compared with the documented unauthorized contract
    And the actual status and sanitized response evidence are recorded

  @NFR-06
  Scenario: Registration and contact reject invalid or missing input
    Given I am using synthetic values on the registration and contact forms
    When I submit each form with missing required values or invalid input
    Then the application rejects the invalid submission with validation feedback
    And I record the validation outcome for each form separately

  @NFR-07
  Scenario: Cart totals remain consistent across repeated quantity updates
    Given a known product is present in my isolated test cart with quantity one
    When I update its quantity five times using valid positive quantities
    Then after each update the displayed item total equals unit price multiplied by the displayed quantity

  @NFR-08
  Scenario: Form validation feedback identifies the specific invalid field
    Given I am on a form with a known required field or format constraint
    When I submit a value that violates that constraint
    Then the visible feedback identifies the relevant field or validation problem
    And the feedback is understandable to the user

  @NFR-09
  Scenario: Main controls can be operated using the keyboard
    Given I am on the homepage and can navigate without a pointer device
    When I use keyboard navigation through the main navigation, forms, buttons and product actions
    Then each in-scope interactive control can be reached and operated using the keyboard

  @NFR-10
  Scenario: Failed operations provide an observable error response
    Given a safe test request or form action can be made to fail without changing production data
    When the operation fails
    Then an error response or visible error message is presented instead of silent failure
    And the failure is distinguishable from the field-specific validation feedback checked under NFR-08
