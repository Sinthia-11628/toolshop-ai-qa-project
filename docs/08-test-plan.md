# B1 — Test Plan

**Version:** 1.0  
**Status:** Project Owner reviewed and approved  
**Review record:** `docs/00-ai-review-log.md` — B1-R1  
**Related approved strategy:** `docs/07-qa-strategy.md` (QA Strategy v2)

## 1. Objective

Validate the customer-facing Toolshop application and its documented, in-scope API behaviour using risk-based testing. The plan prioritizes P1 user journeys, documented requirements, observed risk areas and safe, reproducible evidence. Test results must reflect actual execution; planned or AI-drafted tests are not passing tests.

## 2. Scope

### 2.1 In scope

- Guest journeys: homepage and product catalogue, search, filters and sorting, product details, cart operations, checkout entry and the observed guest registration prompt.
- Registered-user journeys: registration, login, logout/session behaviour, favourites, visible account pages and safe profile/account operations.
- Contact form fields, validation and attachment behaviour that can be safely exercised.
- Documented customer-facing API operations that map to the approved SRS and can be called safely and with authorization.
- Functional, negative, boundary, validation and exploratory checks for the above.
- Selected P1 UI journeys on Chromium, Firefox and WebKit, with exact browser/test outcomes reported.
- Accessibility smoke checks for selected key pages, including automated axe checks and separate manual keyboard observations.
- Security smoke checks for safe authentication/authorization boundaries and protection of credentials/secrets.
- Selected performance checks for homepage, search and filtering, using five measurements per selected operation and reporting individual values and median.

### 2.2 Scope limitations and out of scope

- Real payment submission, real payment credentials, production transactions and paid-order completion are prohibited. Checkout testing stops before payment submission.
- Admin functionality and Admin/reporting API operations are excluded until scope and authorized access are explicitly confirmed.
- Successful 2FA activation is unverified and is not claimed as covered. Visible setup information and empty/invalid TOTP validation may be checked where safe.
- Invoice generation/population and invoice details are unverified. An empty invoice list is not treated as proof of a defect.
- Message workflows beyond the verified empty-state/page behaviour, including unverified viewing/reply operations, are not claimed as covered.
- Third-party behaviour not represented by the available application/API evidence is excluded.
- No claim of complete browser compatibility, security certification, accessibility compliance or load capacity is made from limited smoke/selected testing.
- Unit testing is conditional on source code and a suitable unit-test setup being available.

## 3. Test levels and types

| Level / type | Planned activity | Scope and reporting rule |
|---|---|---|
| Unit | Run only if application source and a suitable unit-test setup are available. | If unavailable, record as not applicable/not available; do not fabricate unit results. |
| API / contract | Exercise documented customer-facing endpoints mapped to SRS requirements. | Capture method, endpoint, status, relevant sanitized request/response and actual result. Do not include tokens, passwords or personal data. |
| UI / system | Verify user-visible customer journeys and observable outcomes. | Use isolated synthetic data and record browser, steps, expected result, actual result and evidence. |
| Safe end-to-end | Exercise a complete safe journey up to the verified checkout/payment stage. | Stop before payment submission or production order creation. |
| Functional, negative and boundary | Validate normal, invalid, missing, duplicate and boundary inputs where safe and supported by requirements. | Expected results must be observable and traceable to SRS/API contracts. |
| Selected browser compatibility | Run the selected P1 UI suite independently on Chromium, Firefox and WebKit. | Report exact test counts and results per browser; do not generalize to every feature/browser. |
| Accessibility smoke (P2) | Run axe checks and keyboard navigation checks on selected key pages. | Separate automated findings from manual observations; a smoke check is not an accessibility certification. |
| Security smoke | Check safe authentication/authorization boundaries and secret handling. | Do not attempt destructive, intrusive or unauthorized testing. |
| Performance (P2) | Measure homepage, search and filter operations where stable and measurable. | Five measurements per selected operation; report all values and median. The proposed 3-second target is a project target, not a vendor SLA. |
| Exploratory | Investigate authentication lifecycle, postcode lookup, cart consistency and account-page behaviour. | Reproduce with controlled data and retain sanitized UI/Network evidence. |

## 4. Test approach and workflow

Use the following sequence:

1. Confirm the approved SRS v1.2, QA Strategy v2 and relevant documented API contract.
2. Identify the applicable SRS requirement IDs and risk priority.
3. Review and validate acceptance scenarios in `docs/09-acceptance/`.
4. Review test cases in `docs/10-test-cases.csv`; correct ambiguous inputs, steps and expected results before execution.
5. Prepare isolated synthetic test data and required environment variables.
6. Execute manual checks and automated UI/API tests only after entry criteria are met.
7. Record actual outcomes, evidence, browser/environment details and defects.
8. Update `docs/13-traceability.md` with requirement-to-scenario-to-test-to-automation/execution links.
9. Summarize actual results, limitations, unresolved risks and recommendations in `docs/14-test-summary.md`.

