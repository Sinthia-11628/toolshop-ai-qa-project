
# B11 — Test Summary and Demo

**Status: PARTIAL — The test summary and supporting evidence have been updated. The five-minute demo video has not yet been recorded.**

## 1. Executive Summary

| Field | Result |
|---|---|
| Application | Toolshop |
| Test window | 2026-12-25 to 2026-12-30 |
| Latest selected non-accessibility regression | 2026-12-30 |
| Latest execution commit | `0a94f0219b3caed29940962c9c4513b4709b975c` |
| Framework | Playwright |
| Browser projects | Chromium, Firefox and WebKit |
| API testing | Included |
| Latest selected regression | 141 passed, 0 failed, 0 skipped |
| Accessibility checks excluded from latest regression | 9 |
| Latest regression duration | 10.8 minutes |
| Final QA decision | NO-GO for complete QA sign-off |
| Five-minute demo video | Pending |

The latest selected non-accessibility regression completed successfully:

```bash
npx playwright test --grep-invert "@NFR-09" --retries=0 --workers=1
```

The execution reported 141 passed, 0 failed and 0 skipped.

However, the nine `@NFR-09` accessibility checks were excluded from this execution. They remain unresolved and must not be counted as passed.

The successful selected regression does not establish complete QA sign-off because accessibility findings, unresolved P1 defects, intermittent behaviour and other outstanding verification activities remain.

## 2. Test Scope and Coverage

### 2.1 Test inventory

| Metric | Result |
|---|---:|
| Documented CSV test cases | 108 |
| Unique test case IDs | 108 |
| Duplicate test case IDs | 0 |
| Reviewed acceptance scenarios | 55 |
| Implemented UI tests | 40 |
| Implemented API tests | 30 |
| Latest selected regression executions | 141 |
| Unresolved accessibility checks | 9 |

The CSV file `docs/10-test-cases.csv` contains 108 data rows and 108 unique `Test Case ID` values.

The `Actual Status` values remain `Not Run`, and the `Evidence` values remain `Not captured`. Therefore, these 108 documented test cases must not be described as 108 executed or passed tests.

The 141 latest regression executions represent the selected automated tests across the configured browser and API projects. They are not 141 distinct SRS requirements.

### 2.2 Automated test scope

The implemented automation covers:

- API contracts and isolated cart operations.
- Authentication and authenticated-session checks.
- Registration validation.
- Catalog browsing and pagination.
- Product search and filtering.
- Product sorting.
- Product details and quantity updates.
- Cart operations, removal and empty-cart state.
- Contact form validation.
- Password recovery.
- Guest checkout up to the sign-in prompt.

Payment completion and production order submission were not verified.

### 2.3 P1 requirement coverage

| Metric | Result |
|---|---|
| P1 requirements mapped to automation | 40/40 |
| P1 tests passed in original B10 execution | 37/40 |
| P1 tests unresolved in original B10 execution | 3 |
| Latest targeted retest | 2 failed; 1 passed once |
| FR-CART-08 repeat execution | 2 passed; 1 failed |

All 40 P1 requirements have exact automation mappings. However, mapping coverage does not mean all mapped tests passed.

The three unresolved P1 findings are documented in the B10 section below.

## 3. Latest Selected Regression — 2026-12-30

| Metric | Result |
|---|---|
| Execution date | 2026-12-30 |
| Execution commit | `0a94f0219b3caed29940962c9c4513b4709b975c` |
| Command | `npx playwright test --grep-invert "@NFR-09" --retries=0 --workers=1` |
| Selected tests | 141 |
| Passed | 141 |
| Failed | 0 |
| Skipped | 0 |
| Workers | 1 |
| Duration | 10.8 minutes |
| Playwright exit code | 0 |

Fresh synthetic account registration and login succeeded, and authentication state was saved successfully.

The selected regression included the implemented UI and API coverage described in Section 2.

No payment or production order was submitted.

**Execution evidence:**

`docs/evidence/latest-non-accessibility-run.txt`

The nine accessibility checks tagged `@NFR-09` were excluded. The result must therefore be described as a successful selected non-accessibility regression, not a successful complete test suite.

## 4. Historical Execution Comparison

The following results are retained as separate historical executions.

| Execution | Passed | Failed | Skipped | Total |
|---|---:|---:|---:|---:|
| 2026-12-26 full suite | 100 | 16 | 0 | 116 |
| 2026-12-28 local full suite | 136 | 11 | 3 | 150 |
| 2026-12-28 GitHub Actions run #7 | 135 | 12 | 3 | 150 |
| 2026-12-29 serial non-accessibility run | 138 | 0 | 3 | 141 |
| 2026-12-29 full-suite run | 140 | 10 | 0 | 150 |
| 2026-12-30 latest selected non-accessibility run | 141 | 0 | 0 | 141 |

The earlier 138-pass serial execution had three skipped authentication-session checks following an HTTP 401 during authentication setup.

The authentication setup was subsequently updated. The latest selected regression passed all 141 selected tests without skips.

Historical failures and the latest successful selected regression are separate execution results. They must not be combined or presented as one run.

