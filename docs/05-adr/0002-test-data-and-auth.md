# ADR-0002: Test Data and Authentication Strategy

- Status: Proposed — validate against OpenAPI and app behaviour
- Date: 2026-12-25

## Context
Tests need authenticated sessions and isolated data. Manual exploration used a synthetic account, but credentials must not enter source control.

## Options
1. Create a fresh test account via the documented registration API for each run.
2. Use a pre-created dedicated test account stored in CI secrets.
3. Reuse one account and clean up records after each test.

## Proposed decision
Use a dedicated test account for login-only tests and create unique data via documented APIs for data-creation tests. Prefer API setup/teardown where supported by the OpenAPI contract. Do not delete shared or unrelated data.

## Controls
- `.env` is ignored by Git.
- `.env.example` contains names only, never real values.
- CI credentials are GitHub repository secrets.
- Use unique email aliases/test identifiers.
- Cleanup only records created by the test.
- Do not automate real payment or submit real payment credentials.
- Profile/password endpoints previously returned Unauthorized in manual checks; do not bypass auth or assume a fix.