AI may help draft or review scenarios, test cases and code. The Tester/Project Owner must validate decisions and actual outcomes. AI output is not execution evidence or autonomous approval.

## 5. Test environment and resources

| Item | Planned environment / control |
|---|---|
| Operating environment | Windows development environment used by the project. |
| Runtime and automation | Node.js and Playwright JavaScript, using the repository's configured versions/dependencies. |
| Browsers | Chromium, Firefox and WebKit for the selected P1 UI suite, provided each configured browser project is installed and launches successfully. |
| Application | Toolshop target environment used for the assignment; verify availability before each execution session. |
| API contract/evidence | Approved OpenAPI document and existing sanitized evidence under `docs/evidence/`, where available. |
| Test accounts | Dedicated synthetic account for login scenarios; unique generated email identities for registration scenarios. |
| Test data | Non-sensitive products/cart data and records created for this test only. |
| Secrets | Keep credentials/tokens in local environment variables or approved GitHub Secrets. Never commit `.env`, credentials, tokens or unredacted captures. |
| Execution/reporting | Playwright reports, screenshots/traces where appropriate, sanitized Network evidence, defect records and traceability matrix. |

Clean up only test records created by this project and only through documented safe operations. Do not alter another user's data.

## 6. Roles and responsibilities

| Role / resource | Responsibility |
|---|---|
| Tester / Project Owner | Owns test design decisions, validates AI drafts, prepares test data, executes tests, captures evidence, records defects, approves scope and decides whether results may be reported. |
| AI assistant | Supports drafting, review, analysis and documentation. It does not execute the application independently, verify runtime outcomes or approve project decisions on the user's behalf. |
| Playwright / GitHub Actions | Provides browser/API automation and CI execution. Tool output is evidence only when the run actually completes and its artifacts/results are inspected. |

## 7. Schedule and dependencies

No calendar dates or completion dates are assumed. Record actual start/end dates and status when work is performed.

| Phase | Task(s) | Dependency / completion condition |
|---|---|---|
| Planning | B1 Test Plan | A10 QA Strategy v2 approved; this plan reviewed and approved. |
| Scenario design | B2 Acceptance scenarios | Use approved SRS, strategy and B1 scope. |
| Test design | B3 Test cases; B4 TC-R1 review | Scenarios available; human review and decisions recorded. |
| Framework | B5 Automation framework | ADRs and reviewed test design available. |
| Automation | B6 UI/API/E2E/browser/accessibility tests | Framework, safe fixtures and reviewed cases ready. |
| CI | B7 GitHub Actions | Workflow committed and configured secrets/dependencies available. |
| Execution | B8 Execution and flaky analysis | Tests runnable; actual runs and reports captured. |
| Defects | B9 Reproducible defects | Candidate observations reproduced and supported by evidence before being called defects. |
| Traceability | B10 Traceability matrix | Requirements, scenarios, cases, automation and execution references available. |
| Closure | B11 Test summary and demo | Actual execution data, open risks/defects and evidence available. |

A task is not complete merely because its template, draft or planned implementation exists. Update the checklist only when its deliverable and required evidence are actually available.

## 8. Risk register

Risk scores and priorities below are planning estimates inherited from the approved A10 QA Strategy v2, not measured defect probabilities.

