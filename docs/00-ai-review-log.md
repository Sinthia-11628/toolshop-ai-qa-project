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


## STRATEGY-R1 — QA Strategy review (A10)

**Project Owner approval:** On **2026-12-26**, the Project Owner explicitly approved all ten recommended decisions (F01–F10) and the overall A10 QA Strategy v2 approach. The table below records the final owner-approved dispositions. Approval of a strategy does not constitute execution evidence for planned tests.

| Review ID | Finding ID | Finding | Severity | Final Decision | Owner-approved reason / evidence / action |
|---|---|---|---|---|---|
| STRATEGY-R1 | STRATEGY-R1-F01 | Earlier Unauthorized observations for profile/password operations could be misreported as current blanket defects. | High | Changed | Preserve the earlier observations as historical context. A7 NET-09 profile update returned HTTP 200; NET-10 password change returned HTTP 422 for validation and later HTTP 200 for a successful request. These captured responses do not prove every account scenario. |
| STRATEGY-R1 | STRATEGY-R1-F02 | Duplicate registration and login-after-logout inconsistency could be conflated. | High | Changed | NET-07 records duplicate registration returning HTTP 409. Keep the reported login/logout/login inconsistency as a separate lifecycle investigation; the duplicate-registration response does not resolve it. |
| STRATEGY-R1 | STRATEGY-R1-F03 | Postcode lookup may populate an unexpected Bangladesh address. | Medium | Changed | Treat the 1205/1216 observation as a possible discrepancy only. No conclusive API-to-UI comparison establishes cause or root defect. Reproduce and compare sanitized response and displayed value. |
| STRATEGY-R1 | STRATEGY-R1-F04 | Payment submission and paid-order completion are unverified. | Medium | Changed | The strategy may cover the verified checkout journey through the payment stage, but must stop before payment submission. No real payment or production order is permitted. A sandbox requires separate explicit authorization. |
| STRATEGY-R1 | STRATEGY-R1-F05 | Admin functionality and permissions are not confirmed as part of the customer-focused assignment scope. | Medium | Accepted | Keep Admin functionality out of the current committed test scope until scope and authorized access are confirmed. Do not infer requirements from API names alone. |
| STRATEGY-R1 | STRATEGY-R1-F06 | Cross-browser claims could exceed the available evidence. | Medium | Changed | Run the selected P1 UI suite on Chromium, Firefox and WebKit and report exact test/browser outcomes. Do not claim blanket compatibility across every feature or branded browser. |
| STRATEGY-R1 | STRATEGY-R1-F07 | Performance expectations need measurable, clearly qualified targets. | Medium | Changed | Use the proposed 3-second project targets for homepage/search/filter and collect five measurements per selected operation. Report the individual results and median. These are project targets, not vendor SLAs or measured results until executed. |
| STRATEGY-R1 | STRATEGY-R1-F08 | Accessibility checks should be scoped and prioritized consistently with the SRS. | Medium | Changed | Treat accessibility as P2 under the current SRS NFR-09. Keep automated axe findings and manual keyboard observations distinct; do not claim accessibility compliance from a smoke scan. |
| STRATEGY-R1 | STRATEGY-R1-F09 | Entry/exit criteria and P1 traceability must be measurable without overstating completion. | High | Changed | Use explicit entry, exit and suspension criteria in the approved strategy. B10 remains a separate deliverable; do not claim 100% requirement-to-scenario-to-case-to-automation traceability until the complete matrix is evidenced. |
| STRATEGY-R1 | STRATEGY-R1-F10 | Roles and safe suspension conditions need to reflect an individual project and real test risks. | Medium | Changed | The tester is also the Project Owner; AI drafts/reviews but does not verify execution or approve on the user's behalf. Suspend tests that risk real payment, another user's data, exposed secrets/personal data, or unsafe destructive API actions. |

### STRATEGY-R1 decision summary

- Findings reviewed and approved: **10**
- Accepted: **1** — STRATEGY-R1-F05
- Changed: **9** — STRATEGY-R1-F01–F04 and STRATEGY-R1-F06–F10
- Rejected: **0**
- Approval date: **2026-12-26**
- Approval basis: Project Owner explicitly approved all ten recommended decisions and the overall A10 QA Strategy v2 approach.