## 5. B8 — Repeatability and Flaky-Test Analysis

B8 repeatability checks were performed using the selected non-accessibility regression baseline and three repeat executions.

| Execution | Result | Observation |
|---|---|---|
| Baseline | 141 passed | Baseline selected regression |
| Repeat 1 | Setup interrupted | Registration response wait timed out after 30 seconds in `tests/global-setup.js` |
| Repeat 2 | 140 passed, 1 failed | Chromium catalog category-filter journey could not locate the expected product card |
| Repeat 3 | 139 passed, 2 failed | Firefox product-detail assertion failed; guest-checkout products API returned HTTP 500 |

### Observations

- Repeat 1 stopped during global setup while waiting for the registration POST response.
- Repeat 2 encountered a Chromium catalog product-card visibility failure.
- Repeat 3 encountered a Firefox product-detail assertion failure and an HTTP 500 response from the products API during the guest-checkout journey.
- The baseline completed with 141 passed tests.

These results show that the selected regression was not consistently repeatable across the controlled attempts.

The failures were recorded as observed execution results. They should not automatically be classified as permanent application defects without further root-cause analysis.

**Evidence:**

- `docs/evidence/b8-repeat-1.txt`
- `docs/evidence/b8-repeat-2.txt`
- `docs/evidence/b8-repeat-3.txt`
- `docs/evidence/latest-non-accessibility-run.txt`

**B8 status: PARTIAL — Stability has not been verified.**

## 6. B9 — Accessibility Testing and Defects

Accessibility testing was executed using:

```bash
npx playwright test tests/ui/accessibility.spec.js --workers=1 --retries=0
```

| Metric | Result |
|---|---|
| Execution result | Failed |
| Failed checks | 9 |
| Browser projects | Chromium, Firefox and WebKit |
| Pages covered | Homepage, Login and Contact |
| Distinct documented defects | 5 |
| Application code changed to suppress findings | No |

The nine failures occurred across three pages and three browser projects.

Five distinct accessibility defects were documented and tracked.

### 6.1 Defect summary

| Defect ID | Finding | Severity | GitHub Issue |
|---|---|---|---|
| A11Y-001 | Login password visibility button has no accessible name | P1 / Critical | #1 |
| A11Y-002 | Login language selector displays `EN`, which is not included in its accessible name | P2 / Serious | #2 |
| A11Y-003 | Homepage list contains invalid direct `fieldset` children | P2 / Serious | #3 |
| A11Y-004 | Homepage has no main landmark | P2 / Moderate | #4 |
| A11Y-005 | Homepage heading hierarchy skips to level 4 | P2 / Moderate | #5 |

### 6.2 Evidence and verification

The accessibility findings were documented with reproduction information and supporting screenshots.

Evidence locations:

- `docs/b9-accessibility-defect-verification.md`
- `docs/evidence/b9-accessibility-run.txt`
- `docs/evidence/b9/audit.json`
- `docs/evidence/b9/`

The findings originate from the external Toolshop application. The test assertions were not weakened to suppress the violations.

No full WCAG conformance claim is made.

The nine accessibility failures remain unresolved and were excluded from the latest 141-test non-accessibility regression.

**B9 status: PARTIAL — Five accessibility defects are documented and tracked; remediation and successful retesting remain outstanding.**

## 7. B10 — P1 Defect Retesting

B10 established exact automation mappings for all 40 P1 requirements.

The original B10 execution reported 37 passed out of 40, leaving three unresolved P1 findings.

A targeted retest was performed on 2026-12-30.

### 7.1 P1 defect summary

| Requirement | Observed finding | Retest result | GitHub Issue |
|---|---|---|---|
| FR-CART-02 | Cart item product image is missing | Failed again | #6 |
| FR-CHK-05 | Registered billing House number is empty instead of expected `10` | Failed again | #7 |
| FR-CART-08 | Cart count becomes inconsistent after removal/reload | Passed once; repeat execution was intermittent | #8 |

### 7.2 Retest observations

**FR-CART-02**

The cart item product image was still missing during the targeted retest. The issue remains unresolved.

**FR-CHK-05**

The registered billing House number remained empty instead of displaying the expected value `10`. The issue remains unresolved.

**FR-CART-08**

The requirement passed in the targeted retest once. However, a separate three-run repeat execution reported two passes and one failure.

This behaviour is considered intermittent based on the available execution evidence. It is not considered fixed.

### 7.3 Evidence

- `docs/evidence/b10-p1-blocker-retest-20261230-132757.txt`
- `docs/evidence/b10-fr-cart-08-repeat-20261230-132954.txt`

The three defects remain tracked in GitHub Issues #6–#8.

**B10 status: PARTIAL — P1 mappings are complete, but all three P1 findings remain unresolved.**

## 8. AI-Assisted QA Reflection

AI assistance was used during requirement analysis, test design, test-case preparation, automation development and documentation.

Human review and project evidence were necessary to verify generated suggestions and correct inconsistencies.

