# B8 — Test Execution and Flaky-Test Report

**Status: PARTIAL — One full UI/API multi-browser execution completed. Three full-suite runs and flaky-test analysis remain outstanding.**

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

The workflow at `.github/workflows/tests.yml` is active on `main`. Remote run [#6](https://github.com/Sinthia-11628/toolshop-ai-qa-project/actions/runs/52243367487), for commit `0f9d80a`, completed on 2026-12-28 with a failed test step: **96 passed, 19 failed, 1 flaky**. Dependency installation and browser installation succeeded. The `playwright-report` artifact uploaded successfully (410,691,153 bytes; artifact ID `18028294021`).

The workflow now has `contents: read` permissions and uploads only the Playwright HTML report with a 14-day retention period instead of uploading the report and raw test-results together. This local workflow change still needs to be pushed and verified by a new Actions run; the current local B6 changes are not present in remote run #6.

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
| Full-suite Run 1 | Completed — 100 passed, 16 failed |
| Full-suite Run 2 | Not run |
| Full-suite Run 3 | Not run |

## Flaky-test analysis

A flaky-test conclusion cannot yet be made. The full suite has only been executed once. Repeated runs are required to determine whether failures are consistent or intermittent.

## Summary

The project has completed one API-only run and one full UI/API multi-browser run. The latest full run produced 100 passed and 16 failed tests out of 116.

The results demonstrate partial automation execution across Chromium, Firefox and WebKit. They do not establish complete P1 coverage, full regression stability or completion of the required three-run analysis.