## Review Log Update History

| Version | Description |
|---|---|
| 1.3 | Added the Project Owner-approved STRATEGY-R1 decisions and finalized A10 QA Strategy v2 on 2026-12-26. |


## B1 — Test Plan review (B1-R1)

**Project Owner approval:** On **2026-12-26**, the Project Owner approved all seven proposed B1 review decisions. The dispositions below are the approved decisions. Approval of this plan does not mean planned tests have been executed.

| Review ID | Finding | Severity | Final Decision | Owner-approved reason / required action |
|---|---|---|---|---|
| B1-R1 | The original scope could imply that all 2FA, invoice and message workflows are fully testable. | High | Changed | Limit testing to visible and specifically verified behaviour. Successful 2FA activation, invoice generation/population, and unverified message workflows remain outside the verified claim unless separately evidenced. |
| B1-R2 | “API operations documented in OpenAPI” is too broad and could silently include Admin or unsafe operations. | High | Changed | Limit API testing to documented customer-facing operations that are within the approved SRS scope and safe/authorized to exercise. Admin/reporting and unconfirmed operations are excluded pending scope/access approval. |
| B1-R3 | Roles in the draft describe a QA engineer/student and instructor/reviewer, which do not match the individual project governance. | Medium | Changed | The Tester is also the Project Owner and is responsible for test execution/evidence and decisions. The AI assistant provides drafting/review support only. Playwright/GitHub Actions provide automation/CI support, not approval. |
| B1-R4 | Entry criteria are too general to determine whether a test may safely start. | High | Changed | Apply the measurable A10 entry criteria: site reachable in three consecutive checks; relevant SRS IDs and acceptance criteria identified; relevant OpenAPI contract available; synthetic account and required environment variables ready; required browser project installed and launchable; isolated safe test data; and each P1 case has preconditions, data and an observable expected result. |
| B1-R5 | Exit criteria do not adequately define P1 execution, defect handling, browser/API/performance evidence or limitations. | High | Changed | Report actual execution status for 100% of planned P1 cases; link failed P1 cases to a defect or documented accepted risk; obtain a documented Project Owner release decision for any Critical/High defect; report selected P1 UI results separately for Chromium, Firefox and WebKit; retain sanitized API evidence; collect five measurements per selected performance operation; and distinguish verified, partially verified, unverified and out-of-scope behaviour. |
| B1-R6 | The deadline-driven schedule does not show dependencies between B1–B11. | Low | Changed | Use the task dependency sequence in the plan. Record actual dates and progress; do not invent dates or imply later tasks are complete. |
| B1-R7 | Risk management only points to the strategy and is not self-contained in the test plan. | Medium | Accepted | Retain the A10 risk register IDs R-01–R-08 and include concise risk/mitigation details in B1, consistent with the approved QA Strategy v2. |

### B1-R1 decision summary

- Findings reviewed and approved: **7**
- Accepted: **1** — B1-R7
- Changed: **6** — B1-R1–B1-R6
- Rejected: **0**
- Approval date: **2026-12-26**
- Approval basis: Project Owner explicitly approved the seven proposed decisions.

## Review Log Update History

| Version | Description |
|---|---|
| 1.4 | Added the Project Owner-approved B1-R1 decisions and finalized `docs/08-test-plan.md` on 2026-12-26. |


## B2 — Acceptance scenario review (B2-R1)

**Project Owner approval:** On **2026-12-26**, the Project Owner approved all seven proposed B2 review decisions. The dispositions below are the approved decisions. This review validates scenario design and requirement mapping; it does not mean the scenarios have been executed or passed.

