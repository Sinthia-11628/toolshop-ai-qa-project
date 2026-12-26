# Toolshop — Software Requirements Specification v1.2

## Change History

| Version | Date | Change | Source |
|---|---|---|---|
| 1.0 | 2026-12-23 | Initial SRS structure | Assignment A2 |
| 1.1 | 2026-12-26 | Reviewed ten SRS findings against manually verified application behaviour; clarified observed limitations and defect observations | A3 SRS-R1 review log |
| 1.2 | 2026-12-26 | Added live-verification status and explicit evidence boundaries; no unobserved behaviour promoted to verified requirement | A7 live verification review |

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) document defines the functional and non-functional requirements of the Toolshop e-commerce application.

The purpose of this document is to provide a clear and testable reference for understanding the application's expected behaviour. It will be used by the QA team to design, execute and trace test cases throughout the software testing project.

The requirements are based on the observed application features, validation messages, user interactions and the available OpenAPI specification.

### 1.2 Scope

**In Scope**

The following application areas are included in this SRS:

- Homepage and product listing.
- Product search, sorting and filtering.
- Product details.
- Shopping cart operations, including adding, updating quantities and removing products.
- User registration and login.
- Forgot password functionality.
- My Account features, including favourites, profile information, invoices and messages.
- Contact form and attachment validation.
- Checkout entry and billing information stages.

**Out of Scope**

- Payment processing and payment gateway integration [verify].
- Delivery tracking and fulfilment operations [verify].
- Administrative functionality and administrative permissions [verify].
- Order management beyond the observed checkout and invoice interfaces [verify].
- External third-party service behaviour beyond the observed application interface and documented API [verify].

### 1.3 Glossary

| Term | Definition |
|---|---|
| SRS | Software Requirements Specification |
| UI | User Interface |
| API | Application Programming Interface |
| FR | Functional Requirement |
| NFR | Non-Functional Requirement |
| P1 | Critical requirement that must work |
| P2 | Important requirement |
| P3 | Nice-to-have requirement |
| OpenAPI | Specification format for describing REST APIs |
| QA | Quality Assurance |
| [verify] | An item requiring further verification |

### 1.4 References

1. Toolshop Web Application: https://practicesoftwaretesting.com/
2. Toolshop OpenAPI Specification: `docs/evidence/openapi.json`
3. Toolshop Feature Inventory: `docs/evidence/feature-inventory.md`
4. Application screenshots: `docs/evidence/`
5. Project Week 2 — Full AI-Driven QA Project assignment document.

## 2. Overall Description

### 2.1 User Classes

The Toolshop application has the following identified or potential user classes:

| User Class | Description | Access Status |
|---|---|---|
| Guest User | A visitor who can browse products, search, apply filters, sort products, view product details, use the shopping cart and access registration, login and contact pages. | Observed |
| Registered User | A user who has successfully created an account and can access the My Account area. | Verified |
| Administrator | A user who may manage products, users or orders through administrative functionality. | [verify] |

The complete permissions and available functions for administrators require further verification.

### 2.2 Operating Environment

- The application is accessed through a web browser.
- The application provides an online shopping interface for browsing and interacting with tool products.
- The application communicates with a backend API documented in `docs/evidence/openapi.json`.
- Google Chrome on Windows was used during the initial application exploration.
- Playwright UI automation has also been exercised against Chromium, Firefox and WebKit for the specific automated journeys listed in the execution report. This does not establish complete compatibility for every feature or operating system.
- An internet connection is required to access the hosted application.

### 2.3 Constraints

- Users must provide the required information when submitting registration and contact forms.
- Registration requires personal and contact information, including name, date of birth, country, postal code, address, phone number, email address and password.
- The registration password interface displays requirements involving character length, uppercase and lowercase letters, numbers and special symbols.
- The contact form attachment interface states that only `.txt` files with a file size of 0 KB are allowed.
- The checkout process requires registration information when accessed by a guest user.
- API-related requirements must be based on the available OpenAPI specification rather than assumed endpoints or request structures.

