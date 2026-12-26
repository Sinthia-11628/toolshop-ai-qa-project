# Toolshop — Feature Inventory

**Application:** Toolshop  
**Website:** https://practicesoftwaretesting.com/  
**Project:** AI-Driven QA Project  
**Task:** A2 — Application Exploration and Requirements Documentation  
**Testing Type:** Manual UI Exploration  
**User Role Explored:** Guest  
**Document Status:** Updated

---

# 1. Homepage

## 1.1 Observed UI Elements

The homepage contains the following elements:

- Toolshop logo
- Home navigation
- Categories navigation
- Contact navigation
- Sign in navigation
- Language selector (EN)
- Promotional banner
- Product listing section
- Footer section

Footer links observed:
- Learn Test Automation
- API Testing
- GitHub

## 1.2 Product Listing

Product cards display the following information:

- Product image
- Product name
- Price
- CO₂ rating indicator
- ECO badge (where applicable)
- Out of stock label (where applicable)

Pagination is available for browsing products.

## 1.3 Search Functionality

**Test ID:** SEARCH-01

**Test Input:** `Hammer`

**Steps performed:**
1. Entered Hammer in the search field.
2. Clicked the Search button.

**Expected Result:** Products matching the search keyword should be displayed.

**Actual Result:**
- Heading displayed: `Searched for: hammer`
- Result count displayed: `6 products found for 'hammer'`
- Six hammer-related products appeared.
- No error message was displayed.

**Status:** Passed

**Evidence:** `search-hammer.png`

## 1.4 Sorting Functionality

The sorting dropdown provides six options:

1. Name (A - Z)
2. Name (Z - A)
3. Price (High - Low)
4. Price (Low - High)
5. CO₂ Rating (A - E)
6. CO₂ Rating (E - A)

| Test ID | Test Scenario | Status |
|---|---|---|
| SORT-01 | Sort by Name (A - Z) | Passed |
| SORT-02 | Sort by Name (Z - A) | Passed |
| SORT-03 | Sort by Price (High - Low) | Passed |
| SORT-04 | Sort by Price (Low - High) | Passed |
| SORT-05 | Sort by CO₂ Rating (A - E) | Passed |
| SORT-06 | Sort by CO₂ Rating (E - A) | Passed |

**Overall Status:** All six sorting options passed.

**Evidence:**
- `sort-options.png`
- `sort-name-ascending.png`
- `sort-name-descending.png`
- `sort-price-descending.png`
- `sort-price-ascending.png`
- `sort-co2-ascending.png`
- `sort-co2-descending.png`

## 1.5 Price Range Filter

**Test ID:** FILTER-PRICE-01

**Observed Feature:**
- Price Range slider is available on the homepage.
- The slider can be adjusted to filter products by price.

**Test performed:**
- Adjusted the price range.
- Checked the product listing after changing the range.

**Status:** Passed

**Evidence:** `filter-price-range.png`

## 1.6 Category Filter

The following product categories were observed:

**Hand Tools**
- Hammer
- Hand Saw
- Wrench
- Screwdriver
- Pliers
- Chisels
- Measures

**Power Tools**
- Grinder
- Sander
- Saw
- Drill

**Other**
- Tool Belts
- Storage Solutions
- Workbench
- Safety Gear
- Fasteners

**Test performed:**
- Selected a category.
- Checked the filtered product listing.
- Unselected the category.

**Status:** Passed

**Evidence:** `filter-category.png`

## 1.7 Brand Filter

The following brands were observed:

- ForgeFlex Tools
- MightyCraft Hardware

**Test performed:**
- Selected a brand filter.
- Checked the product listing.
- Unselected the brand.

**Status:** Passed

**Evidence:** `filter-brand.png`

## 1.8 Sustainability Filter

**Observed Feature:**
- Sustainability checkbox is available.

**Test performed:**
- Selected the sustainability filter.
- Checked the product listing.
- Tested the filter behaviour.

**Status:** Passed

**Evidence:** `filter-sustainability.png`

---

# 2. Product Details Page

## 2.1 Observed Elements

The Product Details page displays:

- Product name
- Product image
- Price
- Description
- Other product information
- Quantity selector
- Add to Cart button

**Status:** Passed

**Evidence:** `product-details.png`

## 2.2 Add to Cart

**Test ID:** CART-ADD-01

**Steps performed:**
1. Opened a product details page.
2. Kept the quantity at 1.
3. Clicked Add to Cart.
4. Checked the cart count.

**Expected Result:** The selected product should be added to the cart.

