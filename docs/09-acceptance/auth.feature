Feature: Registration and login
  As a Toolshop user
  I want to register, sign in and recover access
  So that I can use my account

  @FR-AUTH-01 @FR-AUTH-07
  Scenario: Registration and login pages expose their required controls
    Given I open the registration page
    Then all registration fields listed in FR-AUTH-01 are displayed
    When I open the login page
    Then the email, password and Login controls are displayed

  @FR-AUTH-02 @FR-AUTH-08
  Scenario: Empty registration and login submissions show required-field feedback
    Given I am on the registration page
    When I submit the registration form without required values
    Then required-field validation is shown for mandatory fields
    When I open the login page and submit the empty form
    Then the email and password required messages are shown

  @FR-AUTH-03
  Scenario: Registration rejects a date of birth in an invalid format
    Given I am on the registration page
    When I enter a date of birth in a format other than the observed YYYY-MM-DD format
    Then date-format validation is shown

  @FR-AUTH-04 @FR-AUTH-09
  Scenario: Registration and login reject malformed email addresses
    Given I am on a registration or login form
    When I enter an incomplete email address and submit
    Then email-format validation prevents the form from proceeding

  @FR-AUTH-05 @FR-AUTH-06
  Scenario: Registration password rules and strength feedback are displayed
    Given I am on the registration page
    When I enter a password shorter than eight characters
    Then the minimum length requirement is not satisfied
    When I enter a password meeting the displayed character rules
    Then the password strength feedback updates

  @FR-AUTH-10
  Scenario: Login rejects invalid credentials
    Given I am on the login page
    When I submit credentials that are not valid for an account
    Then I remain unauthenticated and see an invalid-credentials message

  @FR-AUTH-11
  Scenario: Login password visibility can be toggled
    Given I am on the login page with a password entered
    When I activate the password visibility control
    Then the password changes between masked and visible text

  @FR-AUTH-12 @FR-AUTH-13 @FR-AUTH-14
  Scenario: Login links open registration and password recovery
    Given I am on the login page
    When I choose the registration link
    Then the registration page opens
    When I return to login and choose Forgot Password
    Then the recovery page shows an email field and validates empty or malformed input