The following examples describe documented review and correction activities. They are not claims that every AI suggestion was automatically accepted or that an unverified AI error occurred.

### 8.1 Requirement-to-test mapping

AI-assisted requirement and test-case drafts required comparison against the actual SRS identifiers.

The review process checked whether each test case represented the correct requirement and whether the traceability relationship was supported by the project documents.

**Verification:** SRS and traceability review.

**Correction:** Requirement mappings were reviewed and corrected before being treated as final project coverage.

### 8.2 Acceptance-scenario assumptions

Acceptance-scenario drafts required review against the actual expected behaviour, including quantity-related behaviour.

An assumption in a generated scenario could not be accepted without checking the related requirement and expected result.

**Verification:** Acceptance scenario and requirement review.

**Correction:** Scenario wording and expected behaviour were checked and aligned with the documented requirements.

### 8.3 Contact and API test alignment

Contact-form and API test drafts required review to ensure that the endpoint, request data and expected response were consistent with the API contract.

**Verification:** API documentation and OpenAPI evidence.

**Correction:** Contact and API test alignment, ambiguous expectations and test-design technique labels were reviewed during B4 corrections.

### 8.4 API endpoint and contract verification

Generated API test suggestions were checked against the actual API contract. The `/brands` endpoint was specifically reviewed where the proposed API test details did not align with the actual request and documented contract.

**Verification:** `docs/evidence/openapi.json` and API test review.

**Correction:** The endpoint and expected behaviour were aligned with the available API contract evidence.

### 8.5 Execution and reporting assumptions

AI-assisted test and report drafts could not be treated as proof that a test had actually executed or passed.

The CSV inventory, execution output and evidence files were reconciled separately.

**Verification:** Playwright execution output and `docs/10-test-cases.csv`.

**Correction:** The report distinguishes 108 documented test cases from the 141 selected automated regression executions. The CSV cases remain `Not Run` where no individual execution status was recorded.

These examples demonstrate why AI-generated QA work requires human review, application verification and traceable evidence.

The AI usage and review history are maintained in:

- `docs/00-ai-usage-log.md`
- `docs/00-ai-review-log.md`

## 9. Open Risks and Outstanding Work

The following risks remain at the end of the current reporting period:

1. Nine accessibility checks remain unresolved and were excluded from the latest selected regression.
2. Five accessibility defects remain tracked in GitHub Issues #1–#5.
3. FR-CART-02 and FR-CHK-05 failed again in the latest targeted P1 retest.
4. FR-CART-08 showed intermittent behaviour in its three-run repeat execution.
5. B8 repeatability has not been established.
6. Historical local and CI failures have not all received complete root-cause analysis.
7. Checkout and payment completion have not been verified.
8. The 108 documented CSV test cases remain marked `Not Run`.
9. Final evidence review and complete coverage verification remain outstanding.
10. The five-minute demo video has not yet been recorded.

## 10. Go / No-Go Decision

**Decision: NO-GO for complete QA sign-off.**

The latest selected non-accessibility regression passed all 141 selected tests. However, the available evidence does not support a complete QA sign-off.

Reasons for the NO-GO decision:

- Nine accessibility checks remain unresolved.
- Five accessibility defects remain tracked in GitHub Issues #1–#5.
- The latest regression excluded the nine accessibility checks.
- P1 automation mappings are complete at 40/40, but the original B10 execution passed only 37/40.
- FR-CART-02 and FR-CHK-05 failed again in the targeted retest.
- FR-CART-08 showed intermittent behaviour in repeat execution.
- All three B10 P1 defects remain open in GitHub Issues #6–#8.
- B8 repeatability has not been verified.
- Checkout/payment completion has not been verified.
- The documented CSV test cases have not been individually marked as executed.
- The five-minute demo video remains pending.

This decision does not mean that the latest selected non-accessibility regression failed. It means that the current evidence is insufficient to claim complete QA validation.

| Approval field | Status |
|---|---|
| QA decision | NO-GO |
| Approver | Pending |
| Decision date | 2026-12-30 |
| Complete QA sign-off | Not granted |

## 11. Five-Minute Demo Video

The demo video is part of the B11 submission deliverables and has not yet been recorded.

| Demo requirement | Status |
|---|---|
| Repository and project structure tour | Pending |
| SRS requirement traced to acceptance scenario, test case and automated test | Pending final verification |
| Show automated tests running | Available through Playwright execution and HTML report |
| Show a verified defect and its supporting evidence | Pending final video selection |
| Five-minute demo recording | Pending |
| Video URL / repository path | Not available |

Expected repository location:

`docs/demo/toolshop-ai-qa-demo.mp4`

The video must be recorded, reviewed and added before B11 can be marked Complete.

## 12. Final B11 Status

**B11 status: PARTIAL — The test summary, execution comparison, B8 repeatability findings, B9 accessibility defects, B10 P1 retest results, AI-assisted QA reflection and final NO-GO decision are documented. The five-minute demo video remains pending.**

The latest selected non-accessibility regression passed 141 tests, but unresolved accessibility findings, P1 defects and repeatability concerns prevent complete QA sign-off.
