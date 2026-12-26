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
- Limitations retained: the captured NET-09 profile update and NET-10 password-change success responses are acknowledged, but they do not prove every profile/password scenario. Successful 2FA activation, invoice generation, payment/order completion, and a fully consistent login/re-login lifecycle are not claimed unless separately evidenced.

## Update History

| Version | Description |
|---|---|
| 1.0 | Initial review log template created during A1 |
| 1.1 | Added ten SRS-R1 findings and decisions based on manual verification reported by the tester |
| 1.2 | Added A7 later-evidence clarification and Project Owner-approved final dispositions for all eight DESIGN-R1 findings |

## A8 — Architecture Decision Records (ADR)

| ADR | Decision | Status | Reason / Evidence |
|---|---|---|---|
| ADR-0001 | Use Playwright with JavaScript for UI and API automation. | Accepted | The repository already uses Playwright and the assignment requires browser-based automation; the selected framework supports Chromium, Firefox, WebKit and APIRequestContext. |
| ADR-0002 | Use a hybrid test-data strategy: dedicated synthetic account for login scenarios and unique generated users for registration tests; use only documented safe setup/cleanup. | Accepted with safeguards | Reduces shared-state interference and protects credentials. A7 must still verify runtime authentication behaviour. |

## A7 — Later evidence addendum (2026-12-26)

This addendum preserves the original SRS-R1 findings as observations made at the time, while recording later A7 Network evidence that changes how two findings should be interpreted.

| Earlier SRS-R1 finding | Later evidence | Updated interpretation |
|---|---|---|
| SRS-F05 — Profile update attempts were previously observed returning Unauthorized. | A7 NET-09 profile update returned HTTP 200. | The earlier Unauthorized observation remains part of the historical review record, but it must not be represented as proof that profile update currently always returns Unauthorized. |
| SRS-F06 — Password-change attempts were previously observed returning Unauthorized. | A7 NET-10 password change first returned HTTP 422 for validation and later HTTP 200 for a successful request. | The later successful response supersedes a blanket claim that password change is currently Unauthorized. Validation and remaining authentication/session cases still need separate verification. |

These later responses establish the captured outcomes only. They do not by themselves prove every profile/password scenario or the full authentication lifecycle.

## DESIGN-R1 — Design compliance review (A9)

**Project Owner approval:** All eight final decisions below were approved by the Project Owner on **2026-12-26**. These are project-level review dispositions based on the evidence available; they are not external certification or proof that unverified runtime behaviour works.

| Review ID | Finding ID | Finding | Severity | Final Decision | Owner-approved reason / evidence / action |
|---|---|---|---|---|---|
| DESIGN-R1 | DESIGN-R1-01 | Authentication lifecycle is not fully evidenced end-to-end. | High | Changed | Login success (HTTP 200) and invalid-login response (HTTP 401) are captured, but they do not prove the complete login/logout/login lifecycle. The reported login-after-logout inconsistency remains an evidence gap. Repeat isolated lifecycle tests with sanitized Network captures before claiming session reliability. |
| DESIGN-R1 | DESIGN-R1-02 | Earlier manual checks reported Unauthorized for profile and password operations. | High | Changed | Later A7 evidence supersedes a blanket current Unauthorized claim: NET-09 profile update returned HTTP 200; NET-10 password change returned HTTP 422 for validation and then HTTP 200 for a successful request. Keep the earlier observation as historical context, not a confirmed current defect. Verify remaining validation, authentication and session cases. |
| DESIGN-R1 | DESIGN-R1-03 | Bangladesh postcode lookup may populate incorrect address data. | High | Changed | UI observations for postcodes 1216 and 1205 remain a possible discrepancy. No conclusive API-response-to-UI comparison establishes the source or root cause. Reproduce and compare sanitized API response with UI before confirming a defect. |
| DESIGN-R1 | DESIGN-R1-04 | Payment and order completion are not verified. | Medium | Accepted | Checkout stopped at the registration prompt and payment was not attempted. Keep payment/order completion outside verified scope. Use an approved sandbox only if authorized later; do not use production transactions or real payment credentials. |
| DESIGN-R1 | DESIGN-R1-05 | Invoice display cannot be assessed without a completed test order or fixture. | Medium | Accepted | No completed paid test order or fixture is available in the evidence. An empty invoice table is not proof of failed invoice generation; retain the status as partial/unverified. |
| DESIGN-R1 | DESIGN-R1-06 | API contains admin/reporting operations not explicitly covered by the customer-focused SRS. | Medium | Changed | Mark admin/reporting operations as outside or unclear in the currently verified customer scope. Seek scope confirmation before adding them to the test commitment; do not silently expand scope. |
| DESIGN-R1 | DESIGN-R1-07 | UI-to-API traceability is incomplete at requirement level. | Medium | Changed | A7 NET-01–NET-10 Network evidence is available for key journeys. However, complete mapping of every P1 SRS requirement to its scenario, test case, automated test and relevant UI/API evidence has not yet been demonstrated. Continue requirement-level traceability; do not claim 100% P1 coverage until each mapping is recorded. |
| DESIGN-R1 | DESIGN-R1-08 | Browser test runs do not prove full cross-browser compatibility. | Low | Accepted | Evidence covers specific journeys on Chromium, Firefox and WebKit, not every feature/browser combination. State the exact executed test/browser matrix and avoid blanket compatibility claims. |

### DESIGN-R1 decision summary

- Findings reviewed and approved: **8**
- Accepted: **3** — DESIGN-R1-04, DESIGN-R1-05, DESIGN-R1-08
- Changed: **5** — DESIGN-R1-01, DESIGN-R1-02, DESIGN-R1-03, DESIGN-R1-06, DESIGN-R1-07
- Rejected: **0**
- Approval date: **2026-12-26**
- Approval basis: Project Owner explicitly approved the recommended final decision set.

## A7 — Live verification evidence update

The A7 final package includes the organized UI, account, and Network evidence groups. NET-01 and NET-02 overview, headers, and response captures were added after the earlier A7 draft. The live-verification report records observed outcomes rather than assuming expected outcomes. This update supersedes the earlier A7 evidence-pending wording in draft checklists; it does not claim every application feature or downstream automation task is complete.