### 2.4 Assumptions

| ID | Assumption | Verification Status |
|---|---|---|
| ASM-01 | Registered users can access additional account-related features after authentication. | Partially verified — My Account is accessible after registration; login behaviour has shown intermittent failures. |
| ASM-02 | The My Account area provides access to profile, invoice, favourites and message-related features. | Partially verified — All four sections are accessible. Favourites and Messages have been tested; a later profile update returned HTTP 200; the Invoices page displayed an empty table. |
| ASM-03 | Administrative functionality may be available through a separate user role or interface. | [verify] |
| ASM-04 | The application may support payment and order completion after the checkout billing stage. | [verify] |
| ASM-05 | Browser compatibility beyond the tested Chrome environment has not yet been established. | [verify] |

## 3. Functional Requirements

### 3.1 Registration and Login

The following requirements describe the observed registration, login and password recovery functionality.

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-AUTH-01 | The system shall provide a registration form for new users. | P1 | The registration page displays fields for First name, Last name, Date of Birth, Country, Postal code, House number, Street, City, State, Phone, Email address and Password. | Screen: Registration |
| FR-AUTH-02 | The system shall require the user to enter all mandatory registration fields. | P1 | Submitting the registration form with required fields empty displays the corresponding required-field validation messages. | Screen: Registration validation |
| FR-AUTH-03 | The system shall validate the Date of Birth input format. | P2 | A date entered in an invalid format is rejected with a date-format validation message. The observed format is YYYY-MM-DD. | Screen: Registration validation |
| FR-AUTH-04 | The system shall validate the registration email address format. | P1 | An invalid or incomplete email address is rejected, while a syntactically valid email address passes the email-format validation. | Screen: Registration validation |
| FR-AUTH-05 | The registration password shall contain at least 8 characters, including an uppercase letter, a lowercase letter, a number, and a special symbol. | P1 | A password meeting all four conditions and containing at least 8 characters satisfies the displayed password requirements. A 6-character password fails the minimum-length requirement. | Screen: Registration Password Requirements |
| FR-AUTH-06 | The system shall provide password strength feedback during registration. | P2 | The password interface displays a strength indicator, with observed labels including Weak, Moderate, Strong, Very Strong and Excellent. | Screen: Registration password requirements |
| FR-AUTH-07 | The system shall provide a login page for existing users. | P1 | The login page displays Email address and Password fields and a Login button. | Screen: Login |
| FR-AUTH-08 | The system shall require email and password inputs during login. | P1 | Submitting the login form with both fields empty displays "Email is required" and "Password is required". | Screen: Login validation |
| FR-AUTH-09 | The system shall validate the email address format during login. | P1 | An invalid or incomplete email address is rejected by the login form's email validation. | Screen: Login validation |
| FR-AUTH-10 | The system shall reject invalid login credentials. | P1 | Submitting incorrect credentials does not authenticate the user and displays an invalid-credentials error message. | Screen: Login invalid credentials |
| FR-AUTH-11 | The system shall allow users to toggle password visibility on the login page. | P2 | Activating the password visibility control changes the password field between masked and visible text. | Screen: Login password visibility |
| FR-AUTH-12 | The system shall provide navigation to the registration page from the login page. | P2 | Selecting the registration link opens the registration page. | Screen: Login |
| FR-AUTH-13 | The system shall provide a Forgot Password navigation option. | P2 | Selecting the Forgot Password link opens the password recovery page. | Screen: Login |
| FR-AUTH-14 | The system shall provide an email input on the Forgot Password page. | P2 | The page displays an email input and validates an empty or invalid email submission. | Screen: Forgot Password validation |

**Observed registration/login behaviour and investigation note:**

