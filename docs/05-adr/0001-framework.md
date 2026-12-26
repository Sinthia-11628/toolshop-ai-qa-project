# ADR-0001: UI/API Automation Framework

- Status: Recommended decision — aligned with the current project implementation
- Date: 2026-12-26
- Decision owner: Project owner (review/sign-off)

## Context
The project requires browser UI automation and direct API tests, reusable page objects, environment-based configuration, cross-browser execution and CI reporting. The repository already contains a Playwright JavaScript test suite and configuration.

## Options considered
| Option | Advantages | Trade-offs |
|---|---|---|
| Playwright + JavaScript | Chromium/Firefox/WebKit support, APIRequestContext, trace/video, integrated test runner and CI support | Requires Node/npm and asynchronous JavaScript knowledge |
| Selenium + JavaScript | Mature ecosystem and broad browser support | More driver and framework configuration |
| Cypress | Convenient developer experience and debugging | Different browser/API workflow; less aligned with the current cross-browser setup |

## Decision
Use **Playwright with JavaScript**. This is consistent with the existing project implementation and the requirement to exercise Chromium, Firefox and WebKit.

## Consequences
- Use Page Object Model where it reduces duplication; avoid unnecessary abstraction for simple tests.
- Use Playwright APIRequestContext for documented API contract tests.
- Keep local secrets in ignored `.env`; use repository secrets in CI.
- Record browser-specific failures separately; a run in one browser does not establish compatibility in all browsers.
- Preserve traces, screenshots and reports for failed tests without committing secrets or bulky transient artifacts.

## Review trigger
Revisit if the target application or assignment changes browser requirements, if maintenance cost becomes disproportionate, or if the team adopts another supported framework.
