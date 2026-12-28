# Toolshop AI-Driven QA Project

An individual QA project for the Toolshop demo application, using JavaScript and Playwright. The repository contains requirements and design documents, acceptance scenarios, draft test cases, UI/API automation, screenshots, and GitHub Actions configuration.

## AI tool

GitHub Copilot Chat in Visual Studio Code. The repository rules are in `.github/copilot-instructions.md`; reusable prompts and review resources are under `.github/` and `docs/prompts/`. The AI usage and review logs record the work and decisions that have actually been made.

## Requirements and current status

The assignment brief is documented in `docs/21-task-checklist.md`. The acceptance files contain 55 scenarios tagged to all 95 FR, API and NFR requirement IDs. The CSV has 108 reviewed test-case drafts mapped across the SRS; P1 acceptance and draft-case mapping is 40/40, while requirement-level automation and execution coverage remain unverified. One API-only execution passed 11/11 checks; the full suite has not been confirmed by three runs. Do not treat draft test cases, candidate defects, or unexecuted tests as completed evidence. Human review decisions, confirmed defect issues, green CI on the latest commit, public repository submission, and demo video still need completion.

## Setup

Requirements: Node.js 22 or later and npm.

```bash
npm ci
npx playwright install
```

Copy `.env.example` to `.env` for local configuration. Set `BASE_URL` and `API_BASE_URL` if using a different environment. To enable authenticated testing, set BOTH `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` to a dedicated synthetic test account in the local `.env`. Leave both blank when running tests that do not require an authenticated session. A partially configured pair is treated as a configuration error.

When credentials are present, the Playwright global setup logs in once. A successful HTTP 200 login followed by navigation to `/account` creates temporary browser storage state under the git-ignored `playwright/.auth/` directory. An HTTP 401 or any unexpected login status fails setup; stale state is removed before every run. The authenticated-session smoke test then uses the reusable `authenticatedPage` fixture to verify access to `/account`. When both credentials are blank, only that authenticated-session smoke test is skipped; unrelated UI and API tests can still run.

The shared Playwright fixtures also provide an isolated cart created, populated and removed through the documented API. Cleanup runs in the fixture teardown even when the test body fails. Keep credentials only in `.env` or CI secrets. Never commit `.env` or generated auth state.

### B5 targeted verification

- `npx playwright test tests/ui/authenticated-session.spec.js --project=chromium` — **1 passed**. Authentication setup succeeded, temporary storage state was created, and the authenticated-session fixture opened the account page.
- `npx playwright test tests/api/fixtures.spec.js --project=api` — **1 passed**. The isolated cart fixture created a cart and cleaned it up through the API.
- These were targeted B5 runs; the full suite was not rerun for this verification.

## Run tests

```bash
npm test
npm run test:ui
npm run test:api
npm run report
```

Playwright is configured for Chromium, Firefox, WebKit, and API tests. Some tests may depend on verified test data or a dedicated account; inspect the current test code and record actual results before reporting coverage.

## CI

The GitHub Actions workflow is `.github/workflows/tests.yml`. Configure the required repository secrets (`BASE_URL`, `API_BASE_URL`, `TEST_USER_EMAIL`, `TEST_USER_PASSWORD`) before expecting account-dependent CI checks to run. A green status must be verified from the latest pushed commit.

## Demo video

Not recorded yet. Add the five-minute video URL here after recording the repository tour, one requirement-to-test trace, a test run, and one verified defect.

## Useful project files

- SRS: `docs/01-srs.md`
- Acceptance scenarios: `docs/09-acceptance/`
- Test cases: `docs/10-test-cases.csv`
- Execution report: `docs/11-execution-report.md`
- Defect summary: `docs/12-defect-summary.md`
- Traceability: `docs/13-traceability.md`
- Test summary: `docs/14-test-summary.md`