**Actual Result:**
- Product was added to the cart.
- Cart count updated.

**Status:** Passed

**Evidence:** `add-to-cart.png`

---

# 3. Shopping Cart

## 3.1 Cart Display

**Test ID:** CART-01

**Observed Elements:**
- Product name
- Product image
- Unit price
- Quantity
- Total price
- Remove button

**Test performed:**
- Added a product to the cart.
- Opened the Cart page.
- Checked the product details and displayed prices.

**Status:** Passed

**Evidence:** `cart-product-display.png`

## 3.2 Quantity Update

**Test ID:** CART-02

**Steps performed:**
1. Changed product quantity from 1 to 2.
2. Checked the updated total price.

**Actual Result:**
- Quantity was updated.
- Total price changed accordingly.

**Status:** Passed

**Evidence:** `cart-quantity-update.png`

## 3.3 Remove Product

**Test ID:** CART-03

**Steps performed:**
1. Clicked the Remove button.
2. Checked whether the product was removed.
3. Checked the cart count.

**Actual Result:**
- Product was removed from the cart.
- Cart count updated.

**Status:** Passed

**Evidence:** Removal behaviour was tested. A separate screenshot was not retained.

---

# 4. Checkout

## 4.1 Guest Checkout Restriction

**Test ID:** CHECKOUT-01

**Steps performed:**
1. Added a product to the cart.
2. Opened the Cart page.
3. Clicked Proceed to Checkout.

**Actual Result:**
- The application requested customer registration information before proceeding.
- The guest user could not directly continue to the next checkout stage.

**Observed Behaviour:** Registration is required before continuing checkout.

**Status:** Observed — full checkout flow pending verification.

**Evidence:** `checkout-registration-required.png`

---

# 5. Customer Registration

## 5.1 Registration Form Fields

The Customer Registration page contains the following fields:

| Field | Required |
|---|---|
| First name | Yes |
| Last name | Yes |
| Date of Birth | Yes |
| Country | Yes |
| Postal code | Yes |
| House number | Yes |
| Street | Yes |
| City | Yes |
| State | Yes |
| Phone | Yes |
| Email address | Yes |
| Password | Yes |

## 5.2 Password Requirements

The registration page displays the following password requirements:

- At least 8 characters long.
- Must contain both uppercase and lowercase letters.
- Must include at least one number.
- Must include at least one special symbol.

A password strength indicator is also available.

The displayed strength levels are:

- Weak
- Moderate
- Strong
- Very Strong
- Excellent

## 5.3 Empty Form Validation

**Test ID:** REG-01

**Steps performed:**
1. Opened the Customer Registration page.
2. Clicked Register without entering any information.

**Observed Validation Messages:**
- `First name is required`
- `Last name is required`
- `Please enter a valid date in YYYY-MM-DD format. Date of Birth is required`
- `Country is required`
- `Postcode is required`
- `House number is required`
- `Street is required`
- `City is required`
- `State is required`
- `Phone is required`
- `Email is required`
- Password-related validation messages appeared.

**Status:** Passed

**Evidence:** `registration-empty-validation.png`

## 5.4 Date of Birth Validation

**Test ID:** REG-02

**Test performed:**
- Tested different date input formats and date values.
- Checked date format validation.

**Expected Format:** `YYYY-MM-DD`

**Status:** Passed

## 5.5 Email Validation

**Test ID:** REG-03

The following scenarios were tested:

- Invalid email format.
- Incomplete email format.
- Valid email format.

**Status:** Passed

## 5.6 Password Validation

**Test ID:** REG-04

The following password scenarios were tested:

- Password length validation.
- Uppercase and lowercase letter requirements.
- Number requirement.
- Special character requirement.
- Password strength indicator.

**Observed Result:**
- Password requirements were reflected in the interface.
- Valid password input satisfied the displayed requirements.
- Password strength indicator updated accordingly.
- A valid test password displayed Very Strong strength.

**Status:** Passed, with a requirement inconsistency noted below.

**Evidence:**
- `registration-password-requirements.png`
- `registration-password-length-validation.png`
- `registration-valid-password.png`

## 5.7 Password Length Inconsistency

**Observation:**

The password requirement displayed on the registration form states:

`Be at least 8 characters long`

However, the validation message displayed for a shorter password states:

`Password must be minimal 6 characters long.`

This creates an inconsistency between the displayed password requirement and the validation message.

**Potential Issue ID:** REG-PWD-01

**Expected Result:** The displayed password requirement and actual validation message should specify the same minimum length.

