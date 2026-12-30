# B8 — Test Execution and Flaky-Test Report
**Status: PARTIAL — The latest serial non-accessibility regression passed all 141 selected tests across Chromium, Firefox, WebKit and API. The nine accessibility checks were excluded and remain unresolved. Controlled flaky-test analysis and a complete post-stabilization full-suite execution remain outstanding.**

## B6 — Automation suite completion
The automation framework and test suite have been implemented using Playwright.

| Verification | Result |
|---|---|
| UI inventory | 40 tests in 14 UI files |
| API suite | 30 tests implemented |
| Earlier API execution | 30 passed, 0 failed |
| Chromium UI execution | 36 passed, 3 failed, 1 skipped |
| Tagged P1 browser execution | 42 passed, 0 failed |
| Corrected catalog and checkout journeys | 6 passed in Chromium |
| Cart removal and cleanup journey | 3 passed, one per browser |
The earlier Chromium UI failures included accessibility assertions and an authenticated-session test skipped after authentication setup returned HTTP 401. The authentication setup was subsequently updated to register a fresh synthetic account and save the authentication state.

## Axe accessibility observations
The accessibility smoke checks deliberately preserve their failing assertions.

Observed findings:

- Homepage: serious `label-content-name-mismatch` and `list` violations.
- Login page: critical `button-name` and serious `label-content-name-mismatch` violations.
- Contact page: serious `label-content-name-mismatch` violation.
Moderate findings were also reported, including landmark/region and heading-order issues.

These observations concern the external Toolshop application. They are not changes made to this repository. The nine accessibility checks remain excluded from the latest successful non-accessibility regression and must not be counted as passed.

## B7 — GitHub Actions
The workflow at `.github/workflows/tests.yml` is configured on `main`.