| Review ID | Finding | Severity | Final Decision | Owner-approved reason / required action |
|---|---|---|---|---|
| B2-R1 | Account scenarios mapped Profile, 2FA, Invoices and Messages to incorrect FR-ACC IDs and omitted explicit Profile coverage. | High | Changed | Align tags with SRS v1.2: FR-ACC-06–10 cover Profile and 2FA section entry; FR-ACC-11–14 cover 2FA setup controls/empty-code validation; FR-ACC-15–16 cover Invoices; FR-ACC-17–18 cover Messages. Add a distinct Profile information/control scenario. |
| B2-R2 | The quantity scenario used quantity two for the cart-count assertion, while FR-PROD-08 explicitly specifies quantity one. | Medium | Changed | Add a quantity-one Add to Cart scenario that checks the cart-count increase; retain a separate quantity-selector scenario for choosing quantity two. |
| B2-R3 | Performance scenarios required every run to be within three seconds, inconsistent with approved B1 measurement/reporting. | Medium | Changed | Record five individual measurements and median per selected operation; compare the median with the proposed three-second project target. Do not call it a vendor SLA or report unexecuted results. |
| B2-R4 | Browser compatibility scenario conflated SRS Chrome/Edge support with the B1 Chromium/Firefox/WebKit automation matrix. | High | Changed | Keep Chrome and Edge SRS checks distinct from selected P1 automation results on Chromium, Firefox and WebKit. Do not infer branded-browser compatibility from a different engine/project. |
| B2-R5 | Negative and boundary coverage needed clearer alignment with documented API contracts and verified SRS behaviour. | Medium | Changed | Clarify existing negative scenarios; add a missing-required-`q` API contract inspection that captures actual response and compares it with OpenAPI without inventing an unspecified status; explicitly cover quantity-one boundary behaviour. Add no unsupported expected status or application behaviour. |
| B2-R6 | Several scenarios had vague preconditions, data and observable outcomes. | Medium | Changed | Clarify signed-in/signed-out state, synthetic account/data, isolated cart, relevant page, request and observable result. Keep detailed test-case steps and data in B3. |
| B2-R7 | NFR-06, NFR-08 and NFR-10 overlapped in validation/error-handling intent. | Low | Changed | Separate input rejection (NFR-06), field-specific understandable validation feedback (NFR-08), and observable failure handling (NFR-10) so the checks are not counted as duplicate coverage. |

### B2-R1 decision summary

- Findings reviewed and approved: **7**
- Accepted: **0**
- Changed: **7** — B2-R1–B2-R7
- Rejected: **0**
- Approval date: **2026-12-26**
- Approval basis: Project Owner explicitly approved all seven proposed decisions.
- Updated feature files: `auth.feature`, `catalog.feature`, `cart-checkout.feature`, `account-contact.feature`, `api.feature`, and `nfr.feature`.
- Scenario count after approved additions/splits: **55** (the original 52 scenarios plus two distinct Profile scenarios and one separate quantity-one/quantity-selector split).
- Execution status: **Not run as part of B2 review.** No pass/fail result is claimed.

## Review Log Update History

| Version | Description |
|---|---|
| 1.5 | Added the Project Owner-approved B2-R1 decisions and revised the six acceptance feature files on 2026-12-26. |


## B3 — Test case review (B3-R1)

**Project Owner approval:** On **2026-12-26**, the Project Owner approved all seven proposed B3 review decisions as **Change**. The updates below revise test design and requirement mapping; they do not indicate test execution or passing results.

| Review ID | Finding | Severity | Final Decision | Owner-approved action applied |
|---|---|---|---|---|
| B3-R1 | Account test cases used obsolete FR-ACC mapping and omitted FR-ACC-15–18. | High | Changed | Reassigned TC-059–TC-067 to Profile and 2FA requirements FR-ACC-06–14; added TC-097–TC-100 for Invoices and Messages FR-ACC-15–18. |
| B3-R2 | Generic preconditions and steps were not executable. | High | Changed | Replaced generic templates with page-, data-, action- and observation-specific instructions; API cases identify method/path/authentication and sanitized evidence. |
| B3-R3 | Password minimum-length cases overlapped and did not use adjacent boundary values. | Medium | Changed | TC-005 checks the stated password rule with a valid value; TC-096 checks 7, 8 and 9 characters with other character-class conditions held constant. |
| B3-R4 | Checkout cases repeated the same generic CTA/prompt assertions. | Medium | Changed | Separated cart control visibility, authenticated checkout entry, guest registration prompt and guest access gate while retaining the relevant SRS IDs. |
| B3-R5 | API cases combined multiple status outcomes in one expected result. | High | Changed | Existing API cases focus on successful outcomes; added separate duplicate registration (409), invalid registration (422), invalid login (401) and unauthenticated protected-resource cases. Added a missing-`q` contract inspection without assuming an undocumented status. |
| B3-R6 | NFR performance and browser tests did not follow approved B1 criteria. | Medium | Changed | Performance cases record five measurements and median against the proposed 3-second target; Chrome/Edge SRS checks are explicitly separate from Chromium/Firefox/WebKit automation results. |
| B3-R7 | Some cases implied unverified functionality was fully testable. | High | Changed | 2FA cases are limited to visible setup controls and empty-code validation; invoice cases check navigation/table headers only; messages cases check navigation/empty state only; password recovery is limited to page/input validation. |