**Actual Result:** The interface displays 8 characters as the requirement but the validation message refers to 6 characters.

**Status:** Needs further verification.

## 5.8 Country and Address Auto-Population

The registration page provides the following instruction:

"Choose your country and enter the postal code and house number. Street, city and state will be filled in automatically."

Two Bangladesh postal code scenarios were tested.

### Test Case 1

**Input:**
- Country: Bangladesh
- Postal code: 1216
- House number: 31/1

**Observed Auto-Populated Values:**
- Street: Braden Burgs
- City: Lucindashire
- State: California

### Test Case 2

**Input:**
- Country: Bangladesh
- Postal code: 1205
- House number: 31/1

**Observed Auto-Populated Values:**
- Street: Isaiah Plains
- City: Zanebury
- State: Colorado

### Defect Identified

**Defect ID:** REG-ADDR-01

**Title:** Incorrect Address Auto-Population for Bangladesh Postal Codes

**Description:** Selecting Bangladesh and entering different postal codes resulted in unrelated Street, City and State values being automatically populated.

**Expected Result:** The automatically populated address information should correspond to the selected country and postal code.

**Actual Result:** Unrelated address information was populated for both tested Bangladesh postal codes.

**Status:** Failed — observed in two test cases.

**Evidence:**
- `registration-address-bd-1216.png`
- `registration-address-bd-1205.png`

## 5.9 Registration Submission

Successful registration and the complete post-registration flow have not yet been verified.

**Status:** Pending Verification

---

# 6. Login

## 6.1 Login Page Elements

The Login page contains:

- Email address field
- Password field
- Password visibility toggle
- Google Sign-in option
- Login button
- Register your account link
- Forgot your Password link

Both Email address and Password fields are required.

**Evidence:** `login-page.png`

## 6.2 Empty Field Validation

**Test ID:** LOGIN-01

**Steps performed:**
1. Opened the Login page.
2. Clicked Login without entering credentials.

**Observed Messages:**
- `Email is required`
- `Password is required`

**Status:** Passed

**Evidence:** `login-empty-validation.png`

## 6.3 Login Validation Tests

The following scenarios were tested:

| Test ID | Scenario | Status |
|---|---|---|
| LOGIN-02 | Invalid email format | Passed |
| LOGIN-03 | Incomplete email format | Passed |
| LOGIN-04 | Empty password | Passed |
| LOGIN-05 | Invalid credentials | Passed |
| LOGIN-06 | Password visibility toggle | Passed |
| LOGIN-07 | Register your account navigation | Passed |
| LOGIN-08 | Forgot your Password navigation | Passed |

**Evidence:**
- `login-invalid-email.png`
- `login-invalid-credentials.png`
- `login-password-visibility.png`

## 6.4 Forgot Password

The Forgot your Password functionality was explored.

The following scenarios were tested:

- Opened the Forgot Password page.
- Tested the form with an empty email field.
- Tested using a syntactically valid but unused test email.

**Status:** Passed

**Evidence:**
- `forgot-password-page.png`
- `forgot-password-validation.png`

## 6.5 Registered User Login

Successful login using a newly registered account and registered-user account functionality have not yet been explored.

**Status:** Pending Verification

---

# 7. Contact Page

## 7.1 Contact Form Fields

The Contact page contains the following fields:

| Field | Required |
|---|---|
| First name | Yes |
| Last name | Yes |
| Email address | Yes |
| Subject | Yes |
| Message | Yes |
| Attachment | No |

The form contains a Send button.

**Evidence:** `contact-form.png`

## 7.2 Empty Form Validation

**Test ID:** CONTACT-01

**Steps performed:**
1. Opened the Contact page.
2. Clicked Send without entering any information.

**Observed Messages:**
- `First name is required`
- `Last name is required`
- `Email is required`
- `Subject is required`
- `Message is required`

**Status:** Passed

**Evidence:** `contact-empty-validation.png`

## 7.3 Email Validation

**Test ID:** CONTACT-02

The following scenarios were tested:

- Invalid email format.
- Incomplete email format.
- Valid email format.

**Status:** Passed

**Evidence:** `contact-invalid-email.png`

## 7.4 Subject Dropdown

**Test ID:** CONTACT-03

**Test performed:**
- Opened the Subject dropdown.
- Inspected the available options.
- Selected a subject option.

**Status:** Passed

## 7.5 Message Validation

**Test ID:** CONTACT-04

