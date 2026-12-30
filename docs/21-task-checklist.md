# Toolshop AI-Driven QA Project — Task Checklist

**Last updated:** 2026-12-30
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
| B2 | `docs/09-acceptance/*.feature` | Owner approved; scenario review completed; committed and pushed | Six feature files contain 55 reviewed scenarios. Commit `5940134` successfully pushed to `origin/main`. Execution remains separate from scenario approval. |
| B3 | `docs/10-test-cases.csv` | Owner approved; revised cases committed and pushed | 107 reviewed test cases. All Actual Status values remain Not Run and Evidence values remain Not captured. Commit `678cc21` successfully pushed to `origin/main`. |
| B4 | TC-R1 review decisions | Owner approved; deliverable prepared | All 19 TC-R1 findings were accepted and recorded. Revised `docs/10-test-cases.csv`, added TC-108 for the API-03 unknown-ID response and updated traceability. All Actual Status/Evidence values remain Not Run/Not captured; this is design review, not test execution. |
| B5 | Playwright framework, Page Objects, API client, auth and fixtures | Completed | Framework implementation and targeted runtime verification are complete. The latest targeted authenticated-session run passed 1/1; login succeeded and temporary storage state was created. The isolated API cart fixture also passed. Earlier authentication HTTP 401 and cleanup observations remain historical evidence and do not invalidate the completed framework deliverable. |
| B6 | 40 UI + 30 API tests, E2E, isolation, axe and 3-browser P1 suite | Partial | The latest local non-accessibility regression passed 141/141 tests across Chromium, Firefox, WebKit and API with 0 failed and 0 skipped. This run excluded the nine `@NFR-09` accessibility tests; their critical/serious findings remain unresolved. The latest 141-pass result is a local execution, not a GitHub Actions green run. Complete 150-test post-stabilization execution remains pending. |
| B7 | GitHub Actions workflow and report artifact | Completed — CI workflow and artifact verified; test failures tracked separately under B6/B8 | `.github/workflows/tests.yml` is configured for push, pull request and manual triggers with Node.js 22, `npm ci`, Playwright browser installation, test execution and HTML report upload. GitHub Actions Runs #7 and #8 executed. Run #7 uploaded the HTML report artifact successfully. Run #8 recorded 133 passed, 2 flaky and 3 skipped but the overall run failed. Test failures are tracked under B6/B8; no green GitHub Actions claim is made. |
| B8 | Execution report and flaky-test analysis | Partial — controlled repeat-run stability verification completed but not verified | Baseline passed 141/141 selected non-accessibility tests. Three repeat runs produced distinct execution issues: Repeat 1 global setup registration timeout; Repeat 2 Chromium catalog rendering/visibility failure; Repeat 3 Firefox product-card visibility timeout and catalog API HTTP 500. No code/configuration changes were made during the controlled runs. |
| B9 | 5+ reproducible defects, GitHub Issues and evidence | Completed — 5 defects documented and tracked | Five accessibility defects (A11Y-001 to A11Y-005) have reproduction records and screenshots under `docs/evidence/b9/`. GitHub Issues #1–#5 were created and their URLs recorded in `docs/b9-accessibility-defect-verification.md`. Accessibility execution produced 9 failures across Chromium, Firefox and WebKit. No application code was changed. Full WCAG conformance is not claimed. |
| B10 | `docs/13-traceability.md` | Partial — 40/40 P1 exact automation mappings; 37/40 passed in the original B10 execution; 3 remain unresolved | All 99 SRS IDs are mapped, with exact automation for 40/40 P1 requirements. The original execution recorded 37/40 passed and 3 failed: FR-CART-02, FR-CART-08 and FR-CHK-05. A Chromium blocker retest on 2026-12-30 reproduced FR-CART-02 (product image missing) and FR-CHK-05 (house number empty). FR-CART-08 passed once in the initial retest but produced 2 passed and 1 failed in a subsequent three-repeat run, confirming intermittent cart-count behavior. Latest evidence: `docs/evidence/b10-p1-blocker-retest-20261230-132757.txt` and `docs/evidence/b10-fr-cart-08-repeat-20261230-132954.txt`. All three P1 requirements remain unresolved. CSV execution remains 108/108 Not Run; API-06–API-10 and most NFR mappings remain gaps. B10 is not complete. |

| B11 | `docs/14-test-summary.md` and 5-minute demo video | Partial | Test summary updated with the latest 141-test selected non-accessibility regression, 108 unique documented CSV test cases, B8 repeat findings, five B9 accessibility defects, B10 P1 retest findings, evidence-based AI-assisted QA reflections and the final NO-GO decision. The five-minute demo video has not yet been recorded and remains pending. |


## B3 review outcome

- B3-R1 decisions approved on 2026-12-26: **7 total** — 7 Changed (B3-R1–B3-R7), 0 Accepted, 0 Rejected.
- `docs/10-test-cases.csv` revised to 107 test cases. Existing test case IDs TC-001–TC-096 retained; TC-097–TC-107 added for missing account requirements and separate API conditions.
- All `Actual Status` values remain **Not Run** and all `Evidence` values remain **Not captured**. B3 review is design review only, not test execution.

## B4 review outcome

- TC-R1 decisions approved by the Project Owner: **19 total** — 19 Accepted, 0 Changed, 0 Rejected.
- `docs/10-test-cases.csv` now contains TC-001–TC-108. TC-108 adds API-03 unknown-product response coverage; the traceability row links both existing and unknown product cases.
- All `Actual Status` values remain **Not Run** and all `Evidence` values remain **Not captured**. B4 review is design review only, not test execution.
- The assignment's target of at least eight reasoned rejected findings remains unmet. No rejections were invented.

## B5 framework status

- Implemented: API client, environment-backed base URLs, Page Objects, one-time browser login setup, stale/temporary auth-state handling, reusable authenticated-page fixture, and isolated cart create/add/delete fixture.
- Added `tests/ui/authenticated-session.spec.js` to exercise the authenticated-page fixture. It is skipped only when both account variables are blank.
- Global setup fails clearly when only one credential is supplied or login returns an unexpected status. HTTP 401 is logged without exposing credentials and skips only the authenticated-session smoke test; unrelated suites continue.
- `npx playwright test tests/ui/authenticated-session.spec.js --project=chromium` — **1 passed**; authentication setup succeeded, temporary storage state was created, and the authenticated-session fixture opened the account page.
- `npx playwright test tests/api/fixtures.spec.js --project=api` — **1 passed**; the isolated cart fixture created a cart and cleaned it up through the API.
- These were the two targeted B5 verification runs; the full suite was not rerun as part of this verification.
- A previously generated synthetic account returned HTTP 403 to the documented customer self-delete operation. This historical cleanup observation does not block the confirmed B5 fixture verification; do not attempt privileged deletion.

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

B1 was committed and pushed in commit `e234cbe`. B2 was committed and pushed in commit `5940134`. B3 was committed and pushed in commit `678cc21`. The user confirmed successful pushes to `origin/main`. B6 test stabilization is in local commit `d7b88ee`, not pushed; the additional B6 test and documentation changes from this task are also local and uncommitted. B4 review corrections are recorded in the dedicated B4 task commit; push status is not asserted. B5 framework and documentation changes await a dedicated commit; targeted verification passed, while the full suite was not rerun for B5. Latest full-suite execution results are recorded in the B8 and B11 reports.