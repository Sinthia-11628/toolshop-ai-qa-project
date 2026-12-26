# ADR-0001: UI/API Automation Framework

- Status: Proposed — owner approval required
- Date: 2026-12-25

## Context
The project requires browser UI automation and direct API tests, reusable page objects, environment-based configuration, and CI execution.

## Options
| Option | Pros | Cons |
|---|---|---|
| Playwright + JavaScript | Chromium/Firefox/WebKit, APIRequestContext, trace/video, good CI support | Requires Node/npm familiarity |
| Selenium + JavaScript | Mature ecosystem | More setup and driver management |
| Cypress | Friendly UI runner | Browser and API workflow differences; less suitable for this project's cross-browser requirements |

## Decision
Proposed: Playwright with JavaScript because the assignment explicitly supports it and the repository is already being prepared for Playwright.

## Consequences
- Use Page Object Model for UI pages.
- Use Playwright APIRequestContext for API checks.
- Keep secrets in `.env` locally and GitHub Actions Secrets in CI.
- Run P1 browser tests on Chromium, Firefox and WebKit.
- Decision must be confirmed by the project owner.
