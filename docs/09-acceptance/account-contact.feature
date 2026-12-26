Feature: Account and contact
  As a registered user or visitor
  I want account features and a contact form
  So that I can manage saved items and contact support

  @FR-ACC-01 @FR-ACC-02
  Scenario: Favorites section and empty state are available
    Given I am signed in and have no favorite products
    When I open Favorites
    Then the favorites page and its empty-state message are displayed

  @FR-ACC-03 @FR-ACC-04 @FR-ACC-05
  Scenario: A favorite product can be added, displayed and removed
    Given I am signed in on a product details page
    When I add the product to Favorites
    Then it appears in the Favorites list
    When I remove it from Favorites
    Then it is no longer listed

  @FR-ACC-06 @FR-ACC-07 @FR-ACC-08 @FR-ACC-09 @FR-ACC-10
  Scenario: Two-factor setup controls and empty-code validation are shown
    Given I am signed in on the Profile page
    When I open the two-factor setup section
    Then the setup QR code, manual key, TOTP input and verification control are shown
    When I submit without a TOTP code
    Then the observed invalid-code validation is displayed

  @FR-ACC-11 @FR-ACC-12
  Scenario: Invoices page shows the required invoice columns
    Given I am signed in
    When I open Invoices
    Then the invoice table shows invoice number, billing address, invoice date and total

  @FR-ACC-13 @FR-ACC-14
  Scenario: Messages page displays its empty state when there are no messages
    Given I am signed in and have no messages
    When I open Messages
    Then the observed no-messages message and contact-form direction are displayed

  @FR-CON-01 @FR-CON-04
  Scenario: Contact form exposes its fields and subject options
    Given I open the Contact page
    Then first name, last name, email, subject and message controls are displayed
    And the subject control offers the available options

  @FR-CON-02 @FR-CON-03 @FR-CON-05
  Scenario: Contact form validates missing fields and malformed email
    Given I am on the Contact page
    When I submit with required values missing and an invalid email
    Then required-field and email-format validation are shown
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
    Given I am on the Contact page with valid required values
    When I submit the form
    Then the observed successful submission confirmation is displayed