- The API contract returns HTTP 409 when a registration request uses an email address that already exists.
- During manual UI exploration, repeated registration and subsequent login/re-login behaviour appeared inconsistent. The same credentials were not consistently usable after logout; the observed behaviour was recorded for investigation rather than treated as a confirmed expected workflow.
- Password recovery page and input validation were inspected. Successful password-recovery completion is not claimed here.

### 3.2 Product Catalog (Browse, Search, Filter, Sort)

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-CAT-01 | The homepage shall display a product listing containing available product cards. | P1 | When the homepage is opened, product cards are displayed in the product listing area. | Screen: Homepage |
| FR-CAT-02 | Each product card shall display the product image, name, and price. | P1 | Each displayed product card contains a product image, product name, and price. | Screen: Homepage |
| FR-CAT-03 | The product listing shall display product sustainability information where available. | P2 | Products with sustainability information display their CO₂ rating indicator or ECO badge. | Screen: Homepage |
| FR-CAT-04 | The product listing shall indicate products that are out of stock. | P1 | An out-of-stock product displays an "Out of stock" label. | Screen: Homepage |
| FR-CAT-05 | The product catalog shall provide category-based product browsing. | P1 | The category navigation provides Hand Tools, Power Tools, and Other categories. | Screen: Category navigation |
| FR-CAT-06 | The product catalog shall allow users to search for products by entering a search term. | P1 | Searching for "hammer" displays the heading "Searched for: hammer" and six matching products. | Screen: Product search |
| FR-CAT-07 | The product catalog shall provide sorting by product name in ascending order. | P2 | Selecting "Name (A-Z)" sorts the displayed products by name in ascending order. | Screen: Sort options |
| FR-CAT-08 | The product catalog shall provide sorting by product name in descending order. | P2 | Selecting "Name (Z-A)" sorts the displayed products by name in descending order. | Screen: Sort options |
| FR-CAT-09 | The product catalog shall provide sorting by price from high to low. | P2 | Selecting "Price (High-Low)" sorts the displayed products from higher to lower prices. | Screen: Sort options |
| FR-CAT-10 | The product catalog shall provide sorting by price from low to high. | P2 | Selecting "Price (Low-High)" sorts the displayed products from lower to higher prices. | Screen: Sort options |
| FR-CAT-11 | The product catalog shall provide sorting by CO₂ rating from A to E. | P2 | Selecting "CO₂ Rating (A-E)" applies the A-to-E CO₂ rating sort order. | Screen: Sort options |
| FR-CAT-12 | The product catalog shall provide sorting by CO₂ rating from E to A. | P2 | Selecting "CO₂ Rating (E-A)" applies the E-to-A CO₂ rating sort order. | Screen: Sort options |
| FR-CAT-13 | The product catalog shall allow users to filter products using a price range. | P2 | Changing the price range filter updates the displayed product results according to the selected range. | Screen: Price filter |
| FR-CAT-14 | The product catalog shall allow users to filter products by category. | P2 | Selecting a category filter updates the displayed product results. | Screen: Category filter |
| FR-CAT-15 | The product catalog shall allow users to filter products by brand. | P2 | Selecting a brand filter updates the displayed product results. | Screen: Brand filter |
| FR-CAT-16 | The product catalog shall allow users to filter products by sustainability criteria. | P2 | Selecting a sustainability filter updates the displayed product results. | Screen: Sustainability filter |

