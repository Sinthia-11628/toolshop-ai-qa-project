# A9 — Design Compliance Review

**Review basis:** SRS v1.2, API-informed architecture (`02-architecture.md`), conceptual data model (`03-data-model.md`), OpenAPI-derived interface inventory (`04-interfaces.md`) and manually observed UI/network evidence. This is a design-level review, not proof of runtime compliance.

**Project Owner disposition:** The Project Owner reviewed and approved all eight DESIGN-R1 recommended final decisions on **2026-12-26**. The decisions below are final for this review round. “Changed” means the original proposed disposition/action was refined using the later evidence and the Project Owner's review; it does not mean the underlying behaviour has been declared compliant.

## P1 requirement-group compliance matrix

| SRS requirement group | Design status | Evidence / rationale | Required action |
|---|---|---|---|
| Registration and login (`FR-AUTH-01`–`FR-AUTH-14`) | Partial | OpenAPI documents register/login/logout/current-user/refresh operations; UI registration exists. Login after logout has inconsistent manual observations. Login success (HTTP 200) and invalid-login response (HTTP 401) were captured, but these do not establish the complete session lifecycle. | Repeat isolated login/logout/login tests and capture sanitized Network evidence before claiming session reliability; retain negative/duplicate cases. |
| Catalog/search/filter/sort (`FR-CAT-*`) | Compliant at design level / runtime partial | Product, category and brand list/search operations are documented; UI browse/search/filter/sort manually exercised. | Add API/UI assertions and map each P1 ID to an executed test. |
| Product details (`FR-PROD-*`) | Partial | Product detail/specification/related-product operations exist; UI details manually observed. | Verify response-to-UI mapping and negative unknown-ID behaviour. |
| Cart (`FR-CART-*`) | Partial | Cart create/read/add/update/remove operations are documented; UI add/update/remove observed. | Verify cart identity, persistence and quantity boundary behaviour using isolated data. |
| Checkout/payment (`FR-CHK-*`) | Partial / intentionally unverified | Payment check and invoice operations exist; guest checkout displayed registration prompt. Payment completion was not attempted. | Use approved sandbox only; no real payment credentials or production transactions. |
| Favorites (`FR-ACC-*`) | Partial | Favorites list/create/delete operations are documented; UI add/list/remove observed. | Verify authenticated request/response and ownership boundaries. |
| Profile/password (`FR-ACC-*`, `FR-AUTH-*`) | Partial; no current confirmed defect | An earlier manual observation reported `Unauthorized`. Later Network evidence supersedes that as a blanket current result: NET-09 profile update returned HTTP 200; NET-10 password change first returned HTTP 422 for validation and then HTTP 200 for a successful request. These observations do not establish every profile/password scenario, but they do not support treating the operations as a currently confirmed Unauthorized defect. | Retain the earlier observation as historical context; verify remaining validation, authentication and session-lifecycle cases with sanitized evidence. |
| TOTP / 2FA (`FR-ACC-*`) | Partial | `POST /totp/setup` and `/totp/verify` documented; QR/manual key and empty-code rejection observed; successful enablement unverified. | Verify with private test account; never store setup secret in evidence. |
| Invoices (`FR-ACC-*`) | Partial | Invoice endpoints documented; UI table showed no records because no completed paid order was created. | Verify only with sandbox fixture/order. |
| Messages/contact (`FR-CON-*`, account messages) | Partial | Message operations documented; contact form validations manually exercised; account message list empty. | Capture sanitized submission request and verify persistence only in test environment. |
| Registration postcode lookup | Conflict / possible defect; root cause unconfirmed | Postcode lookup endpoint documented; Bangladesh postcodes 1216 and 1205 returned unexpected address data in UI. No API-response-to-UI comparison has established the source of the discrepancy. | Reproduce and compare sanitized API response with UI before filing a confirmed defect or assigning root cause. |
| Browser compatibility (NFR) | Partial | Specific Playwright journeys have been run on Chromium/Firefox/WebKit; this is not full feature compatibility evidence. | Report exact test/browser matrix; do not generalize beyond executed tests. |

