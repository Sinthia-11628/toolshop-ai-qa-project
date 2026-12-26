# B8 — Test Execution and Flaky-Test Report

**Status: PARTIAL — One full UI/API multi-browser execution completed. Three full-suite runs and flaky-test analysis remain outstanding.**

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