### 3.3 Product Details

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-PROD-01 | The system shall provide a product details view for each selectable product. | P1 | Selecting a product from the catalog opens its product details view. | Screen: Product Details |
| FR-PROD-02 | The product details view shall display the product name. | P1 | The selected product's name is visible on its details page. | Screen: Product Details |
| FR-PROD-03 | The product details view shall display the product image. | P1 | The selected product's image is visible on its details page. | Screen: Product Details |
| FR-PROD-04 | The product details view shall display the product price. | P1 | The selected product's price is visible on its details page. | Screen: Product Details |
| FR-PROD-05 | The product details view shall display the available product description and other product information. | P2 | The product details page displays the description and other information provided for the selected product. | Screen: Product Details |
| FR-PROD-06 | The product details view shall provide a quantity selector. | P1 | A user can view and change the product quantity using the quantity selector. | Screen: Product Details |
| FR-PROD-07 | The system shall allow users to add a selected product to the shopping cart. | P1 | Clicking "Add to Cart" adds the selected product to the cart. | Screen: Product Details |
| FR-PROD-08 | The system shall reflect a successful add-to-cart action in the cart count. | P1 | After adding a product with quantity 1, the cart count updates to reflect the addition. | Screen: Add to Cart |

### 3.4 Shopping Cart

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-CART-01 | The shopping cart shall display products added by the user. | P1 | After a product is added, it appears in the shopping cart. | Screen: Shopping Cart |
| FR-CART-02 | Each cart item shall display its product image and name. | P1 | The cart item displays the corresponding product image and name. | Screen: Shopping Cart |
| FR-CART-03 | Each cart item shall display its unit price. | P1 | The unit price of the selected product is visible in the cart. | Screen: Shopping Cart |
| FR-CART-04 | The shopping cart shall display the quantity of each cart item. | P1 | The selected quantity is visible for each product in the cart. | Screen: Shopping Cart |
| FR-CART-05 | The shopping cart shall display the total price for each cart item. | P1 | The item total reflects its unit price multiplied by its selected quantity. | Screen: Shopping Cart |
| FR-CART-06 | The shopping cart shall allow users to update the quantity of a cart item. | P1 | Changing the quantity from 1 to 2 updates the displayed quantity and item total accordingly. | Screen: Cart quantity update |
| FR-CART-07 | The shopping cart shall allow users to remove a product. | P1 | Clicking the Remove control removes the selected product from the cart. | Screen: Shopping Cart |
| FR-CART-08 | The cart count shall update after a product is removed. | P1 | After removing a product, the cart count reflects the updated cart contents. | Screen: Shopping Cart |
| FR-CART-09 | The shopping cart shall provide a control to proceed to checkout. | P1 | The cart page displays a "Proceed to Checkout" control. | Screen: Shopping Cart |
| FR-CART-10 | The system shall prompt a guest user to provide registration information when proceeding to checkout. | P1 | When a guest user selects "Proceed to Checkout", the system prompts the user for signup information. | Screen: Checkout registration prompt |

### 3.5 Checkout

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-CHK-01 | The system shall provide a checkout entry point from the shopping cart. | P1 | The shopping cart displays a "Proceed to Checkout" control. | Screen: Shopping Cart |
| FR-CHK-02 | The system shall prompt guest users to provide signup information when they attempt to proceed to checkout. | P1 | When a guest user clicks "Proceed to Checkout", a signup information prompt is displayed. | Screen: Checkout registration prompt |
| FR-CHK-03 | The system shall require guest users to complete the registration step before continuing with the checkout process. | P1 | The guest user is directed to provide signup information instead of proceeding directly to the next checkout stage. | Screen: Checkout registration prompt |
| FR-CHK-04 | The system shall allow an authenticated user to proceed to the billing information stage of checkout. | P1 | An authenticated user can proceed from the shopping cart to the billing information stage. | Screen: Checkout |
| FR-CHK-05 | The checkout page shall display the registered user's billing address. | P1 | The billing address displayed during checkout matches the address provided during registration. | Screen: Checkout |

### Verification Note

The guest checkout registration prompt has been verified.

For an authenticated user, the checkout process has been tested up to the payment stage. The registered billing address was displayed, and the Proceed Payment control was available.

Payment submission, order placement, invoice generation and order confirmation have not been tested.

### 3.6 My Account

After successful registration, users can access the My Account area.

The following options are visible in the My Account interface:

- Favourites
- Profiles
- Invoices
- Messages

