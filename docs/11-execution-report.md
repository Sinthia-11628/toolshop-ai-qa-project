# B8 — Test Execution and Flaky-Test Report

Status: PARTIAL — one API-only run is recorded below. The complete UI/API suite has not been run three times.

## Run metadata
- Date: 2026-12-25 (date only; exact time not recorded)
- Git commit: working tree based on `63ba989` (changes in this report are uncommitted)
- Environment / base URL: Public Toolshop API, `https://api.practicesoftwaretesting.com`
- Playwright version: 1.66.1 (from Playwright runtime output)
- Browser versions: Not applicable to API-only run
- Command: `npm run test:api`
- API-only run: 11 passed, 0 failed (6.4 seconds), after network access was allowed
- Full suite run 1: Not run
- Full suite run 2: Not run
- Full suite run 3: Not run

## Results by SRS ID
| SRS ID | Test IDs | Run 1 | Run 2 | Run 3 | Final status | Evidence |
|---|---|---|---|---|---|---|
| API-01..API-05 (partial endpoint checks) | `tests/api/contracts.spec.js` | API-only run: 11 tests passed | Not run | Not run | Partial API smoke passed; requirement-level mapping not yet verified | Playwright output; `test-results/` is ignored |

## Flaky tests
| Test ID | Failure pattern | Root cause (proven only) | Fix / quarantine | Retest |
|---|---|---|---|---|
| — | One API-only run passed; three full-suite runs have not been performed | — | No flaky analysis possible from one API run | — |

## Summary
Do not enter full-suite pass rates until all three complete runs have been performed and results collected. The 11/11 result above applies only to the API tests in one run.
