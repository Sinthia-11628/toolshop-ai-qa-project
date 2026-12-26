# A10 — QA Strategy v2

**Version:** 2.0  
**Status:** Project Owner approved  
**Application:** Toolshop  
**Basis:** `docs/01-srs.md`, A7 live-verification evidence, A8 ADRs, and A9 Project Owner-approved design decisions.

## 1. Purpose and approach

This strategy defines how the Toolshop UI and documented REST API will be tested in Part B. Testing will be risk-based and requirement-led. Test cases and automated tests must cite SRS IDs; observed behaviour, assumptions, and unverified workflows must remain clearly distinguished.

The project is an individual QA exercise. The tester/Project Owner performs and approves testing decisions. AI is used to draft and review artefacts, not to declare application behaviour verified. Playwright with JavaScript is the selected framework (ADR-0001); the hybrid synthetic test-data approach is recorded in ADR-0002.

## 2. Scope

### In scope
- Guest journeys: homepage/catalog, search, filters/sorting, product details, cart, checkout entry and guest registration prompt.
- Registered-user journeys: registration, login, logout/session behaviour, favourites, visible account pages and the profile/account operations that can be safely exercised.
- Contact form and attachment validation.
- Documented customer-facing API operations, including product retrieval/search, registration, login and protected customer endpoints.
- Negative, boundary, validation, accessibility smoke, security smoke and selected performance checks.
- Chromium, Firefox and WebKit Playwright projects for the selected P1 UI journeys.

### Out of scope or not yet verified
- Real payment submission, paid order completion and production transactions.
- Admin functionality and administrative permissions until scope and authorized access are confirmed.
- Successful 2FA activation, invoice generation/population and unverified message workflows.
- Any third-party behaviour not represented by the observed UI or documented API.
- Claims of complete browser compatibility, full security certification, or production load capacity.

The SRS verification note records that authenticated checkout reached the payment stage and displayed the billing address and Proceed Payment control. Payment submission, order placement, invoice generation and order confirmation remain untested. The strategy therefore permits testing the verified checkout stages but prohibits completing a real payment.

## 3. Test levels

| Level | Strategy | Coverage |
|---|---|---|
| Component/unit | Not planned unless application source code and unit-test setup become available. | No source-code access is assumed. |
| API/contract | Validate documented request/response behaviour, status codes, validation and authentication using the OpenAPI contract. | Product, registration, login and documented protected customer endpoints. |
| UI/system | Validate visible controls, navigation, form validation, state changes and user-facing error handling. | Catalog, product details, cart, authentication, account areas and contact form. |
| End-to-end | Validate safe user journeys across UI and API boundaries. | Register/login as applicable → browse → product details → cart → checkout stage; stop before payment submission. |

## 4. Test types and priority

| Test type | Focus | Priority | Method / measurable check |
|---|---|---|---|
| Functional | Main user journeys and SRS acceptance criteria. | P1 | Execute every planned P1 scenario and record pass/fail against its SRS ID. |
| Negative and boundary | Empty, malformed, duplicate, invalid and boundary inputs. | P1/P2 | Include at least one negative case for each applicable P1 form/API operation; use SRS limits and documented validation. |
| API/contract | Documented status codes, schemas, required fields and authorization. | P1 | Compare actual responses with `docs/evidence/openapi.json`; do not invent undocumented responses. |
| Compatibility | Selected P1 UI journeys on Chromium, Firefox and WebKit. | P1 | Run the same selected P1 suite on all three configured Playwright projects; report exact test/browser results. |
| Accessibility | Keyboard operation and automated axe smoke checks on key pages. | P2 | Check homepage/catalog, login, registration, cart and contact page; record violations and manual keyboard findings. |
| Security smoke | Protected-resource access and secret handling. | P1 | Test documented protected endpoints without valid authentication and verify no credentials/tokens are committed or exposed in logs. This is not a penetration test. |
| Performance | Homepage, search and filter response timings under a stable network. | P2 | Run 5 measurements per selected operation; report all values and median. Compare with SRS NFR-01/NFR-02 proposed 3-second targets, clearly labelled as project targets rather than vendor SLAs. |
| Exploratory | Authentication lifecycle, postcode lookup, cart consistency and account-page behaviour. | P1/P2 | Reproduce observations with clean test data and preserve sanitized UI/Network evidence. |