#### Favourites

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-ACC-01 | The system shall provide a Favourites section in My Account. | P2 | Selecting Favourites opens the user's favourites page. | Screen: My Account |
| FR-ACC-02 | The system shall display an empty-state message when the user has no favourite products. | P2 | When no products are saved, the page displays "There are no favorites yet." | Screen: Favourites |
| FR-ACC-03 | The system shall allow users to add products to Favourites from the product details page. | P2 | Selecting Add to Favourites adds the selected product to the Favourites list. | Screen: Product Details |
| FR-ACC-04 | The system shall display products added to Favourites. | P2 | A product added to Favourites appears in the Favourites list. | Screen: Favourites |
| FR-ACC-05 | The system shall allow users to remove products from Favourites. | P2 | Selecting the cross (×) control removes the corresponding product from the Favourites list. | Screen: Favourites |

**Verification Status:**

The Favourites section and its observed add, display, empty-state and remove behaviours have been tested.

#### Profiles

The Profile page displays the following information fields:

- First name
- Last name
- Email address
- Phone
- Street
- Postal code
- City
- State
- Country

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-ACC-06 | The system shall provide a Profile section in My Account. | P2 | Selecting Profiles opens the user's profile page. | Screen: My Account |
| FR-ACC-07 | The Profile page shall display the registered user's personal and contact information. | P2 | The page displays the user's first name, last name, email, phone, street, postal code, city, state and country fields. | Screen: Profile |
| FR-ACC-08 | The Profile page shall provide a control to update profile information. | P2 | An Update Profile control is available on the Profile page. | Screen: Profile |
| FR-ACC-09 | The Profile page shall provide a password change form. | P2 | The page displays Current Password, New Password and Confirm New Password fields and a Change Password control. | Screen: Profile |
| FR-ACC-10 | The Profile page shall provide a Two-Factor Authentication setup section. | P2 | The Profile page displays a Two-Factor Authentication setup section. | Screen: Profile |

**Observed Verification Results (updated 26 December 2026):**

- A profile update request using `PUT /users/{userId}` returned HTTP 200 OK. The response body indicated success and the UI displayed a profile-updated confirmation.
- A password change request using `POST /users/change-password` returned HTTP 422 when the chosen new password was reported as appearing in a data leak.
- A later password change request returned HTTP 200 and the UI displayed a successful password update message.
- Earlier exploration had recorded Unauthorized responses, but those responses were not reproduced in the latest supplied captures.

**Verification limitation:** The latest evidence establishes a successful profile update and password change for the tested account/session. It does not establish that all profile fields or all authentication/session conditions work consistently.

#### Two-Factor Authentication (2FA)

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-ACC-11 | The system shall display a QR code for authenticator app setup. | P2 | A QR code is displayed in the Two-Factor Authentication section. | Screen: Profile 2FA |
| FR-ACC-12 | The system shall display a manual setup key for authenticator app configuration. | P2 | A manual setup key is displayed below the QR code. | Screen: Profile 2FA |
| FR-ACC-13 | The system shall provide a TOTP code input and verification control. | P2 | The section displays a TOTP code input and a Verify TOTP button. | Screen: Profile 2FA |
| FR-ACC-14 | The system shall validate an empty TOTP submission. | P2 | Submitting the verification form without a TOTP code displays "Invalid TOTP code. Try again." | Screen: Profile 2FA validation |

**Verification Status:**

The 2FA setup interface, QR code, manual setup key and empty TOTP validation have been observed and tested. Successful TOTP verification and activation remain unverified.

#### Invoices

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-ACC-15 | The system shall provide an Invoices section in My Account. | P2 | Selecting Invoices opens a page containing an invoice table. | Screen: Invoices |
| FR-ACC-16 | The invoice table shall display invoice number, billing address, invoice date and total columns. | P2 | The invoice table displays all four column headings. | Screen: Invoices |

**Verification Status:**

