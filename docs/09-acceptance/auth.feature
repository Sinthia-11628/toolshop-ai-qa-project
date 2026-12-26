Feature: Registration and login
  As a Toolshop user
  I want to register, sign in and recover access
  So that I can use my account

  @FR-AUTH-01 @FR-AUTH-07
  Scenario: Registration and login pages expose their required controls
    Given the application is reachable and I am signed out
    When I open the registration page
    Then every registration field listed in FR-AUTH-01 is visible
    When I open the login page
    Then the email, password and Login controls are visible

  @FR-AUTH-02 @FR-AUTH-08
  Scenario: Empty registration and login submissions show required-field feedback
    Given I am signed out on the registration page
    When I submit the registration form without required values
    Then required-field validation is visible for the mandatory fields
    When I open the login page and submit the empty form
    Then the email and password required messages are visible

  @FR-AUTH-03
  Scenario: Registration rejects a date of birth in an invalid format
    Given I am on the registration page with otherwise valid synthetic registration data
    When I enter a date of birth in a format other than the observed YYYY-MM-DD format
    Then date-format validation is visible and the invalid value is not accepted

  @FR-AUTH-04 @FR-AUTH-09
  Scenario: Registration and login reject malformed email addresses
    Given I have opened either the registration or login form
    When I enter an incomplete email address in the email field and submit
    Then email-format validation prevents the invalid form submission from proceeding

  @FR-AUTH-05 @FR-AUTH-06
  Scenario: Registration password rules and strength feedback are displayed
    Given I am on the registration page
    When I enter a password shorter than eight characters
    Then the displayed minimum-length rule is not satisfied
    When I enter a synthetic password meeting the displayed character rules
    Then the password-strength feedback updates to reflect the entered value

  @FR-AUTH-10
  Scenario: Login rejects credentials that are not valid for an account
    Given I am on the login page and have a non-existent synthetic test identity
    When I submit credentials that are not valid for an account
    Then I remain unauthenticated and an invalid-credentials message is visible

  @FR-AUTH-11
  Scenario: Login password visibility can be toggled
    Given I am on the login page with a password entered in the password field
    When I activate the password visibility control
    Then the password changes from masked to visible text
    When I activate the same control again
    Then the password returns to masked text

  @FR-AUTH-12 @FR-AUTH-13 @FR-AUTH-14
  Scenario: Login links open registration and password recovery
    Given I am on the login page
    When I choose the registration link
    Then the registration page opens
    When I return to the login page and choose Forgot Password
    Then the recovery page displays an email field
    And empty or malformed email input receives the observed validation feedback
