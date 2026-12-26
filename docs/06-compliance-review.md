# A9 — Design Compliance Review

**Review basis:** SRS v1.2, API-informed architecture (`02-architecture.md`), conceptual data model (`03-data-model.md`), OpenAPI-derived interface inventory (`04-interfaces.md`) and manually observed UI evidence. This is a design-level review, not proof of runtime compliance.

## P1 requirement-group compliance matrix

| SRS requirement group | Design status | Evidence / rationale | Required action |
|---|---|---|---|
| Registration and login (`FR-AUTH-01`–`FR-AUTH-14`) | Partial | OpenAPI documents register/login/logout/current-user/refresh operations; UI registration exists. Login after logout has inconsistent manual observations. | Capture live Network evidence and verify session lifecycle; retain negative/duplicate cases. |
| Catalog/search/filter/sort (`FR-CAT-*`) | Compliant at design level / runtime partial | Product, category and brand list/search operations are documented; UI browse/search/filter/sort manually exercised. | Add API/UI assertions and map each P1 ID to an executed test. |
| Product details (`FR-PROD-*`) | Partial | Product detail/specification/related-product operations exist; UI details manually observed. | Verify response-to-UI mapping and negative unknown-ID behaviour. |
| Cart (`FR-CART-*`) | Partial | Cart create/read/add/update/remove operations are documented; UI add/update/remove observed. | Verify cart identity, persistence and quantity boundary behaviour using isolated data. |
| Checkout/payment (`FR-CHK-*`) | Partial / intentionally unverified | Payment check and invoice operations exist; guest checkout displayed registration prompt. Payment completion was not attempted. | Use approved sandbox only; no real payment credentials or production transactions. |
| Favorites (`FR-ACC-*`) | Partial | Favorites list/create/delete operations are documented; UI add/list/remove observed. | Verify authenticated request/response and ownership boundaries. |
| Profile/password (`FR-ACC-*`, `FR-AUTH-*`) | Conflict / possible defect | User observed `Unauthorized` from profile update and password-change attempts. | Capture sanitized Network evidence; investigate auth/session contract without bypassing controls. |
| TOTP / 2FA (`FR-ACC-*`) | Partial | `POST /totp/setup` and `/totp/verify` documented; QR/manual key and empty-code rejection observed; successful enablement unverified. | Verify with private test account; never store setup secret in evidence. |
| Invoices (`FR-ACC-*`) | Partial | Invoice endpoints documented; UI table showed no records because no completed paid order was created. | Verify only with sandbox fixture/order. |
| Messages/contact (`FR-CON-*`, account messages) | Partial | Message operations documented; contact form validations manually exercised; account message list empty. | Capture sanitized submission request and verify persistence only in test environment. |
| Registration postcode lookup | Conflict / possible defect | Postcode lookup endpoint documented; Bangladesh postcodes 1216 and 1205 returned unexpected address data in UI. | Capture request/response and reproduce before filing a confirmed defect. |
| Browser compatibility (NFR) | Partial | Specific Playwright journeys have been run on Chromium/Firefox/WebKit; this is not full feature compatibility evidence. | Report exact test/browser matrix; do not generalize beyond executed tests. |

## Design elements without a clearly verified SRS requirement

- Product/category/brand administrative CRUD and reporting endpoints.
- Invoice administration and status-management operations.
- Sales stream endpoint and reporting endpoints.
- Image/static asset delivery details.
- Session refresh/expiry semantics beyond the documented endpoint.
- Logging, monitoring, rate limiting and operational alerting.
- Payment provider implementation and payment completion.

## DESIGN-R1 findings for human disposition

| ID | Severity | Finding | Evidence | Proposed decision | Reason / action |
|---|---|---|---|---|---|
| DESIGN-R1-01 | High | Authentication lifecycle is not fully evidenced end-to-end. | Login-after-logout inconsistency; OpenAPI auth endpoints. | Changed | Require sanitized Network captures and isolated repeat tests before claiming session reliability. |
| DESIGN-R1-02 | High | Profile and password operations returned Unauthorized in manual checks. | User observation; protected OpenAPI operations. | Changed | Keep as conflict/possible defect; verify token/cookie and endpoint mapping. |
| DESIGN-R1-03 | High | Bangladesh postcode lookup may populate incorrect address data. | Screenshots for postal codes 1216 and 1205; postcode lookup endpoint. | Changed | Reproduce and compare API response with UI; do not infer source of defect. |
| DESIGN-R1-04 | Medium | Payment and order completion are not verified. | Checkout stopped at registration prompt; payment not attempted. | Accepted | Keep payment completion outside verified scope; use sandbox only if later approved. |
| DESIGN-R1-05 | Medium | Invoice display cannot be assessed without a completed test order or fixture. | Empty invoice table; invoice API operations. | Accepted | Record as partial, not as a failed invoice-generation feature. |
| DESIGN-R1-06 | Medium | API contains admin/reporting operations not explicitly covered by the customer-focused SRS. | OpenAPI endpoint inventory. | Changed | Mark admin/reporting scope as unverified and seek scope confirmation before expanding tests. |
| DESIGN-R1-07 | Medium | UI-to-API traceability is incomplete without DevTools evidence. | OpenAPI contract and UI screenshots do not establish call mapping. | Changed | Add sanitized HAR/request-response evidence for P1 flows. |
| DESIGN-R1-08 | Low | Browser test runs do not prove full cross-browser compatibility. | Execution report contains only specific tested journeys. | Accepted | State exact browser/test matrix and avoid blanket compatibility claims. |

**Owner action:** Review each proposed disposition and update the decision/reason if needed. Findings above are review recommendations, not externally validated root causes.