The Invoices page and its table headings have been observed. No invoice records were displayed during testing. Invoice generation and invoice details remain unverified.

#### Messages

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-ACC-17 | The system shall provide a Messages section in My Account. | P2 | Selecting Messages opens the user's messages page. | Screen: My Account |
| FR-ACC-18 | The system shall display an empty-state message when no messages are available. | P2 | When the message list is empty, the page displays "No messages. Navigate to the contact form." | Screen: Messages |

**Verification Status:**

The Messages page and its empty-state message have been verified. Message viewing and reply functionality remain unverified.

#### Overall My Account Verification Status

The following My Account features have been inspected:

- Favourites: Add, display, empty state and remove behaviours tested.
- Profiles: Profile information displayed; a later profile update returned HTTP 200; password change returned HTTP 422 for a password reported as appearing in a data leak and HTTP 200 on a later attempt.
- Two-Factor Authentication: QR code, manual setup key and empty TOTP validation tested. Successful activation remains unverified.
- Invoices: Invoice table and column headings displayed, but no invoice records were available.
- Messages: Empty-state message verified. Message viewing and reply functionality remain unverified.

### 3.7 Contact Form

| ID | Requirement | Priority | Acceptance Criteria | Source |
|---|---|---|---|---|
| FR-CON-01 | The contact form shall provide fields for first name, last name, email address, subject, and message. | P1 | All five fields are available on the Contact page. | Screen: Contact Form |
| FR-CON-02 | The contact form shall require users to complete all mandatory fields before submission. | P1 | Submitting the form with mandatory fields empty displays the corresponding required-field validation messages. | Screen: Contact Form Validation |
| FR-CON-03 | The contact form shall validate the email address format. | P1 | An invalid or incomplete email address is rejected by the email validation. | Screen: Contact Email Validation |
| FR-CON-04 | The contact form shall provide a subject selection control. | P2 | The subject field allows the user to select an available subject option. | Screen: Contact Subject |
| FR-CON-05 | The contact form shall validate the message field. | P1 | An empty message is rejected, while a non-empty message satisfies the tested message validation. | Screen: Contact Message Validation |
| FR-CON-06 | The contact form shall allow users to attach an optional file. | P2 | The attachment control accepts an empty `.txt` file and rejects a non-empty `.txt` file with the message "File should be empty." | Screen: Contact Attachment Validation |
| FR-CON-07 | The contact form shall reject attachments that do not have the `.txt` extension. | P2 | Attempting to attach a PDF file is rejected. | Screen: Contact Attachment Validation |
| FR-CON-08 | The system shall process a contact form submission when the required information is provided and validation succeeds. | P1 | Submitting the completed contact form successfully completes the tested submission flow. | Screen: Contact Form Submission |

### 3.8 Admin

### Verification Status

The Admin functionality has not yet been explored or verified.

The following areas require further investigation:

- Admin authentication and access control.
- Product management (adding, editing, and removing products).
- Category and brand management.
- Order management.
- User management.
- Any additional administrative operations.

No functional requirements are defined for the Admin area until the relevant functionality is verified through the application or its API documentation.

## 4. API Requirements

The following API requirements are derived from the Toolshop OpenAPI specification (version 5.0.0). They describe the documented API operations, request parameters and expected response behaviour.

