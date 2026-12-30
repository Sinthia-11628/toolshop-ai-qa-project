# B11 — Test Summary and Demo
**Status: PARTIAL — The latest serial non-accessibility regression passed all 141 selected tests across Chromium, Firefox, WebKit and API. Nine accessibility checks remain unresolved. Complete QA validation, final coverage verification, controlled flaky-test analysis, defect evidence and the demo video remain outstanding.**

## Executive summary

| Field | Result |
|---|---|
| Application | Toolshop |
| Test window | 2026-12-25 to 2026-12-30 |
| Latest full selected non-accessibility regression | 2026-12-30 |
| Latest execution commit | `0a94f0219b3caed29940962c9c4513b4709b975c` |
| Framework | Playwright |
| Browser projects | Chromium, Firefox and WebKit |
| API testing | Included |
| Latest non-accessibility regression | 141 passed, 0 failed, 0 skipped |
| Accessibility checks | 9 unresolved failures |
| Latest execution duration | 10.8 minutes |
| QA decision | NO-GO for complete QA sign-off |
The latest regression used:

`npx playwright test --grep-invert "@NFR-09" --retries=0 --workers=1`

All 141 selected tests passed. The nine `@NFR-09` accessibility checks were excluded and must not be counted as passed.

## Coverage and results

| Metric | Result |
|---|---|
| Reviewed CSV test cases | 107 |
| Reviewed acceptance scenarios | 55 |
| Implemented UI tests | 40 |
| Implemented API tests | 30 |
| Earlier API-only execution | 11 passed, 0 failed |
| Subsequent API suite execution | 30 passed, 0 failed |
| Latest non-accessibility regression | 141 passed, 0 failed, 0 skipped |
| Latest regression duration | 10.8 minutes |
| Latest browser projects | Chromium, Firefox, WebKit |
| Accessibility checks | 9 unresolved failures |
| P1 requirement mapping | 40/40 exact automation mappings; 37/40 passed in original B10 execution; 3 unresolved |
The 141 latest test executions represent the selected non-accessibility tests across the configured browser projects. They are not 141 distinct SRS requirements and do not prove that all 107 reviewed CSV test cases were executed.

## Latest execution — 2026-12-30

| Metric | Result |
|---|---|
| Execution date | 2026-12-30 00:30:04 (+06:00) |
| Commit | `0a94f0219b3caed29940962c9c4513b4709b975c` |
| Selected tests | 141 |
| Passed | 141 |
| Failed | 0 |
| Skipped | 0 |
| Duration | 10.8 minutes |
| Workers | 1 |
| Playwright exit code | 0 |
Fresh synthetic account registration and login both succeeded. Authentication state was saved successfully.

The latest regression covered:

- API contracts and isolated cart operations.
- Authentication and authenticated-session checks.
- Cart removal and empty-cart state.
- Catalog search, filtering and pagination.
- Product details and quantity updates.
- Contact form validation.
- Password recovery.
- Registration validation.
- Product search and sorting.
- Guest checkout up to the sign-in prompt.
No payment or production order was submitted.

Execution evidence:

`docs/evidence/latest-non-accessibility-run.txt`

## Historical execution comparison
The following results are retained as separate historical executions.

| Execution | Passed | Failed | Skipped | Total |
|---|---:|---:|---:|---:|
| 2026-12-26 full suite | 100 | 16 | 0 | 116 |
| 2026-12-28 local full suite | 136 | 11 | 3 | 150 |
| 2026-12-28 GitHub Actions run #7 | 135 | 12 | 3 | 150 |
| 2026-12-29 serial non-accessibility run | 138 | 0 | 3 | 141 |
| 2026-12-29 full-suite run | 140 | 10 | 0 | 150 |
| 2026-12-30 latest non-accessibility run | 141 | 0 | 0 | 141 |
The historical 138-pass execution had three skipped authentication-session checks after an HTTP 401 during the earlier authentication setup. The authentication setup was subsequently updated, and the latest regression passed all 141 selected tests without skips.

The historical full-suite failures and the latest successful non-accessibility result must not be combined into one execution result.

## Accessibility findings
Nine accessibility checks remain unresolved: three pages tested across three browsers.

