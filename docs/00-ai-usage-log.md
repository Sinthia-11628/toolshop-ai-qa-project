
# AI Usage Log — Toolshop QA Project

| Task | Tool and Model | Prompt File | What the AI Produced | What I Changed | Time Saved (Estimate) |
|---|---|---|---|---|---|
| A1 - Repository setup | ChatGPT - GPT-6 | Direct ChatGPT conversation | Repository setup guidance and folder structure | Followed the instructions and created the repository structure | 10 min |
| A1 - Reusable prompts | ChatGPT - GPT-6 | Direct ChatGPT conversation | Three reusable QA prompts | Reviewed and saved the prompts in the repository | 10 min |
| A1 - Copilot instructions | ChatGPT - GPT-6 | Direct ChatGPT conversation | Project-specific Copilot instructions | Reviewed and saved the instructions | 20 min |
| A1 - QA reviewer | ChatGPT - GPT-6 | Direct ChatGPT conversation | QA reviewer agent configuration | Reviewed and saved the agent file | 10 min |
| A1 - Environment configuration | ChatGPT - GPT-6 | Direct ChatGPT conversation | Example environment configuration and Git ignore rules | Saved the files in the repository | 10 min |
| Submission readiness audit | OpenAI Codex - GPT-6 | Assignment brief and repository review | Compared the brief with repository files; added a README with setup, run commands, and known completion gaps | Checked the findings against the current files; no execution results or human review decisions were inferred | Not estimated |
| B2/B3/B10 draft completion | OpenAI Codex - GPT-6 | Existing numbered prompts, SRS and repository files | Expanded to 52 acceptance scenarios, generated 96 SRS-linked test-case drafts, and generated an exact-ID traceability matrix | All 95 requirement IDs were mapped; 40 P1 IDs have scenario and test-case links; drafts remain unreviewed, and only the API suite has one recorded run | Not estimated |
| UI test timeout stabilization | Copilot SDK in VS Code | Direct user request | Diagnosed slow live-site navigation causing two WebKit authentication tests to exceed the default test timeout | Added a 60-second timeout to only those two tests; both passed in a targeted WebKit run without changing assertions | Not estimated |
| Live product-data test stabilization | Copilot SDK in VS Code | Direct user request | Diagnosed eco-product detail API errors for displayed IDs and an invalid-product cart response | Changed eco-filter verification to the visible eco badge and selected an in-stock product from the current API list for the cart journey; the related WebKit tests passed | Not estimated |
| B4 - Test-case review | Copilot SDK in VS Code (model not recorded) | Direct review conversation (TC-R1) | Reviewed 19 owner-approved findings; corrected misaligned contact/API cases, ambiguous expectations and technique labels; added an API-03 unknown-product case | Project Owner accepted all 19 recommendations. Kept all Actual Status and Evidence values unchanged; no test execution was claimed | Not estimated |
| B5 - Framework and fixtures | Copilot SDK in VS Code (model not recorded) | Direct project task and B5 assignment requirement | Added one-time auth setup, a reusable authenticated-page fixture, API client configuration, and an isolated cart fixture with API teardown | Targeted API fixture passed 1/1. Login returned HTTP 401 for configured local credentials; the disposable `B5 Automation` account (`toolshop-b5-*@example.com`) could not be deleted with customer credentials (HTTP 403). Auth-state path remains unverified and no credentials/tokens were logged | Not estimated |
| B5 - Authentication hardening and fixture verification design | ChatGPT - GPT-6 | Project Owner-approved B5 decisions and repository ZIP review | Made configured login failures fatal, allowed non-authenticated tests when both credentials are blank, added an authenticated-session smoke test, and clarified environment/setup documentation | Source changes prepared for owner execution. No account credentials were supplied or tested; authenticated storage-state creation remains pending. Existing API fixture pass is historical evidence, not a new run | Not estimated |
| B5 - Targeted runtime verification | Copilot SDK in VS Code (model not recorded) | Direct user-provided verification results | Recorded successful authenticated-session and isolated-cart fixture verification | `npx playwright test tests/ui/authenticated-session.spec.js --project=chromium` — 1 passed; authentication setup succeeded, temporary storage state was created, and the fixture opened the account page. `npx playwright test tests/api/fixtures.spec.js --project=api` — 1 passed; the isolated cart was created and cleaned up through the API. These targeted tests passed; the full suite was not rerun. No credentials or `.env` contents were recorded | Not estimated |
| B6 - Test suite completion and error isolation | Copilot SDK in VS Code | Direct user request | Added 9 UI tests (including axe smoke checks and a safe guest-checkout journey), 18 API tests, P1/SRS tags, and cross-browser execution coverage; corrected cart product selection and narrowed HTTP 401 handling to the optional authenticated-session smoke test | Verified 40 UI and 30 API tests. API passed 30/30; the tagged P1 suite passed 42/42 across Chromium, Firefox and WebKit; full Chromium UI was 36 passed, 3 axe failures and 1 optional auth skip. Recorded the live-site accessibility findings and the HTTP 401 condition without saving credentials. An initial 3-worker run was not treated as final; the sequential P1 rerun passed | Not estimated |
| B7 - GitHub Actions artifact hardening | Copilot SDK in VS Code | Direct user request | Reviewed the latest remote Actions run and its uploaded report artifact; restricted workflow token permissions and reduced uploaded paths/retention to limit unnecessary report storage | Latest remote run #6 failed the test step (96 passed, 19 failed, 1 flaky) but uploaded an artifact of 410,691,153 bytes. Updated workflow locally to upload only the HTML report for 14 days. A new pushed run is still required to verify this workflow revision | Not estimated |
| B8 - Failed-test stabilization and serial regression | Copilot SDK in VS Code | Direct user request | Replaced brittle timing/locator assumptions with observable catalog/cart/navigation state, used the eco-filter checkbox's accessible locator, and reduced Playwright's default worker count to one for the slow live application | Targeted affected scenarios passed 16/16 in Firefox and WebKit. `npx playwright test --grep-invert "@NFR-09"` ran 141 selected tests serially: 138 passed, 0 failed, 3 skipped in 16.3 minutes. The skips followed auth setup HTTP 401. Nine axe checks were excluded and remain observed external-site failures; no axe assertions were weakened. No credentials were printed | Not estimated |


| B11 - Test summary and evidence reconciliation | ChatGPT - GPT-6 | Direct project conversation and owner-provided execution evidence | Consolidated the latest regression results, test inventory, B8 repeat findings, B9 accessibility defects, B10 P1 retest status and final QA decision into the test summary | Checked all reported counts against the supplied terminal output and evidence references. Corrected the documented test-case inventory to 108 unique IDs and distinguished documented cases from executed tests. Kept unresolved findings open and the B11 demo video pending | Not estimated |


## AI Usage Principles

1. Review AI-generated content before accepting it.
2. Verify application behavior against reliable evidence.
3. Never invent API endpoints or application requirements.
4. Protect passwords, tokens, and other sensitive information.
5. Record AI mistakes and human corrections honestly.

## Responsibility

The project owner is responsible for reviewing and verifying AI-generated outputs.

This log will be updated after every project task.