| ID | API Endpoint | Requirement | Expected Response | Source |
|---|---|---|---|---|
| API-01 | GET /products | The API shall retrieve the product catalog. | 200: Returns a list of products. | OpenAPI: GET /products |
| API-02 | GET /products/search | The API shall search products using a required query parameter. | 200: Returns paginated matching products. | OpenAPI: GET /products/search |
| API-03 | GET /products/{productId} | The API shall retrieve details of a specific product using its ID. | 200: Returns product details; 404: Product not found. | OpenAPI: GET /products/{productId} |
| API-04 | GET /categories | The API shall retrieve the available product categories. | 200: Returns a list of categories. | OpenAPI: GET /categories |
| API-05 | GET /brands | The API shall retrieve the available product brands. | 200: Returns a list of brands. | OpenAPI: GET /brands |
| API-06 | POST /users/register | The API shall register a new user using the required user request data. | 201: User created; 409: Duplicate conflict; 422: Validation error. | OpenAPI: POST /users/register |
| API-07 | POST /users/login | The API shall authenticate a customer using email and password. | 200: Returns an authentication token; 401: Unauthorized. | OpenAPI: POST /users/login |
| API-08 | GET /users/me | The API shall retrieve the currently authenticated customer's information. | 200: Returns customer information; 401: Unauthorized. | OpenAPI: GET /users/me |
| API-09 | GET /messages | The API shall retrieve messages according to the authenticated user's access level. | 200: Returns paginated messages; 401: Unauthorized. | OpenAPI: GET /messages |
| API-10 | GET /invoices | The API shall retrieve invoice records available to the authenticated user. | 200: Returns paginated invoice records; 401: Unauthorized. | OpenAPI: GET /invoices |

## 5. Non-Functional Requirements

The following non-functional requirements define proposed, measurable quality targets for the Toolshop application. These targets are subject to verification through testing and are not confirmed application performance results.

| ID | Category | Requirement | Measure |
|---|---|---|---|
| NFR-01 | Performance | [verify] The application should load the homepage within an acceptable response time under normal network conditions. | The homepage should become usable within 3 seconds in 5 consecutive test runs under a stable network connection. |
| NFR-02 | Performance | [verify] The product catalog should respond to search and filtering actions within an acceptable time. | Search and filter results should update within 3 seconds in 5 consecutive test runs under a stable network connection. |
| NFR-03 | Compatibility | [verify] The application should support the latest stable versions of Google Chrome and Microsoft Edge. | Homepage, registration, login, product catalog and checkout entry should work in both browsers without critical UI or functional failures. |
| NFR-04 | Responsive Design | [verify] The application should remain usable on desktop, tablet and mobile screen sizes. | Main navigation, product listing, forms and shopping cart should remain accessible at viewport widths of 375px, 768px and 1366px. |
| NFR-05 | Security | [verify] The application should restrict access to protected account resources for unauthenticated users. | Requests to protected API endpoints without valid authentication should receive the documented unauthorized response. |
| NFR-06 | Security | [verify] The application should validate user input before processing registration and contact form submissions. | Invalid or missing required inputs should be rejected with appropriate validation feedback. |
| NFR-07 | Reliability | [verify] The application should preserve consistent cart item quantities and calculated totals during cart operations. | The displayed item total should equal unit price multiplied by quantity after 5 consecutive quantity update operations. |
| NFR-08 | Usability | [verify] The application should provide understandable validation feedback for invalid form submissions. | Required-field and invalid-format errors should be visibly displayed when the corresponding invalid input is submitted. |
| NFR-09 | Accessibility | [verify] Interactive controls should be operable using a keyboard. | Main navigation, form inputs, buttons and product actions should be reachable and operable using keyboard navigation. |
| NFR-10 | Error Handling | [verify] The application should provide an understandable response when an operation fails. | Failed form submissions and unsuccessful protected API requests should produce an error response or visible error message instead of silently failing. |

## 6. Open Questions

### Registration and Authentication

- [verify] The application accepted repeated registration attempts using an email address that had already been used for previous registrations. The expected duplicate email handling requires further investigation.
- [verify] Login behaviour has been inconsistent. Some attempts using the same credentials returned "Invalid credentials", while a later attempt using those credentials succeeded.
- [verify] The exact successful password-recovery behaviour has not been established.

### My Account

- [verify] Earlier Unauthorized observations for profile update/password change were not reproduced in the latest captures; repeat testing across fresh sessions is needed to establish consistency.
- [verify] Successful Two-Factor Authentication activation has not been tested.
- [verify] Invoice generation and invoice details have not been verified.
- [verify] Message viewing and reply functionality have not been verified.

