# A7 — Live Verification Report

**Application:** Toolshop (`https://practicesoftwaretesting.com/`)  
**Verification date:** 26 December 2026  
**Browser:** Google Chrome (DevTools Network)  
**Evidence source:** User-supplied UI and Network screenshots, existing `feature-inventory.md`, and the supplied OpenAPI specification.  
**Evidence handling:** Packaged screenshots are sanitized where sensitive values were visible. No raw HAR is included.

## 1. Network verification results

| Evidence ID | Action | Observed request | Observed result | Evidence | Status |
|---|---|---|---|---|---|
| NET-01 | Open product listing | `QUERY https://api.practicesoftwaretesting.com/products` | HTTP 200 OK; response contains a product-list `data` array, including product details such as name, description and price | `network/NET-01-product-list-*` | **Verified** |
| NET-02 | Search `hammer` | `QUERY https://api.practicesoftwaretesting.com/products/search` | HTTP 200 OK; response contains matching product records; UI displays “Searched for: hammer” and six products | `network/NET-02-search-*` | **Verified** |
| NET-03 | Open product details | `GET /products/{productId}` | HTTP 200 OK; product details response visible for Claw Hammer with Shock Reduction Grip | `network/NET-03-product-details-*` | Verified |
| NET-04 | Add product to cart | `POST /carts/{cartId}` | HTTP 200 OK; cart-related request captured | `network/NET-04-add-to-cart-*` | Verified |
| NET-05 | Register a new user | `POST /users/register` | HTTP 201 Created; registration response captured. Personal data is redacted in the packaged response screenshot | `network/NET-05-registration-*` | Verified |
| NET-06 | Login | `POST /users/login` | Successful login: HTTP 200; invalid-credential attempt: HTTP 401. Token response is redacted | `network/NET-06-login-*`, `network/NET-06-invalid-login-*` | Verified |
| NET-07 | Duplicate registration | `POST /users/register` | HTTP 409 Conflict; response indicates a customer with this email already exists | `network/NET-07-duplicate-registration-*` | Verified |
| NET-08 | Contact submission | `POST /messages` | HTTP 200 OK; response capture supplied. Existing UI evidence also shows attachment validation: empty TXT accepted, non-empty TXT and PDF rejected | `network/NET-08-contact-submission-*`, `network/NET-08-empty-txt-attachment-ui.png` | Verified for submission; attachment validation is UI-observed |
| NET-09 | Profile update | `PUT /users/{userId}` | HTTP 200 OK; response body `{"success":true}` and UI success message. Unauthorized was not reproduced in the latest capture | `network/NET-09-profile-update-*` | Verified success |
| NET-10 | Password change | `POST /users/change-password` | First attempt: HTTP 422 Unprocessable Content because the chosen new password was reported as appearing in a data leak. Later attempt: HTTP 200 and UI displayed a successful password update message | `network/NET-10-password-change-*` | Verified validation + success |

**Important method note:** The Chrome DevTools screenshots for NET-01 and NET-02 explicitly display the Request Method as `QUERY`, not `GET`. The report preserves the observed value and does not infer or normalize it to another HTTP method.

## 2. Additional SRS live-verification observations

| Verification ID | Area | Observed behaviour | Evidence / source | Classification |
|---|---|---|---|---|
| LV-01 | Duplicate registration | Duplicate email registration returned HTTP 409 Conflict | NET-07 | Expected conflict handling observed |
| LV-02 | Authentication | Invalid credentials returned HTTP 401; successful login returned HTTP 200 | NET-06 | Both outcomes observed; prior post-logout inconsistency still needs a dedicated repeat test |
| LV-03 | Profile update | Profile update returned HTTP 200 and success response | NET-09 | Previous Unauthorized note was not reproduced; successful update observed |
| LV-04 | Password change | A new password reported as appearing in a data leak returned HTTP 422; a later attempt returned HTTP 200 with success UI message | NET-10 | Validation and successful update observed; Unauthorized not reproduced |
| LV-05 | Two-factor authentication | QR code and manual setup key are displayed; secret has been redacted from shared evidence | `account/two-factor-setup-redacted.png` | Setup UI verified; successful TOTP activation remains unverified |
| LV-06 | Invoices | Invoices page and table headings visible; no invoice records shown | `account/invoices-empty-state.png` | Empty state observed; invoice generation not verified |
| LV-07 | Messages | Messages page empty state displayed | `account/messages-empty-state.png` | Empty state observed; message reading/reply not verified |
| LV-08 | Guest checkout | Guest checkout prompts the user to register before continuing | `ui/checkout-registration-required.png` | Registration prompt verified; full checkout not verified |
| LV-09 | Bangladesh postcode lookup | Postal codes 1205 and 1216 produced unrelated address values during registration exploration | `ui/registration-address-bd-1205.png`, `ui/registration-address-bd-1216.png` | Potential address lookup defect; backend root cause not established |
| LV-10 | Contact attachment validation | Empty TXT accepted; non-empty TXT rejected with “File should be empty”; PDF rejected | `ui/contact-empty-txt-accepted.png`, `ui/contact-nonempty-txt-rejected.png`, `ui/contact-pdf-rejected.png` | UI validation observed |
| LV-11 | Favourites | Add, list and remove actions were manually observed in prior exploration | `feature-inventory.md` and existing My Account evidence | UI observation; corresponding live request pairs not supplied |
| LV-12 | Cart | Add-to-cart request returned HTTP 200; quantity update and removal were observed in UI exploration | NET-04 and existing cart screenshots | Add request verified; quantity/removal network calls not captured |

## 3. Evidence coverage and limitations

All ten requested Network evidence groups, NET-01 through NET-10, now have relevant evidence in the package. NET-01 and NET-02 each include an overview, selected-request Headers, and Response screenshot.

The following are evidence limitations, not blockers to closing the A7 documentation/evidence task:

- NET-08 attachment acceptance/rejection is supported by UI screenshots; separate attachment-upload API request/response evidence was not supplied.
- NET-09 Unauthorized and NET-10 Unauthorized were not reproduced in the latest captures. The report records the actual successful/validation outcomes instead.
- Successful TOTP activation, invoice generation, full checkout completion, and the post-logout login inconsistency remain unverified.
- Favourites and cart quantity/removal have UI observations, but their individual network request pairs were not captured.
- The screenshots show `QUERY` for NET-01 and NET-02. Do not rewrite these as `GET` in downstream reports.

## 4. Security and evidence integrity

- Packaged screenshots have sensitive account values, passwords, authentication tokens, and TOTP setup material redacted where visible.
- No unredacted HAR, cookie, bearer token, password, or TOTP secret is included.
- HTTP status codes and request methods are recorded only where visible in supplied screenshots.
- A request-list screenshot alone is not treated as proof of URL/method; selected request details are included for NET-01 and NET-02.
- A successful UI message is not used to infer backend root cause.
- The earlier profile/password Unauthorized observations were not reproduced in the latest supplied captures.

## 5. A7 completion decision

**A7 — SRS v1.2 live-verification update and evidence organization: COMPLETE.**

Completion basis:
1. SRS v1.2 includes live-verification observations and explicit evidence boundaries.
2. Twelve additional live-verification observations are documented.
3. Network evidence for NET-01 through NET-10 is organized in `docs/evidence/network/`.
4. My Account and UI evidence is organized in `account/` and `ui/`.
5. `openapi.json`, `feature-inventory.md`, this report, and the evidence index are included.

This completion applies to A7's documentation and evidence deliverables only. It does **not** mean all application features are fully tested, all candidate defects are confirmed, or later B-series automation tasks are complete.