## 5. Risk register

Scoring: **Risk score = likelihood × impact**, each rated 1–5. Priority bands for this project: **P1 = 15–25**, **P2 = 8–14**, **P3 = 1–7**. Scores are planning estimates, not measured defect probabilities.

| ID | Risk and related SRS IDs | Likelihood | Impact | Score | Priority | Mitigation / evidence required |
|---|---|---:|---:|---:|---|---|
| R-01 | Login/session lifecycle may be inconsistent, especially login after logout. `FR-AUTH-07`–`FR-AUTH-10`, `API-07` | 3 | 5 | 15 | P1 | Repeat registration/login/logout/login with a controlled synthetic account; capture sanitized UI and API evidence. Do not treat one HTTP 200/401 pair as proof of the full lifecycle. |
| R-02 | Address/postcode lookup may produce an unexpected Bangladesh address for tested postcodes. `FR-AUTH-01`, `FR-AUTH-02` | 2 | 4 | 8 | P2 | Reproduce with known test inputs; compare the sanitized API response and UI value. Keep as a possible discrepancy until the source is established. |
| R-03 | Cart quantity, item total or cart count may become inconsistent after updates/removal. `FR-CART-04`–`FR-CART-08`, `NFR-07` | 2 | 4 | 8 | P2 | Verify quantity × unit-price calculations and cart count after add, update and remove actions; isolate test data. |
| R-04 | Payment submission and paid-order completion are unverified. `FR-CHK-01`–`FR-CHK-05`, `ASM-04` | 2 | 5 | 10 | P2 | Test only the verified checkout stages. Do not submit real payment details; use a sandbox only after explicit authorization. |
| R-05 | Account operations and data visibility may be incompletely covered; earlier Unauthorized observations were superseded for the specific later captured profile/password requests. `ASM-01`, `ASM-02`, `API-08`–`API-10` | 3 | 4 | 12 | P2 | Treat NET-09 profile update HTTP 200 and NET-10 password-change HTTP 422 validation then HTTP 200 as captured outcomes only. Verify remaining account scenarios individually; do not report a blanket current Unauthorized defect. |
| R-06 | Admin features and permissions are outside the currently confirmed customer-focused scope. `ASM-03` | 3 | 3 | 9 | P2 | Obtain scope and access authorization before designing or running admin tests. Do not infer admin requirements from API names alone. |
| R-07 | Browser compatibility beyond the exact executed journeys is not established. `NFR-03`, `ASM-05` | 3 | 3 | 9 | P2 | Run and report the selected P1 suite separately on Chromium, Firefox and WebKit. Do not claim every feature or every branded browser is covered. |
| R-08 | Proposed performance targets and accessibility behaviour have not yet been fully measured. `NFR-01`, `NFR-02`, `NFR-09` | 3 | 3 | 9 | P2 | Capture five performance measurements per selected operation; run axe smoke checks and keyboard checks on the defined key pages. Record limitations. |

## 6. Environments and test data

| Area | Configuration |
|---|---|
| Local test environment | Windows, Node.js and Playwright in the project repository. |
| Target environment | Public Toolshop normal version at `https://practicesoftwaretesting.com/`. |
| Browsers | Playwright Chromium, Firefox and WebKit projects. |
| API reference | `docs/evidence/openapi.json`; use only documented endpoints and schemas. |
| Test accounts | Synthetic account(s) only. Use the approved dedicated account for login scenarios and unique generated identities for registration tests. |
| Secrets | Store credentials in local `.env`; keep `.env` out of Git. Use GitHub Secrets for CI. Never put tokens/passwords in screenshots, logs or review records. |
| Test data cleanup | Remove only records created by the test when a documented, safe cleanup operation exists. Do not modify another user's data. |

## 7. Entry criteria

Testing may start only when all applicable conditions are met:

1. The target site is reachable in **3 consecutive checks**.
2. The relevant SRS requirements and acceptance criteria are identified for the test batch.
3. The OpenAPI document is available and the endpoint under test is documented.
4. A synthetic test account and required environment variables are available; no secret is stored in Git.
5. The required Playwright browser project is installed and launches successfully.
6. The test data is isolated and the test will not create a real payment or modify another user's records.
7. For a P1 test batch, each selected test has an SRS ID, preconditions, test data and an observable expected result.

If an entry condition is not met, mark the affected test **Blocked/Not run** with the reason; do not mark it Passed.

## 8. Exit criteria

A test cycle can be reported complete only when:

1. **100% of planned P1 test cases for that cycle** have an execution result: Passed, Failed, Blocked or Not run.
2. Every failed P1 test is linked to a defect record or an explicitly documented accepted risk.
3. No Critical/High defect remains without a documented Project Owner release decision.
4. The selected P1 UI suite has results recorded for Chromium, Firefox and WebKit; unsupported or blocked runs are reported, not counted as passes.
5. All executed API tests have recorded status, relevant response evidence and sanitized request/response details.
6. Performance results include five measurements per selected operation; deviations from the proposed 3-second SRS targets are reported.
7. The report distinguishes verified outcomes from partial, unverified and out-of-scope behaviour.

The 100% P1 requirement-to-scenario-to-test-to-automation traceability target is completed and demonstrated in **B10 (`docs/13-traceability.md`)**. A10 does not claim that this matrix is already complete; A9 DESIGN-R1-07 remains open until B10 evidence exists.

## 9. Suspension criteria

Stop the affected test immediately if:
- The target site is unavailable or unstable enough to invalidate results.
- The test account is locked, credentials are rejected unexpectedly, or account ownership is unclear.
- A test would submit a real payment, place a production order or incur a charge.
- A test may modify or delete another user's data.
- A secret, token or personal data appears in a screenshot, trace or log; secure the evidence and redact it before use.
- The API behaviour materially differs from the documented contract and continuing could cause unsafe or destructive changes.

Resume only after the cause is understood, the test data/environment is safe, and the Project Owner approves any required scope change.

## 10. Roles and responsibilities

| Role | Responsibility |
|---|---|
| Tester / Project Owner | Explore the application, prepare test data, execute and review tests, approve AI recommendations, classify defects and make release/scope decisions. |
| AI assistant | Draft strategy/test artefacts, identify inconsistencies and propose review findings; must not claim execution or approval. |
| Playwright / GitHub Actions | Execute configured automated checks and retain reports/artifacts. A green run applies only to the tests actually executed. |

Because this is an individual assignment, these are responsibilities, not separate staffed team members.

## 11. Planned Part B sequence

| Task | Planned output | Dependency |
|---|---|---|
| B1 | Test plan | Approved A10 strategy |
| B2 | Given/When/Then acceptance scenarios | SRS and test plan |
| B3 | Test case catalogue | Acceptance scenarios |
| B4 | TC-R1 review and owner decisions | Test case catalogue |
| B5–B8 | Automation, CI and execution evidence | Approved test cases |
| B9 | Evidence-backed defect reports | Actual failed tests / reproducible defects |
| B10 | Requirements Traceability Matrix | SRS, scenarios, test cases, automated tests and results |
| B11 | Test summary and demo | Execution, defects and traceability results |

## 12. A10 review status

**Project Owner approval:** On **2026-12-26**, the Project Owner explicitly approved all ten STRATEGY-R1 recommended decisions (F01–F10) and the overall A10 QA Strategy v2 approach.

The final review dispositions are recorded in `docs/00-ai-review-log.md`:
- Accepted: **1** — STRATEGY-R1-F05
- Changed: **9** — STRATEGY-R1-F01–F04 and STRATEGY-R1-F06–F10
- Rejected: **0**

This approval confirms the strategy and review decisions. It does not mean that the planned Part B tests have been executed, that performance/accessibility results exist, or that the traceability matrix is complete. Those remain separate deliverables.