### Checkout and Administration

- [verify] Payment processing, order placement, invoice generation and order confirmation have not been tested.
- [verify] Administrative functionality and permissions have not been verified.

### Non-Functional Requirements

- [verify] Proposed performance targets require measurement through execution.
- [verify] Compatibility with browsers other than the tested Chrome environment requires verification.
- [verify] Responsive behaviour at the specified viewport widths requires verification.
- [verify] Keyboard accessibility requires verification.

## 6. A3 SRS-R1 Review Outcome

This SRS v1.1 incorporates the ten decisions recorded in `docs/00-ai-review-log.md` under SRS-R1. The review preserves the distinction between (a) a visible control or page, (b) a verified successful operation, and (c) an observed error or potential defect.

Key reviewed observations:
- Registration date input, email validation and product details were manually checked.
- Guest checkout displays a registration/signup prompt.
- Later live captures showed profile update HTTP 200 and password change HTTP 200 after an initial HTTP 422 validation response; the earlier Unauthorized observation was not reproduced.
- The 2FA QR/manual setup interface and empty TOTP rejection were verified. Successful activation is not claimed.
- The Invoices page and table headings were visible, but no invoice records were present; invoice generation is not claimed.
- Duplicate registration API behaviour (HTTP 409) is kept separate from inconsistent UI login/re-login observations.
- Browser support claims are limited to the specific automation journeys executed in Chromium, Firefox and WebKit; this is not a blanket cross-browser certification.

See `docs/00-ai-review-log.md` for the individual finding, decision and rationale.


## 8. A7 Live Verification Status (v1.2)

The A7 live-verification evidence has been updated using the supplied DevTools Network screenshots and existing UI evidence. Twelve verification observations are documented in `docs/evidence/live-verification.md`.

### Confirmed live Network observations

| Evidence ID | Operation | Observed result |
|---|---|---|
| NET-01 | `QUERY /products` | HTTP 200 OK; product-list response data captured |
| NET-02 | `QUERY /products/search` with `hammer` | HTTP 200 OK; response contains matching products and the UI displays six results |
| NET-03 | `GET /products/{productId}` | HTTP 200 OK |
| NET-04 | `POST /carts/{cartId}` | HTTP 200 OK |
| NET-05 | `POST /users/register` | HTTP 201 Created |
| NET-06 | `POST /users/login` | HTTP 200 for successful login; HTTP 401 for invalid credentials |
| NET-07 | `POST /users/register` with an existing email | HTTP 409 Conflict |
| NET-08 | `POST /messages` | HTTP 200 OK |
| NET-09 | `PUT /users/{userId}` | HTTP 200 OK; response indicates success |
| NET-10 | `POST /users/change-password` | HTTP 422 for a password reported as appearing in a data leak; a later attempt returned HTTP 200 and a success message |

**Method evidence note:** Chrome DevTools displays `QUERY` as the Request Method for NET-01 and NET-02. This is the value recorded in the screenshots and is preserved here rather than being inferred as `GET`.

### Updated account observations

- Profile update succeeded with HTTP 200 in the newly supplied capture; the earlier Unauthorized observation was not reproduced.
- Password change returned HTTP 422 for a password reported as appearing in a data leak, then HTTP 200 on a later attempt. The earlier Unauthorized observation was not reproduced.
- Two-Factor Authentication setup UI was visible; successful TOTP activation is not established.
- The Invoices page displayed an empty table; invoice generation is not established.
- The Messages page displayed an empty state; message reading/reply behaviour is not established.

**A7 closure status:** A7 documentation and evidence deliverables are complete. All ten requested Network evidence groups (NET-01 through NET-10) are represented in the organized evidence folder. This closure does not claim that every application feature is fully tested or that later automation tasks are complete. See `docs/evidence/live-verification.md` for the full matrix and security notes.
