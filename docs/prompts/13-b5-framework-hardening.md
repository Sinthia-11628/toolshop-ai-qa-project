# B5 — Framework and Authentication Hardening Prompt

Review the Toolshop Playwright framework against the B5 assignment requirement. Inspect `playwright.config.js`, `src/api/`, `src/fixtures/`, `src/pages/`, `tests/global-setup.js`, `tests/global-teardown.js`, `tests/api/fixtures.spec.js`, and relevant documentation.

Requirements:
- Keep application and API base URLs configurable through `.env`.
- Read the dedicated synthetic account from `TEST_USER_EMAIL` and `TEST_USER_PASSWORD`; never hardcode, print, commit, or request credentials in chat.
- Log in once in global setup when both credentials are configured; require HTTP 200 and successful `/account` navigation before saving storage state.
- Fail setup for HTTP 401, unexpected statuses, or partial credential configuration. If both credentials are blank, permit unrelated tests and skip only tests that require authentication.
- Store auth state only under the git-ignored `playwright/.auth/` directory and remove stale state before a run and generated state after a run.
- Provide a reusable `authenticatedPage` fixture and a smoke test that proves it can open `/account`.
- Create isolated test data through documented API operations and delete it in fixture teardown, including when the test body fails. Never invent endpoints or use privileged cleanup.
- Preserve existing passing tests and avoid unrelated refactoring.
- Update README, task checklist, AI usage/review logs, and this prompt only with claims supported by source or actual execution.

Before reporting completion, list modified files and distinguish source review from runtime verification. Do not claim authentication is verified until the owner configures credentials locally and the authenticated-session test passes.