| Page | Axe violation | Impact |
|---|---|---|
| Homepage | `label-content-name-mismatch` | Serious |
| Homepage | `list` | Serious |
| Login | `button-name` | Critical |
| Login | `label-content-name-mismatch` | Serious |
| Contact | `label-content-name-mismatch` | Serious |
Observed details:

- The language-selection button displays `EN` while its accessible name is `Select language`.
- The homepage contains invalid list structure where `fieldset` elements are direct children of a `ul`.
- The login page contains a button without a discernible accessible name.
- Label-content-name mismatches were also detected on the login and contact pages.
These findings originate from the external Toolshop application. The tests were not weakened to suppress the reported violations.

The nine accessibility failures were excluded from the latest 141-test regression. They remain unresolved and must not be represented as passed.

## Previously intermittent failures
An earlier serial non-accessibility execution recorded three Firefox catalog journey failures involving search restoration, category filtering and pagination.

A subsequent isolated Firefox catalog journey run passed all six tests. The latest 141-test regression also passed the Firefox catalog journeys.

The product-details test also failed in an earlier full-suite execution and subsequently passed in an isolated retest and the latest regression.

These observations indicate that some previous failures were not reproduced in later runs. However, they do not establish a final flaky-test conclusion. Controlled repeat executions and root-cause analysis are still required.

## Open defects and risks

- Nine accessibility checks still report critical or serious findings.
- The latest 141-test non-accessibility regression excluded those nine accessibility checks.
- B10 has exact automation mappings for all 40 P1 requirements, but the original execution passed only 37/40.
- FR-CART-02 and FR-CHK-05 failed again in the 2026-12-30 targeted Chromium retest.
- FR-CART-08 showed intermittent behavior: 2 passed and 1 failed in three repeat executions.
- The three B10 P1 defects remain tracked in GitHub Issues #6–#8.
- Historical local and CI failures have not all received complete root-cause analysis.
- Checkout/payment completion has not been verified.
- Final evidence review and the demo video remain incomplete.

## AI reflection — five examples
Complete these with personally checked evidence before submission.

1. AI-generated requirement that did not match the observed UI.
2. AI-generated API path or status that did not match `openapi.json`.
3. AI assumption about duplicate registration contradicted by observation.
4. AI assumption about profile update success contradicted by an Unauthorized response.
5. AI assumption about checkout/payment completion not supported by the observed flow.
For each example, record:

**AI claim → Verification method → Actual evidence → Correction**

Do not present an unverified example as a completed reflection.

## Go / No-Go decision
**Decision: NO-GO for claiming complete QA validation.**

The latest non-accessibility regression passed, but complete QA validation is not established.

Reasons:

- Nine accessibility checks remain unresolved.
- The latest full selected non-accessibility regression excluded those nine checks.
- B10 exact P1 automation mapping is 40/40, but only 37/40 passed in the original execution.
- Two P1 failures were reproduced in the latest targeted retest, and the third showed intermittent behavior in repeat execution.
- The three B10 defects remain open in GitHub Issues #6–#8.
- Controlled full-suite repeat and flaky-test analysis remain outstanding.
- Checkout/payment completion has not been verified.
- Final evidence review and the 5-minute demo video remain incomplete.
This decision does not mean that the latest non-accessibility regression failed. It means the available evidence does not yet support complete QA sign-off.

Approver: Pending.

## 5-minute demo video

| Demo requirement | Status |
|---|---|
| Repository tour | Pending |
| SRS requirement traced to acceptance scenario, test case and automated test | Pending final verification |
| Show tests running | Available through Playwright execution and HTML report |
| Show one verified defect and its evidence | Pending confirmation |
| Video URL | Not recorded |

## Historical notes

- Earlier API-only execution: 11 passed, 0 failed.
- Subsequent API suite execution: 30 passed, 0 failed.
- Earlier complete local suite: 136 passed, 11 failed, 3 skipped.
- Historical GitHub Actions run #7: 135 passed, 12 failed, 3 skipped.
- Previous serial non-accessibility regression: 138 passed, 0 failed, 3 skipped.
- Previous full-suite run: 140 passed, 10 failed.
- Latest serial non-accessibility regression: 141 passed, 0 failed, 0 skipped.
All historical results are retained for comparison. They are not substituted for the latest execution result.