| ID | Risk | Priority | Mitigation / evidence required |
|---|---|---|---|
| R-01 | Login/session lifecycle may be inconsistent, especially login after logout (`FR-AUTH-07`–`FR-AUTH-10`, `API-07`). | P1 | Repeat registration/login/logout/login with a controlled synthetic account; capture sanitized UI/API evidence. A single HTTP 200/401 pair does not prove the full lifecycle. |
| R-02 | Address/postcode lookup may produce an unexpected Bangladesh address (`FR-AUTH-01`, `FR-AUTH-02`). | P2 | Reproduce with known inputs and compare sanitized API response with the UI value. Keep as a possible discrepancy until established. |
| R-03 | Cart quantity, item total or cart count may become inconsistent after updates/removal (`FR-CART-04`–`FR-CART-08`, `NFR-07`). | P2 | Verify quantity × unit-price calculations and cart count after add/update/remove; isolate test data. |
| R-04 | Payment submission and paid-order completion are unverified (`FR-CHK-01`–`FR-CHK-05`, `ASM-04`). | P2 | Test only verified checkout stages. Do not submit real payment details; sandbox use requires explicit authorization. |
| R-05 | Account operations and data visibility may be incompletely covered (`ASM-01`, `ASM-02`, `API-08`–`API-10`). | P2 | Treat NET-09 HTTP 200 and NET-10 HTTP 422 then HTTP 200 as captured outcomes only. Verify remaining account scenarios individually. |
| R-06 | Admin features and permissions are outside the currently confirmed customer scope (`ASM-03`). | P2 | Obtain scope and access authorization before designing/running Admin tests. Do not infer requirements from API names. |
| R-07 | Browser compatibility beyond exact executed journeys is not established (`NFR-03`, `ASM-05`). | P2 | Run and report the selected P1 suite separately on Chromium, Firefox and WebKit. Do not claim every feature/browser is covered. |
| R-08 | Performance targets and accessibility behaviour have not yet been fully measured (`NFR-01`, `NFR-02`, `NFR-09`). | P2 | Capture five performance measurements per selected operation; run axe smoke checks and keyboard checks on selected key pages. Record limitations. |

## 9. Entry criteria

A test may start only when all applicable conditions are met:

1. The target site is reachable in three consecutive availability checks.
2. The relevant SRS requirement IDs and acceptance criteria are identified.
3. The relevant OpenAPI contract is available and the endpoint is documented before API execution.
4. The required synthetic account and environment variables are ready; credentials are not hard-coded or committed.
5. The required Playwright browser project is installed and launches successfully.
6. Test data is isolated and safe; the test will not use real payment details, production transactions or another user's data.
7. Each P1 test case has identifiable preconditions, test data and an observable expected result.
8. The planned operation is within the approved customer-facing scope and is safe/authorized.

If an applicable criterion is not met, mark the test **Blocked** or **Not Run** with the reason. Do not silently proceed or mark it passed.

## 10. Exit criteria

The test cycle may be reported as complete only when:

1. 100% of planned P1 test cases have an actual execution status (Passed, Failed, Blocked or Not Run) and appropriate evidence/reason. “Status assigned” does not mean all tests passed.
2. Every failed P1 case is linked to a reproducible defect or a documented Project Owner-accepted risk.
3. No Critical/High defect is left without a documented Project Owner release decision.
4. Results for the selected P1 UI suite are reported separately for Chromium, Firefox and WebKit, including skipped/blocked tests.
5. API outcomes include the actual status and sanitized request/response evidence where applicable.
6. Each selected performance operation has five measurements and a reported median, or a clear reason why measurement was not possible.
7. Verified, partially verified, unverified, blocked and out-of-scope behaviours are clearly distinguished.
8. Traceability and the test summary reflect the actual completed work. Do not claim 100% P1 end-to-end traceability until every required link is evidenced.

These are exit conditions, not a claim that B2–B11 have already met them.

## 11. Suspension and resumption

Suspend the affected test immediately if:

- the target environment is unavailable or unstable;
- an account lockout or unexpected authentication state threatens test-data integrity;
- suspected data corruption or impact to another user's data occurs;
- a test risks real payment, production order creation or unauthorized destructive API action;
- credentials, tokens or personal data appear in logs, screenshots or reports;
- the required scope, authorization or safe test fixture is unclear.

Resume only after the environment and test data are safe, the cause is understood, exposed secrets/data are handled appropriately, and the Tester/Project Owner confirms that the test is authorized and repeatable. Record the interruption and its impact.

## 12. Deliverables

- `docs/08-test-plan.md` — this approved test plan.
- `docs/09-acceptance/*.feature` — reviewed acceptance scenarios.
- `docs/10-test-cases.csv` — reviewed test cases.
- `tests/` — automation implementation and supporting fixtures.
- Playwright execution reports and sanitized evidence.
- Defect records/links and defect summary.
- `docs/13-traceability.md` — requirement-to-scenario-to-case-to-automation/execution mapping.
- `docs/14-test-summary.md` — evidence-based test summary.
- Five-minute demonstration video/link, when produced.

Only deliverables actually created and verified may be marked complete in the task checklist.

## 13. Review and approval

The B1 review was performed against the approved A10 QA Strategy v2 and SRS v1.2. The Project Owner approved all seven B1-R1 proposed decisions on **2026-12-26**:

- **Accepted:** B1-R7.
- **Changed:** B1-R1, B1-R2, B1-R3, B1-R4, B1-R5, B1-R6.
- **Rejected:** none.

The finding details and owner-approved rationale are recorded in `docs/00-ai-review-log.md`. This approval confirms the plan's review disposition; it does not certify that planned tests have been executed.