Historical GitHub Actions run [#7](https://github.com/Sinthia-11628/toolshop-ai-qa-project/actions/runs/52350783609), commit `e004cfb`, completed on 2026-12-28.

| Metric | Result |
|---|---:|
| Passed | 135 |
| Failed | 12 |
| Skipped | 3 |
| Total | 150 |
The failures included nine accessibility assertions and three registration/login journey failures.

The Playwright HTML report artifact uploaded successfully. The workflow uses `contents: read` permissions and a 14-day artifact retention period.

This verifies that the workflow and report upload were operational, but the test run itself did not pass.

## Historical full-suite executions

### Local full-suite run — 2026-12-28

- Command: `npm test`
- Browser projects: Chromium, Firefox and WebKit
- Workers: 2
- Total: 150 tests
- Passed: 136
- Failed: 11
- Skipped: 3
- Duration: 21.2 minutes
Authentication setup returned HTTP 401, and the authenticated-session smoke test was skipped. Nine failures were accessibility checks; two additional failures involved Firefox catalog sorting and checkout navigation.

### Previous full-suite execution — 2026-12-29

- Command: `npx playwright test --retries=0 --workers=1`
- Recorded result: 140 passed, 10 failed.
- Failures included product-details and accessibility checks.
This remains a historical execution and is not the latest non-accessibility result.

### Previous serial non-accessibility execution — 2026-12-29

- Command: `npx playwright test --grep-invert "@NFR-09"`
- Selected tests: 141
- Passed: 138
- Failed: 0
- Skipped: 3
- Duration: 16.3 minutes
The three skipped tests were authenticated-session checks after authentication setup returned HTTP 401.

This result was superseded by the later successful authentication setup and the 2026-12-30 regression.

## Latest serial non-accessibility regression — 2026-12-30
**This is the latest full selected non-accessibility regression recorded in this report. Later targeted B10 P1 retests are documented separately below.**

### Execution details

| Field | Result |
|---|---|
| Date | 2026-12-30 00:30:04 (+06:00) |
| Commit | `0a94f0219b3caed29940962c9c4513b4709b975c` |
| Command | `npx playwright test --grep-invert "@NFR-09" --retries=0 --workers=1` |
| Selected tests | 141 |
| Passed | 141 |
| Failed | 0 |
| Skipped | 0 |
| Duration | 10.8 minutes |
| Workers | 1 |
| Browser projects | Chromium, Firefox, WebKit and API |
| Playwright exit code | 0 |

### Authentication setup

- Fresh synthetic account registration: Successful.
- Fresh login: Successful.
- Authentication state saved successfully.
- Authenticated-session tests completed as part of the selected regression.
- No real user credentials were required.

### Execution observations
The latest selected regression passed the API and UI tests, including:

- API contracts and isolated cart operations.
- Authentication and authenticated-session checks.
- Cart removal and empty-cart verification.
- Catalog search, filtering and pagination.
- Product details and quantity update.
- Contact form validation.
- Password recovery validation.
- Registration validation.
- Product search and sorting.
- Guest checkout navigation to the sign-in prompt.
Guest checkout was verified only through the sign-in prompt. No payment or production order was submitted.

### Accessibility exclusion
The command excluded all tests tagged `@NFR-09`.

Therefore:

- The nine accessibility checks were not executed in this run.
- Their previous failures remain unresolved.
- The 141 passing tests must not be represented as a passing 150-test full suite.

### Execution evidence
The latest execution log was recorded at:

`docs/evidence/latest-non-accessibility-run.txt`

It contains the execution timestamp, Git commit, exact command, Playwright output and exit code.

## Earlier API-only execution

### Run 1 — 2026-12-25

- Command: `npm run test:api`
- Result: 11 passed, 0 failed
- Duration: 6.4 seconds
- Scope: API-only tests

### Subsequent API suite execution

- Command: `npm run test:api`
- Result: 30 passed, 0 failed
- Duration: 38.3 seconds
These are separate historical API executions and are not added to the latest 141-test regression count.

## Earlier full UI/API execution — 2026-12-26

- Commit: `678cc21`
- Command: `npm test`
- Total tests: 116
- Passed: 100
- Failed: 16
- Skipped: 0
- Flaky: 0
- Duration: 12.3 minutes
Observed failure areas included registration locators, registration validation, registration API response capture, login navigation, cart loading, contact validation, contact navigation and product sorting.

These were automation observations and were not all confirmed as application defects.

## Flaky-test analysis
A final flaky-test conclusion cannot yet be made.

Earlier runs recorded intermittent failures involving:

- Firefox catalog search and filtering.
- Firefox pagination and checkout navigation.
- Product-details quantity locator behaviour.
- Authentication setup and session availability.
- Slow-page timeouts during parallel execution.
Some affected scenarios passed in later isolated or serial executions. The latest serial non-accessibility run passed all 141 selected tests.

However, a single successful run does not establish that every previously intermittent test is permanently stable. Controlled repeated execution and failure-by-failure comparison remain necessary.

## Evidence

- Playwright HTML report: `playwright-report/index.html`
- Failure screenshots, videos and traces: `test-results/`
- Latest non-accessibility execution log: `docs/evidence/latest-non-accessibility-run.txt`
- Execution configuration: `playwright.config.js`
- Test scripts: `package.json`

## B10 — P1 traceability and blocker retesting

B10 maps all 99 SRS IDs and provides exact automation mappings for all 40 P1 requirements.

### Original B10 execution

- Exact P1 automation mappings: 40/40.
- Passed: 37/40.
- Failed: 3/40.
- Failed requirements: FR-CART-02, FR-CART-08 and FR-CHK-05.
- The three failures are tracked in GitHub Issues #6–#8.

### Targeted blocker retest — 2026-12-30

- Command: `npx playwright test tests/ui/b10-p1.spec.js --project=chromium --grep "@FR-CART-02|@FR-CART-08|@FR-CHK-05" --workers=1 --retries=0`
- Result: 1 passed, 2 failed.
- FR-CART-02 failed because the cart item image was not found.
- FR-CHK-05 failed because the House number field was empty instead of `10`.
- FR-CART-08 passed in this execution.
- Evidence: `docs/evidence/b10-p1-blocker-retest-20261230-132757.txt`.

### FR-CART-08 repeat execution

- Command: `npx playwright test tests/ui/b10-p1.spec.js --project=chromium --grep "@FR-CART-08" --workers=1 --retries=0 --repeat-each=3`
- Result: 2 passed, 1 failed.
- The failed execution found one `[data-test="cart-quantity"]` element after product removal and page reload; expected count was zero.
- This confirms intermittent behavior. FR-CART-08 remains unresolved.
- Evidence: `docs/evidence/b10-fr-cart-08-repeat-20261230-132954.txt`.

### B10 conclusion

All three P1 requirements remain unresolved. The exact automation mapping is complete at 40/40, but 100% verified passing execution coverage has not been achieved. The 37/40 original passing result must not be increased based on intermittent retest passes.

The targeted B10 retests are separate from the 141-test non-accessibility regression and must not be added to its test count. B10 remains Partial, and complete QA sign-off remains NO-GO.

## Remaining work

| Requirement | Status |
|---|---|
| API and UI automation implementation | Implemented |
| Latest non-accessibility serial regression | Completed — 141 passed |
| Accessibility findings | Open |
| Complete post-stabilization 150-test execution | Not completed |
| Required controlled full-suite repeat analysis | Pending |
| Root-cause analysis of all historical failures | Pending |
| Defect triage and evidence verification | Pending |
| Final coverage verification against traceability matrix | Pending |

## Summary
The latest serial non-accessibility regression on 2026-12-30 passed all 141 selected tests with zero failures and zero skips. It ran across Chromium, Firefox, WebKit and API projects using one worker.

The earlier 138-passed, 0-failed, 3-skipped result is retained as historical evidence. It was superseded by the latest execution after authentication setup was updated.

The nine accessibility checks remain unresolved because they were excluded from the latest regression. A complete post-stabilization 150-test run and controlled flaky-test analysis have not yet been established as complete.

The project therefore demonstrates successful execution of the selected non-accessibility regression, but it does not establish complete QA sign-off or production readiness.