### B3 review outcome

- Findings reviewed and approved: **7**
- Changed: **7** — B3-R1–B3-R7
- Accepted: **0**
- Rejected: **0**
- Approval date: **2026-12-26**
- Test cases after review: **107** (96 existing rows retained/revised plus 11 additional cases).
- Execution status: all cases remain **Not Run**; evidence remains **Not captured** unless later updated by an actual test run.
- This review does not claim 100% traceability, successful 2FA activation, invoice generation, message reply, password recovery completion, payment or paid-order completion.

| Version | Description |
|---|---|
| 1.6 | Added Project Owner-approved B3-R1 decisions and revised `docs/10-test-cases.csv` on 2026-12-26. |

## B4 — Test-case review (TC-R1)

**Project Owner approval:** All 19 findings below were accepted by the Project Owner. Accepted means the finding and recommended correction were approved; it does not mean the test cases have been executed.

| Review ID | Finding | Severity | Final Decision | Owner-approved action applied |
|---|---|---|---|---|
| TC-R1-01 | TC-068 mapped FR-CON-01 to invoice navigation instead of the Contact form fields. | High | Accepted | Rewrote the steps and pass criterion to verify the five required Contact controls. |
| TC-R1-02 | TC-069 mapped FR-CON-02 to invoice table columns instead of required-field validation. | High | Accepted | Rewrote the case to check each required Contact field independently with the others valid. |
| TC-R1-03 | TC-070 mapped FR-CON-03 to Messages navigation instead of email validation. | High | Accepted | Rewrote the case for invalid and syntactically valid synthetic email inputs. |
| TC-R1-04 | TC-071 mapped FR-CON-04 to the Messages empty state instead of subject selection. | Medium | Accepted | Rewrote the case to inspect available subject options and selected-option retention. |
| TC-R1-05 | TC-072 did not exercise the FR-CON-05 message-field validation. | High | Accepted | Rewrote the case to compare empty and non-empty message values without submitting a valid contact form. |
| TC-R1-06 | TC-073 mapped FR-CON-06 attachment rules to empty mandatory-field submission. | Medium | Accepted | Rewrote the case to check the prepared empty and non-empty `.txt` files. |
| TC-R1-07 | TC-074 mapped FR-CON-07 PDF rejection to malformed-email validation. | Medium | Accepted | Rewrote the case to attach a harmless PDF and verify rejection. |
| TC-R1-08 | TC-075 mapped FR-CON-08 successful submission to subject-option inspection. | High | Accepted | Rewrote the case to submit synthetic valid data once and capture the documented observed response and UI outcome. |
| TC-R1-09 | TC-076–TC-079 were API cases whose steps and expected results described Contact form procedures. | High | Accepted | Rewrote them as documented products, product search, product detail and category API requests. |
| TC-R1-10 | TC-020 required exactly six search results despite live catalog variability. | Medium | Accepted | Removed the fixed count and retained matching-result verification. |
| TC-R1-11 | TC-027 omitted numeric price-range boundaries and a selected-range result criterion. | Medium | Accepted | Added the live control's min/max/step and boundary/adjacent-value checks, with range-based expected results. |
| TC-R1-12 | TC-036 and TC-038 were labelled Boundary Value Analysis without boundary checks. | Low | Accepted | Relabelled both as State Transition cases to match their quantity-change actions. |
| TC-R1-13 | TC-048 and TC-050 repeated the same guest signup-prompt assertion. | Low | Accepted | Distinguished the visible guest prompt from the separate restricted-billing assertion. |
| TC-R1-14 | TC-086 recorded performance measurements but had no explicit pass/fail criterion. | Medium | Accepted | Set the approved proposed 3-second project target as a five-run median pass/fail threshold; it is not a vendor SLA. |
| TC-R1-15 | TC-089 used a vague responsive-usability expectation without objective checks. | Medium | Accepted | Added explicit viewport checks for horizontal overflow and visibility/operability of key controls at 375px, 768px and 1366px. |
| TC-R1-16 | Technique labels on TC-006, TC-011, TC-016, TC-019, TC-034, TC-040, TC-094 and TC-095 did not match their actual steps. | Low | Accepted | Corrected the labels to Equivalence Partitioning, State Transition, Checklist, State Transition, Checklist, Checklist, Keyboard Accessibility Checklist and Error Handling Checklist respectively. |
| TC-R1-17 | TC-080 was titled GET `/brands` but its steps and expected result tested GET `/products`. | High | Accepted | Corrected the request, response expectation and technique to the documented brands API contract. |
| TC-R1-18 | TC-087 recorded five search/filter timings but did not make the approved project target a pass/fail criterion. | Medium | Accepted | Made each operation's five-run median pass when at most 3 seconds, retaining individual timings and project-target qualification. |
| TC-R1-19 | TC-088 recorded Chrome/Edge outcomes but did not define a pass/fail result for critical failures. | Medium | Accepted | Defined pass as completing the specified journeys without critical UI or functional failure in both browsers, reporting results separately. |

