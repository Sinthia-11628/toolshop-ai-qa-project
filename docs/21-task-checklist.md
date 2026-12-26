# Toolshop AI-Driven QA Project — Task Checklist

**Last updated:** 2026-12-26  
**Project:** Toolshop (Option A)

Status labels:
- **Completed:** deliverable has been prepared and reviewed based on the available project evidence.
- **Owner approved:** the Project Owner explicitly approved the relevant decisions.
- **In progress / pending:** further review, execution, evidence, or repository action remains.
- **Not complete:** the required deliverable has not yet been produced or verified.

## Part A — Requirements, design and strategy

| Task | Required deliverable | Current status | Notes |
|---|---|---|---|
| A1 | Rules, reviewer, `.env.example`, `.gitignore`, reusable prompts, AI usage/review logs | Existing repository files; verify pushed | Confirm repository history and remote state before submission. |
| A2 | `docs/01-srs.md` v1.0 | Completed | SRS baseline created. Requirement counts and IDs should be checked against the final SRS. |
| A3 | SRS v1.1 and 10+ SRS-R1 decisions | Completed | Ten review findings and decisions recorded; subsequent A7 evidence addendum retained. |
| A4 | `docs/02-architecture.md` | Completed | Architecture includes the documented API operation inventory, authentication flow, test seams and risks. |
| A5 | `docs/03-data-model.md` | Completed | API-informed DFDs, conceptual ER model and schema-backed entity inventory prepared. |
| A6 | `docs/04-interfaces.md` | Completed | Interface inventory prepared from the documented OpenAPI operations and paths. |
| A7 | SRS v1.2, live verification, OpenAPI and UI/account/Network evidence | Completed | Includes feature inventory, live-verification notes, evidence folders and NET-01–NET-10. Evidence supports only the specific captured journeys/operations. |
| A8 | `docs/05-adr/0001-framework.md`, `0002-test-data-and-auth.md` | Owner accepted | Playwright/JavaScript and hybrid synthetic test-data/auth decisions recorded with safeguards. |
| A9 | `docs/06-compliance-review.md` and DESIGN-R1 review | Owner approved | All eight DESIGN-R1 final dispositions approved on 2026-12-26. |
| A10 | `docs/07-qa-strategy.md` v2 and 8+ review decisions | Owner approved | Strategy v2 finalized; all 10 STRATEGY-R1 decisions F01–F10 approved on 2026-12-26. A10 was committed and pushed; the latest user-confirmed push is included in the repository history. |

## Part B — Test planning, automation and reporting

| Task | Required deliverable | Current status | Notes |
|---|---|---|---|
| B1 | `docs/08-test-plan.md` | Owner approved; deliverable prepared | Updated against approved A10 QA Strategy v2 and SRS v1.2. All seven B1-R1 findings have owner-approved dispositions. User confirmed commit `e234cbe` and successful push to `origin/main`. |
| B2 | `docs/09-acceptance/*.feature` | Owner approved; scenario review completed, commit/push pending | Six feature files revised after all seven B2-R1 decisions were approved. Corrected FR-ACC mapping, quantity-one acceptance, performance/browser criteria, negative/boundary coverage, scenario preconditions and NFR separation. Current feature set contains 55 scenarios; execution remains not run. |
| B3 | `docs/10-test-cases.csv` | Owner approved; test-case review prepared | Revised 96 existing cases and added 11 focused cases (107 total). Corrected FR-ACC mapping, specific steps/data, password boundaries, checkout overlap, API outcome separation, B1 NFR alignment and unverified scope. All remain Not Run; execution/evidence still pending. |
| B4 | TC-R1 review decisions | Prompt supplied; owner review pending | Review duplicates, missing negative/boundary coverage and vague expected results; record each decision and reason. |
| B5 | Playwright framework, Page Objects, API client, auth and fixtures | Starter implementation only | Complete configuration, reusable setup, test data creation and safe cleanup. |
| B6 | 40 UI + 30 API tests, E2E, isolation, axe and 3-browser P1 suite | Not complete | Required test counts and successful runs must be demonstrated; do not count inspection-only or unverified tests as passing tests. |
| B7 | GitHub Actions workflow and report artifact | Workflow supplied; CI verification pending | Push the workflow and verify the latest GitHub Actions run and uploaded report artifact. |
| B8 | Execution report and flaky-test analysis | Partial | One API-only run recorded as 11 passed. Three full UI/API runs and flaky-test analysis remain required. |
| B9 | 5+ reproducible defects, GitHub Issues and evidence | Candidate observations only | Reproduce each issue, capture evidence, assign SRS ID/severity, and create issue links. Do not report unverified candidates as confirmed defects. |
| B10 | `docs/13-traceability.md` | Partial; completion pending | Current work maps 40/40 P1 requirement IDs to tagged scenarios and draft cases. Automation assertions and execution status are not yet fully verified; complete the end-to-end mapping before claiming 100%. |
| B11 | `docs/14-test-summary.md` and 5-minute demo video | Template supplied; pending | Add actual execution results, coverage, open defects, risks, go/no-go recommendation and 5+ evidence-based AI reflection examples; record the video link. |

## B3 review outcome

- B3-R1 decisions approved on 2026-12-26: **7 total** — 7 Changed (B3-R1–B3-R7), 0 Accepted, 0 Rejected.
- `docs/10-test-cases.csv` revised to 107 test cases. Existing test case IDs TC-001–TC-096 retained; TC-097–TC-107 added for missing account requirements and separate API conditions.
- All `Actual Status` values remain **Not Run** and all `Evidence` values remain **Not captured**. B3 review is design review only, not test execution.

## B2 review outcome

- B2-R1 decisions approved on 2026-12-26: **7 total** — 7 Changed (B2-R1–B2-R7), 0 Accepted, 0 Rejected.
- The six `docs/09-acceptance/*.feature` files contain 55 reviewed scenarios after adding distinct Profile coverage and separating quantity-one cart-count behaviour from quantity-selector quantity-two behaviour.
- B2 approval covers scenario design and requirement mapping only. It does not mean any scenario has been executed or passed.

## B1 review outcome

- B1-R1 decisions approved on 2026-12-26: **7 total** — 1 Accepted (B1-R7), 6 Changed (B1-R1–B1-R6), 0 Rejected.
- `docs/08-test-plan.md` now includes aligned scope, safe API limits, individual-project roles, measurable entry/exit criteria, phased B1–B11 dependencies and the A10 R-01–R-08 risk register.
- B1 approval is approval of the test plan only. It does not mean B2–B11 tests or evidence are complete, executed or passed.

## Important evidence and scope reminders

- A7 NET-09 and NET-10 establish only their captured successful responses; they do not prove every profile/password scenario.
- Duplicate registration returned HTTP 409 in NET-07. The separate login-after-logout observation remains an investigation item.
- Postcode 1205/1216 observations remain possible discrepancies until the UI value is compared with the corresponding sanitized API response.
- Checkout may be tested through the verified payment stage, but do not submit a real payment or place a production order.
- Admin scope/access must be confirmed before adding Admin tests.
- Report exact browser/test results; selected Chromium/Firefox/WebKit runs do not establish universal compatibility.
- The user's remaining evidence items for later verification: screenshots of the My Account area/options and `docs/evidence/openapi.json`, if not already available in the working repository.

## Repository actions

B1 was committed and pushed in commit `e234cbe`, as confirmed by the user. B2 was committed and pushed in commit `5940134`, as confirmed by the user. B3 files are prepared for replacement; stage and commit B3 separately after reviewing the local diff. Do not claim B3 commit/push is complete until the terminal confirms it.
