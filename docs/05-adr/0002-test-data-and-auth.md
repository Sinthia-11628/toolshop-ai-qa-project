# ADR-0002: Test Data and Authentication Strategy

- Status: Recommended decision with safeguards — validate automation behaviour during B5
- Date: 2026-12-26
- Decision owner: Project owner (review/sign-off)

## Context
UI and API tests need authenticated sessions and isolated data. The public application has shown inconsistent login behaviour in manual exploration, and profile/password operations returned `Unauthorized`. Credentials and session secrets must not enter source control.

## Options considered
1. Create a fresh test account through the documented registration API for each test run.
2. Use a dedicated, pre-created test account held in local environment variables and CI secrets.
3. Reuse one account and clean up only data created by the test.

## Decision
Use a **hybrid approach**: keep a dedicated test account for login/session scenarios, and generate unique synthetic users for registration tests. Use documented API setup/teardown only where the contract and environment permit it. Do not assume that every API endpoint is safe for automated data mutation.

## Controls
- `.env` remains ignored by Git; `.env.example` contains variable names/placeholders only.
- CI credentials are stored as GitHub Actions repository secrets.
- Generate unique email addresses and strong random passwords for registration tests; never hard-code a real person's credentials.
- Do not log passwords, access tokens, cookies, TOTP setup keys or personal data.
- Clean up only records created by the current test and only where a documented, safe cleanup operation exists.
- Do not automate real payment or submit real payment credentials.
- Treat `Unauthorized` responses as observed failures to investigate; do not bypass authorization or weaken assertions to make tests pass.
- A test must not depend on another test's execution order or shared mutable state.

## Review trigger
Revisit after A7 captures login/logout and account-operation requests, or if the API contract's auth/session model changes.