### TC-R1 decision summary

- Findings reviewed and owner-approved: **19**
- Accepted: **19** — TC-R1-01–TC-R1-19
- Changed: **0**
- Rejected: **0**
- The assignment rubric's target of at least eight reasoned rejected findings remains unmet. No finding was rejected or reclassified to satisfy a quota; obtain genuine owner rejection decisions only if the owner disagrees with future review findings.
- All test cases remain design drafts. This review does not claim that any additional case was executed or passed.

| Version | Description |
|---|---|
| 1.7 | Added the Project Owner-approved TC-R1 decisions and revised test cases for B4. |


## B5 — Framework implementation review

**Project Owner decisions:** The Project Owner approved the following approach on 2026-12-27: use the existing dedicated synthetic account; keep email/password only in local `.env`; fail setup when supplied credentials are rejected; retain API-based cart cleanup; and preserve existing passing tests unless a B5 change requires otherwise.

| Finding | Review observation | Severity | Applied action | Verification status |
|---|---|---|---|---|
| B5-R1 | Global setup previously warned and returned after HTTP 401, which could allow the suite to continue without the requested authenticated state. | High | Changed: HTTP 401 now fails global setup when credentials are configured. | Source reviewed; configured login and auth-state creation succeeded in the targeted authenticated-session run. The rejection branch was not exercised by this run. |
| B5-R2 | The authenticated-page fixture existed but no test consumed it, so storage-state reuse was not exercised by a test. | High | Added an authenticated-session smoke test that opens `/account` through `authenticatedPage`. | `npx playwright test tests/ui/authenticated-session.spec.js --project=chromium` — 1 passed; temporary storage state was created and the fixture opened the account page. |
| B5-R3 | Missing credentials and partially configured credentials were not distinguished. | Medium | Both blank variables allow unrelated tests to run and skip the auth smoke test; only one configured variable causes a clear setup failure. | Source reviewed; partial-configuration behavior was not exercised by the two targeted verification runs. |
| B5-R4 | The example environment file used non-empty instructional placeholder strings, which could be mistaken for usable credentials. | Low | Changed both credential values in `.env.example` to blank and documented the setup rule. | File reviewed. |
| B5-R5 | Auth state is sensitive and must not persist between runs or enter version control. | High | Retained removal before setup and teardown, and confirmed `.gitignore` excludes `playwright/.auth/` and `.env`. | Source/config reviewed; `.env` is not tracked, and `.env` plus `playwright/.auth` are ignored by Git. |

**Verification record:** `npx playwright test tests/ui/authenticated-session.spec.js --project=chromium` — 1 passed; `npx playwright test tests/api/fixtures.spec.js --project=api` — 1 passed. Authentication setup, temporary storage-state creation, account-page access, and isolated cart API cleanup were confirmed. These were targeted tests only; the full suite was not rerun for this verification.
