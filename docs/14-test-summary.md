# B11 — Test Summary and Demo

**Status: PARTIAL — The current 150-test suite ran locally and in GitHub Actions. Required coverage verification, defect confirmation, controlled flaky analysis and demo video remain outstanding.**

## B6 automation update (2026-12-28)

- Implemented 40 UI tests and 30 API tests.
- API suite: 30 passed, 0 failed.
- Chromium UI suite: 36 passed, 3 failed, 1 skipped. All three failures are axe checks that exposed critical/serious live-site accessibility findings; the authenticated-session smoke test was skipped after configured credentials received HTTP 401. A subsequent isolated auth run passed 1/1.
- Selected P1 suite: 42 passed, 0 failed across Chromium, Firefox and WebKit (14 selected test cases per browser).
- The guest checkout flow was verified through the sign-in/guest prompt only. No payment or production order was submitted.
- Isolated cart setup, API cart operations, teardown, and distinct-cart isolation passed.

The B6 test deliverable is complete. These targeted results do not replace the required three full UI/API runs, complete defect triage, or broad traceability verification. Axe findings remain recorded test observations and are not represented as fixed application defects.

## Executive summary

- Application: Toolshop
- Test window: 2026-12-25 to 2026-12-28
- Latest tested source commit: `e004cfb`
- Framework: Playwright
- Browsers: Chromium, Firefox and WebKit
- API-only execution: 11 passed, 0 failed
- Latest local `npm test`: 136 passed, 14 failed, 0 skipped (150 total)
- GitHub Actions run #7: 135 passed, 12 failed, 3 skipped (150 total)
- Full-suite executions for the current 150-test inventory: 2
- Latest local full-suite duration: 21.2 minutes
- HTML report: `playwright-report/index.html`

The latest local full-suite run executed 150 tests. A total of 136 passed and 14 failed. The failures require further investigation before they can be classified as confirmed application defects.

## Coverage and results

| Metric | Result |
|---|---|
| Planned test cases | 107 reviewed CSV test cases |
| Acceptance scenarios | 55 reviewed scenarios |
| API-only run | 11 passed, 0 failed |
| Latest local full-suite execution | 150 tests |
| Latest local full-suite passed | 136 |
| Latest local full-suite failed | 14 |
| Latest local full-suite skipped | 0 |
| GitHub Actions run #7 | 135 passed, 12 failed, 3 skipped |
| Full-suite runs at current inventory | 2 |
| Full-suite runs required | 3 |
| P1 end-to-end requirement coverage | Not fully verified |

The 150 executed tests are Playwright test executions across the configured projects. They should not be interpreted as 150 distinct SRS requirements or as proof that all 107 reviewed CSV test cases were executed.

## Observed failure areas

- Nine accessibility smoke-check failures (homepage, login and contact checks in Chromium, Firefox and WebKit).
- Five additional Firefox failures involving catalog pagination, guest checkout, eco-friendly filtering, and two password-recovery checks.

The GitHub Actions run also failed the three accessibility checks in each browser and the registration/login journey in each browser. Its three skipped tests and the local Firefox-only failures show that the results differ between environments. Further investigation is required; these observations are not confirmed defects.

## Open defects and risks

- 14 failures in the latest local run and 12 failures in CI require triage.
- Login-after-logout inconsistency remains an investigation item.
- Complete P1 automation coverage has not been verified.
- One additional current-inventory full-suite run is required; controlled flaky analysis remains outstanding.
- Five or more reproducible defects with GitHub Issue links have not been established.
- Checkout/payment completion and other unverified workflows must not be claimed as tested.

## AI reflection — five concrete examples

Complete these with personally checked evidence before submission:

1. AI-generated requirement that did not match the observed UI.
2. AI-generated API path or status that did not match `openapi.json`.
3. AI assumption about duplicate registration contradicted by observation.
4. AI assumption about profile update success contradicted by an Unauthorized response.
5. AI assumption about checkout/payment completion not supported by the observed flow.

For each example, record:

AI claim → Verification method → Actual evidence → Correction.

Do not present an unverified example as a completed reflection.

## Go / No-Go decision

**Decision: NO-GO for claiming complete QA validation.**

Reason:
- 14 tests failed in the latest local full-suite run.
- Two full-suite executions of the current inventory are available, with different outcomes.
- P1 automation coverage remains unverified.
- Defect confirmation and complete evidence are outstanding.

Known limitations:
- Test automation failures have not all been root-caused.
- Three-run flaky analysis is incomplete.
- Full acceptance criteria execution is not established.
- The test summary does not represent production certification.

Approver: Pending.

## 5-minute demo video

- Repository tour: Pending
- SRS ID traced to acceptance scenario, test case and automated test: Pending final verification
- Show tests running: Available through Playwright execution and HTML report
- Show one verified defect and evidence: Pending confirmation
- Video URL: Not recorded