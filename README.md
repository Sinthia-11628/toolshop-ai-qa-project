# Toolshop AI-Driven QA Project

An individual QA project for the Toolshop demo application, using JavaScript and Playwright. The repository contains requirements and design documents, acceptance scenarios, draft test cases, UI/API automation, screenshots, and GitHub Actions configuration.

## AI tool

GitHub Copilot Chat in Visual Studio Code. The repository rules are in `.github/copilot-instructions.md`; reusable prompts and review resources are under `.github/` and `docs/prompts/`. The AI usage and review logs record the work and decisions that have actually been made.

## Requirements and current status

The assignment brief is documented in `docs/21-task-checklist.md`. The acceptance files currently contain 52 scenarios tagged to all 95 FR, API and NFR requirement IDs. The CSV has 96 AI-generated test-case drafts mapped across all 95 SRS IDs; P1 acceptance and draft-case mapping is 40/40, while requirement-level automation and execution coverage remain unverified. One API-only execution passed 11/11 checks; the full suite has not been confirmed by three runs. Do not treat draft test cases, candidate defects, or unexecuted tests as completed evidence. Human review decisions, confirmed defect issues, green CI on the latest commit, public repository submission, and demo video still need completion.

## Setup

Requirements: Node.js 22 or later and npm.

```bash
npm ci
npx playwright install
```

Copy `.env.example` to `.env` for local configuration. Set `BASE_URL` and `API_BASE_URL` if using a different environment. Tests that require an account also read `TEST_USER_EMAIL` and `TEST_USER_PASSWORD`; use a dedicated test account and keep the values only in `.env` or CI secrets. Never commit `.env`.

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
