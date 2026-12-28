# B8 — Test Execution and Flaky-Test Report

**Status: PARTIAL — Two full-suite executions ran the current 150-test inventory (local and GitHub Actions). One more run and controlled flaky-test analysis remain outstanding.**

## B6 — Automation suite completion (2026-12-28)

The B6 automation deliverables are implemented and the requested counts and selected browser suite were verified. A completed test task does not imply that every application check passed.

| Verification | Result |
|---|---|
| UI inventory (`npx playwright test --list --project=chromium`) | 40 tests in 14 UI files |
| API run (`npm run test:api`) | 30 passed, 0 failed; 38.3 seconds |
| Chromium UI run (`npx playwright test tests/ui --project=chromium --workers=1`) | 36 passed, 3 failed, 1 skipped; 4.1 minutes |
| Tagged P1 browser run (`npx playwright test tests/ui --grep "@P1" --project=chromium --project=firefox --project=webkit --workers=1`) | 42 passed, 0 failed; 14 selected tests in each browser; 6.6 minutes |
| Corrected catalog and checkout journeys | 6 passed in Chromium |
| Cart removal and cleanup journey | 3 passed, one per browser |

The full Chromium UI run's three failures are the axe assertions below; the authenticated-session smoke test was skipped because the configured local account returned HTTP 401. The global setup warning did not block the other tests. The test run did not print or record credentials.

### Axe smoke-check observations

The axe checks deliberately fail for critical or serious findings rather than masking them:

- Homepage: serious `label-content-name-mismatch` and `list` findings.
- Login form: critical `button-name` and serious `label-content-name-mismatch` findings.
- Contact form: serious `label-content-name-mismatch` finding.

Moderate findings were also reported (including landmark/region and heading-order checks). These are observations against the live Toolshop application, not changes made to this repository or confirmed defect tickets. The three smoke tests preserve their failing assertions so the findings remain visible.

An initial three-worker cross-browser attempt produced 35 passes and 7 failures, including slow-page timeouts and the prior cart product-selection issue. The cart test was changed to select an in-stock product from the current documented API catalog; a sequential one-worker rerun then passed all 42 P1 executions. The parallel attempt is not used as the final P1 result.

The authenticated-session check was initially skipped in the B6 Chromium run after HTTP 401. A later isolated run, `npx playwright test tests/ui/authenticated-session.spec.js --project=chromium --workers=1`, passed 1/1; authentication succeeded and temporary storage state was created.

## B7 — GitHub Actions and report artifact

The workflow at `.github/workflows/tests.yml` is active on `main`. Run [#7](https://github.com/Sinthia-11628/toolshop-ai-qa-project/actions/runs/52350783609), for commit `e004cfb`, completed on 2026-12-28. Dependency installation, browser installation, and report upload succeeded. The test step completed with **135 passed, 12 failed, and 3 skipped**. The failures were the three accessibility assertions in each browser (nine total) and the registration/login journey in each browser (three total); the login page email input did not become visible in that journey. Authentication setup and unrelated tests ran.

The updated workflow uses `contents: read` permissions and uploads the Playwright HTML report with a 14-day retention period. The `playwright-report` artifact uploaded successfully (113,544,462 bytes; artifact ID `18074236178`). This verifies that the workflow and artifact handling are operational; the failed assertions remain visible and are not represented as a passing suite.

## Latest full-suite run — local `npm test` (2026-12-28)

- Command: `npm test`
- Browser projects: Chromium, Firefox, WebKit
- Workers: 2
- Total: 150 tests
- Result: **136 passed, 14 failed, 0 skipped**
- Duration: 21.2 minutes
- Authentication setup succeeded.

Nine failures were the homepage, login, and contact axe checks in each browser. The other five were Firefox checks for catalog pagination, guest checkout, eco-friendly filtering, and two password-recovery scenarios. These failures are test observations and require triage; assertions were not weakened.

## Run 1 — API-only execution

- Date: 2026-12-25
- Command: `npm run test:api`
- Result: 11 passed, 0 failed
- Duration: 6.4 seconds
- Scope: API-only tests
- Environment: Public Toolshop API

## Run 2 — Full UI/API execution

- Date: 2026-12-26
- Git commit: `678cc21`
- Command: `npm test`
- Framework: Playwright
- Target: `https://practicesoftwaretesting.com`
- Browser projects: Chromium, Firefox, WebKit
- Execution duration: 12.3 minutes

### Results

| Metric | Result |
|---|---:|
| Total tests | 116 |
| Passed | 100 |
| Failed | 16 |
| Flaky | 0 |
| Skipped | 0 |

### Observed failure areas

1. Registration form locator and field assertion issues.
2. Registration accessibility assertion issues.
3. Registration API response capture and navigation timing issues.
4. Login flow navigation interruption.
5. Cart product-list loading timeout in Chromium.
6. Contact form validation assertion mismatch.
7. Contact page navigation and timeout issues.
8. Product name ascending-sort assertion failure.

These are observed automation failures. They have not all been confirmed as application defects.

## Evidence

- Playwright HTML report: `playwright-report/index.html`
- Failure screenshots, videos and traces: `test-results/`
- Execution configuration: `playwright.config.js`
- Test scripts: `package.json`

## Remaining full-suite runs

| Run | Status |
|---|---|
| Earlier full-suite run (116 tests) | Completed — 100 passed, 16 failed |
| Current 150-test inventory — GitHub Actions run #7 | Completed — 135 passed, 12 failed, 3 skipped |
| Current 150-test inventory — local `npm test` | Completed — 136 passed, 14 failed, 0 skipped |
| Additional controlled full-suite run | Not run |

## Flaky-test analysis

A flaky-test conclusion cannot yet be made. The current inventory has run locally and in CI, but those runs used different environments and produced different failures. A controlled repeat and failure-by-failure comparison are still required.

## Summary

The project has completed the API-only run and multiple full UI/API multi-browser executions. The latest local `npm test` produced 136 passed and 14 failed tests out of 150; the current CI run produced 135 passed, 12 failed, and 3 skipped. Flaky-test analysis and defect triage remain incomplete.

The results demonstrate partial automation execution across Chromium, Firefox and WebKit. They do not establish complete P1 coverage, full regression stability or completion of the required three-run analysis.