## Design elements without a clearly verified SRS requirement

- Product/category/brand administrative CRUD and reporting endpoints.
- Invoice administration and status-management operations.
- Sales stream endpoint and reporting endpoints.
- Image/static asset delivery details.
- Session refresh/expiry semantics beyond the documented endpoint.
- Logging, monitoring, rate limiting and operational alerting.
- Payment provider implementation and payment completion.

## DESIGN-R1 findings — Project Owner approved dispositions

| ID | Severity | Finding | Evidence considered | Final decision | Owner-approved reason / action |
|---|---|---|---|---|---|
| DESIGN-R1-01 | High | Authentication lifecycle is not fully evidenced end-to-end. | Login-after-logout inconsistency; OpenAPI auth endpoints; login HTTP 200 and invalid-login HTTP 401 captures. | Changed | The captured login responses do not prove the full session lifecycle. Keep the finding open as an evidence gap; repeat isolated login/logout/login tests with sanitized Network captures before claiming session reliability. |
| DESIGN-R1-02 | High | Earlier manual checks reported Unauthorized for profile/password operations. | Earlier user observation; later NET-09 profile update HTTP 200; NET-10 password change HTTP 422 validation followed by HTTP 200. | Changed | Later evidence supersedes a blanket current Unauthorized claim. Retain the earlier observation as historical context, but do not classify this as a confirmed current defect. Verify remaining validation/authentication and session cases. |
| DESIGN-R1-03 | High | Bangladesh postcode lookup may populate incorrect address data. | UI screenshots for postcodes 1216 and 1205; postcode lookup endpoint; no conclusive API/UI comparison. | Changed | Keep as a possible discrepancy only. Reproduce and compare sanitized API response with the UI before confirming a defect or inferring root cause. |
| DESIGN-R1-04 | Medium | Payment and order completion are not verified. | Checkout stopped at registration prompt; payment was not attempted. | Accepted | Payment/order completion remains outside the verified scope. Use an approved sandbox only if this work is authorized later; do not use production transactions or real payment credentials. |
| DESIGN-R1-05 | Medium | Invoice display cannot be assessed without a completed test order or fixture. | Empty invoice table; invoice API operations; no completed paid test order/fixture. | Accepted | Keep invoice behaviour classified as partial/unverified. An empty invoice table without a qualifying order is not evidence of failed invoice generation. |
| DESIGN-R1-06 | Medium | API contains admin/reporting operations not explicitly covered by the customer-focused SRS. | OpenAPI endpoint inventory and customer-focused SRS scope. | Changed | Record these operations as outside or unclear in the currently verified customer scope. Seek scope confirmation before adding them to the test commitment; do not silently expand scope. |
| DESIGN-R1-07 | Medium | UI-to-API traceability is incomplete at requirement level. | A7 NET-01–NET-10 Network evidence is available for key journeys, alongside OpenAPI and UI evidence; complete mapping of every P1 requirement to its test and request/response evidence is not established. | Changed | Update the finding to acknowledge the available Network captures. Continue requirement-level traceability for all P1 requirements; do not claim complete coverage until each mapping is recorded. |
| DESIGN-R1-08 | Low | Browser test runs do not prove full cross-browser compatibility. | Execution evidence covers specific journeys on Chromium/Firefox/WebKit, not every feature and browser combination. | Accepted | Report only the exact executed browser/test matrix. Do not make a blanket cross-browser compatibility claim. |

## Approval record

- **Approver:** Project Owner
- **Approval date:** 2026-12-26
- **Scope:** Final disposition of DESIGN-R1-01 through DESIGN-R1-08.
- **Final decisions:** Accepted — DESIGN-R1-04, DESIGN-R1-05, DESIGN-R1-08; Changed — DESIGN-R1-01, DESIGN-R1-02, DESIGN-R1-03, DESIGN-R1-06, DESIGN-R1-07.
- **Interpretation:** These are project review decisions based on the evidence listed above. They are not external certification, regulatory approval, or proof that unverified runtime behaviour works correctly.
