Feature: Account and contact
  As a registered user or visitor
  I want account features and a contact form
  So that I can manage saved items and contact support

  @FR-ACC-01 @FR-ACC-02
  Scenario: Favorites section and empty state are available
    Given I am signed in with the dedicated synthetic account and have no favorite products
    When I open Favorites
    Then the favorites page opens
    And the observed empty-state message is displayed

  @FR-ACC-03 @FR-ACC-04 @FR-ACC-05
  Scenario: A favorite product can be added, displayed and removed
    Given I am signed in on a product details page for a product not already favorited
    When I add that product to Favorites
    Then the same product appears in the Favorites list
    When I remove that product from Favorites
    Then it is no longer listed

  @FR-ACC-06 @FR-ACC-07
  Scenario: Profile section opens and displays registered user information
    Given I am signed in with the dedicated synthetic account
    When I open Profiles from My Account
    Then the Profile page opens
    And the registered first name, last name, email, phone, street, postal code, city, state and country fields are displayed

  @FR-ACC-08 @FR-ACC-09
  Scenario: Profile update and password change controls are available
    Given I am signed in on the Profile page
    Then the Update Profile control is available
    And the Current Password, New Password and Confirm New Password fields are displayed
    And the Change Password control is available
    When I perform an authorized profile update using synthetic test data
    Then the observed profile-updated confirmation is displayed
    When I perform an authorized password change using an approved synthetic password
    Then the observed password-updated confirmation is displayed

  @FR-ACC-10 @FR-ACC-11 @FR-ACC-12 @FR-ACC-13 @FR-ACC-14
  Scenario: Two-factor setup controls and empty-code validation are shown
    Given I am signed in on the Profile page
    When I open the two-factor setup section
    Then the setup QR code and manual key are displayed
    And the TOTP input and verification control are displayed
    When I submit the verification form without a TOTP code
    Then the observed "Invalid TOTP code. Try again." validation is displayed
    And successful TOTP verification or activation is not assumed by this scenario

  @FR-ACC-15 @FR-ACC-16
  Scenario: Invoices page shows the required invoice columns
    Given I am signed in with the dedicated synthetic account
    When I open Invoices
    Then the invoice page opens and the table shows invoice number, billing address, invoice date and total columns
    And an empty invoice list is not treated as evidence that invoice generation works or fails

  @FR-ACC-17 @FR-ACC-18
  Scenario: Messages page displays its empty state when there are no messages
    Given I am signed in with an account whose Messages page has the observed empty state
    When I open Messages
    Then the observed no-messages message and contact-form direction are displayed
    And message viewing or reply behaviour is not inferred from the empty state

  @FR-CON-01 @FR-CON-04
  Scenario: Contact form exposes its fields and subject options
    Given I open the Contact page
    Then first name, last name, email, subject and message controls are displayed
    And the subject control offers the options available in the application

  @FR-CON-02 @FR-CON-03 @FR-CON-05
  Scenario: Contact form validates missing fields and malformed email
    Given I am on the Contact page with no real customer data entered
    When I submit with required values missing and a malformed email address
    Then required-field and email-format validation are visible
    And an empty message is rejected

  @FR-CON-06 @FR-CON-07
  Scenario: Contact attachment rules accept only an empty text file
    Given I am on the Contact page
    When I attach a non-empty text file and a PDF file
    Then both attachments are rejected with the observed validation
    When I attach an empty text file
    Then the attachment passes the observed file validation

  @FR-CON-08
  Scenario: Valid contact form submission completes
    Given I am on the Contact page with synthetic values for all required fields
    When I submit the valid contact form
    Then the observed successful submission confirmation is displayed
