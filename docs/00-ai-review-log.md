# AI Review Log — Toolshop QA Project

This log records review findings and decisions based on the manual application verification reported by the tester and the project evidence available at the time of review. A decision records how the SRS was treated; it does not imply that an unverified downstream workflow was tested.

## Decision Categories

- **Accepted:** The requirement accurately represents the verified behaviour and is retained.
- **Changed:** The requirement or its acceptance criterion is clarified to reflect the verified behaviour, observed limitation, or defect.
- **Rejected:** A finding is rejected because it is unsupported or contradicted by evidence.

## SRS-R1 — SRS review (A3)

| Review ID | Finding ID | Reviewed Item | Finding | Severity | Decision | Reason / Evidence |
|---|---|---|---|---|---|---|
| SRS-R1 | SRS-F01 | FR-AUTH-03 | Registration date-of-birth input and its accepted date representation were manually checked. | Low | Accepted | The SRS requirement is retained because the observed date field and YYYY-MM-DD input representation are consistent with the verified registration form. |
| SRS-R1 | SRS-F02 | FR-AUTH-04 | Registration email validation was manually checked; the field is rendered as a text input, so the requirement must describe validation behaviour rather than rely on HTML input type. | Medium | Changed | Clarified the requirement around the observed validation outcome. The UI input type alone is not evidence that email validation is absent. |
| SRS-R1 | SRS-F03 | FR-PROD-05 | Product details expose the selected product's description and available product information. | Low | Accepted | Retained as an availability-based requirement; fields not supplied for a product are not assumed to exist. |
| SRS-R1 | SRS-F04 | FR-CHK-02, FR-CHK-03 | Guest checkout displays a signup/registration prompt before the guest can continue. | Medium | Changed | Acceptance criteria are limited to the verified guest prompt and registration gate. Payment/order completion is outside this verified result. |
| SRS-R1 | SRS-F05 | FR-ACC-08 | The profile update control is present, but update attempts returned an "Unauthorized" response. | High | Changed | The SRS distinguishes the presence of the update control from successful profile modification. The observed Unauthorized result is recorded as a potential defect, not a successful update. |
| SRS-R1 | SRS-F06 | FR-ACC-09 | The password-change form is present, but change attempts returned an "Unauthorized" response, including an empty-field attempt. | High | Changed | The requirement records the visible form separately from successful password change. Successful change is not claimed. |
| SRS-R1 | SRS-F07 | FR-ACC-10–14 | The 2FA section displays a QR code, manual setup key and TOTP verification control; an empty TOTP submission is rejected with "Invalid TOTP code. Try again." | Medium | Accepted | These verified interface and empty-input behaviours remain in scope. Successful activation is explicitly not claimed by this finding. |
| SRS-R1 | SRS-F08 | FR-ACC-15–16 | The Invoices page and invoice table headings are visible, but no invoice records were present during verification. | Medium | Changed | The SRS retains page/table availability and does not imply that invoice generation or populated invoice details were verified. |
| SRS-R1 | SRS-F09 | FR-AUTH-01, FR-AUTH-07, API registration contract | Duplicate registration and login using the same credentials showed inconsistent UI behaviour in manual exploration; the API contract returns HTTP 409 for a duplicate registration. | High | Changed | The API's duplicate-registration response is recorded separately from the inconsistent UI observation. The login/re-login observation remains an investigation item and is not silently classified as expected behaviour. |
| SRS-R1 | SRS-F10 | NFR-03, ASM-05 | The SRS originally described Chrome/Edge compatibility, while the automation matrix exercises Chromium, Firefox and WebKit. | Medium | Changed | Browser compatibility claims are restricted to the browsers and journeys actually exercised by the project. A successful test run on selected tests is not a blanket compatibility guarantee. |

## Review Summary

- SRS-R1 decisions recorded: **10**
- Accepted: **3**
- Changed: **7**
- Rejected: **0**
- Human review basis: the tester confirmed that the listed application areas had been manually checked and that working behaviour and observed bugs should be reflected in the project records.
- Limitations retained: successful profile update, successful password change, successful 2FA activation, invoice generation, payment/order completion, and fully consistent login/re-login behaviour are not claimed as successful unless separately evidenced.

## Update History

| Version | Description |
|---|---|
| 1.0 | Initial review log template created during A1 |
| 1.1 | Added ten SRS-R1 findings and decisions based on manual verification reported by the tester |

## A8 — Architecture Decision Records (ADR)

| ADR | Decision | Status | Reason / Evidence |
|---|---|---|---|
| ADR-0001 | Use Playwright with JavaScript for UI and API automation. | Accepted | The repository already uses Playwright and the assignment requires browser-based automation; the selected framework supports Chromium, Firefox, WebKit and APIRequestContext. |
| ADR-0002 | Use a hybrid test-data strategy: dedicated synthetic account for login scenarios and unique generated users for registration tests; use only documented safe setup/cleanup. | Accepted with safeguards | Reduces shared-state interference and protects credentials. A7 must still verify runtime authentication behaviour. |


## A7 — Live verification update (2026-12-26)

The later DevTools captures supplement, and where applicable supersede the earlier exploratory observations recorded in SRS-R1. The earlier entries remain as historical observations; they must not be read as the final result of the later attempts.

| Area | Later captured result | Interpretation |
|---|---|---|
| Product listing (NET-01) | Request shown as `QUERY`; HTTP 200 | Listing response captured. Record the displayed method exactly; do not relabel it as GET. |
| Search (NET-02) | Request shown as `QUERY`; HTTP 200 | Search response captured. Record the displayed method exactly. |
| Product details (NET-03) | HTTP 200 | Product details response captured. |
| Add to cart (NET-04) | HTTP 200 | Cart action response captured. |
| Registration (NET-05) | HTTP 201 | Registration response captured. |
| Login (NET-06) | Successful attempt HTTP 200; invalid attempt HTTP 401 | Both successful and rejected login responses captured. |
| Duplicate registration (NET-07) | HTTP 409 | Conflict response captured for duplicate registration. |
| Contact (NET-08) | HTTP 200 | Contact submission response captured; attachment UI observations remain separate. |
| Profile update (NET-09) | HTTP 200 | Later captured profile update succeeded; earlier Unauthorized observation is not the final outcome for this later attempt. |
| Password change (NET-10) | HTTP 422 on one attempt; HTTP 200 on a later attempt | Validation failure followed by a successful response; do not claim a persistent Unauthorized defect from these later captures. |

These captures document the observed requests and responses at the time of testing. They do not establish complete feature coverage, cross-session reliability, or successful automated authentication in Playwright.

## A8 — Architecture Decision Records

| ADR | Recommended decision | Rationale | Safeguard / follow-up |
|---|---|---|---|
| ADR-0001 | Use Playwright with JavaScript for UI and API automation. | Matches the existing repository and supports Chromium, Firefox, WebKit, APIRequestContext, traces and CI reporting. | Keep browser-specific results separate; avoid unnecessary Page Object abstraction. |
| ADR-0002 | Use a hybrid test-data strategy: dedicated synthetic account for login/session scenarios and unique generated users for registration tests. | Reduces shared-state interference and avoids reusing one registration identity across tests. | Keep credentials in ignored `.env`/CI secrets; use only documented safe setup/cleanup; validate automated login/session handling in B5. |

The ADRs are prepared as project recommendations and require project-owner review/sign-off. Their safeguards are part of the decision, not optional implementation details.