**Test performed:**
- Tested the form with an empty Message field.
- Entered a test message.
- Checked whether the required validation error disappeared.

**Status:** Passed

**Evidence:** `contact-message-validation.png`

## 7.6 Attachment Validation

The attachment field displays the following instruction:

"Only files with the txt extension are allowed, and files must be 0kb."

The following test scenarios were performed:

| Test Data | Observed Result |
|---|---|
| Non-empty `.txt` file | Rejected |
| `.pdf` file | Rejected |
| Empty `.txt` file (0 KB) | Accepted |

For rejected files, the following message was displayed:

`File should be empty.`

**Observed Behaviour:**
- Only empty `.txt` files are accepted.
- Non-empty text files are rejected.
- PDF files are rejected.

**Status:** Passed — observed behaviour matches the displayed file restriction.

**Evidence:**
- `contact-nonempty-txt-rejected.png`
- `contact-pdf-rejected.png`
- `contact-empty-txt-accepted.png`

## 7.7 Contact Form Submission

The Contact Form submission scenario was tested.

**Status:** Passed

---

# 8. Test Execution Summary

| Feature Area | Test Result |
|---|---|
| Homepage Search | Passed |
| Product Sorting | Passed — all 6 options |
| Price Range Filter | Passed |
| Category Filter | Passed |
| Brand Filter | Passed |
| Sustainability Filter | Passed |
| Product Details Page | Passed |
| Add to Cart | Passed |
| Cart Display | Passed |
| Cart Quantity Update | Passed |
| Remove Product | Passed |
| Guest Checkout | Registration required |
| Registration Empty Validation | Passed |
| Registration Date Validation | Passed |
| Registration Email Validation | Passed |
| Registration Password Validation | Passed — inconsistency noted |
| Registration Address Auto-Population | Failed |
| Registration Submission | Pending Verification |
| Login Validation | Passed |
| Forgot Password | Passed |
| Contact Form Validation | Passed |
| Contact Attachment Validation | Passed |
| Contact Form Submission | Passed |

---

# 9. Defects and Open Questions

## 9.1 REG-ADDR-01 — Incorrect Address Auto-Population

**Area:** Customer Registration

**Description:** Selecting Bangladesh and entering postal codes 1216 and 1205 resulted in unrelated Street, City and State values.

**Expected Result:** Address information should correspond to the selected country and postal code.

**Actual Result:** Unrelated address information was populated in both test cases.

**Status:** Observed defect — requires further investigation.

## 9.2 REG-PWD-01 — Password Length Requirement Inconsistency

**Area:** Customer Registration

**Description:** The interface displays a minimum password length of 8 characters, but the validation message says a minimum of 6 characters.

**Status:** Needs further verification.

## 9.3 Registration Success Flow

**Question:** What confirmation message or page appears after successful registration?

**Status:** Pending Verification.

## 9.4 Registered User and Admin Areas

Registered-user functionality and admin functionality have not yet been fully explored.

**Status:** Pending Verification.

---

# 10. Evidence Directory

The following screenshots are available in `docs/evidence/`:

### Homepage and Product Listing
- `homepage-top.png`
- `homepage-bottom.png`
- `search-hammer.png`
- `sort-options.png`
- `sort-name-ascending.png`
- `sort-name-descending.png`
- `sort-price-descending.png`
- `sort-price-ascending.png`
- `sort-co2-ascending.png`
- `sort-co2-descending.png`
- `filter-price-range.png`
- `filter-category.png`
- `filter-brand.png`
- `filter-sustainability.png`

### Product Details and Cart
- `product-details.png`
- `add-to-cart.png`
- `cart-product-display.png`
- `cart-quantity-update.png`

### Checkout
- `checkout-registration-required.png`

### Customer Registration
- `registration-form.png`
- `registration-empty-validation.png`
- `registration-password-requirements.png`
- `registration-password-length-validation.png`
- `registration-address-bd-1216.png`
- `registration-address-bd-1205.png`
- `registration-valid-password.png`

### Login and Forgot Password
- `login-page.png`
- `login-empty-validation.png`
- `login-invalid-email.png`
- `login-invalid-credentials.png`
- `login-password-visibility.png`
- `forgot-password-page.png`
- `forgot-password-validation.png`

### Contact
- `contact-form.png`
- `contact-empty-validation.png`
- `contact-invalid-email.png`
- `contact-message-validation.png`
- `contact-nonempty-txt-rejected.png`
- `contact-pdf-rejected.png`
- `contact-empty-txt-accepted.png`

---

**End of Feature Inventory**