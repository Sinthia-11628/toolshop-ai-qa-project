# B5 patch application

This patch contains only B5 implementation/documentation changes. Extract it into the existing project root and allow the files to merge/overwrite when prompted. It deliberately does not contain `.env`, `.git`, `node_modules`, test results, reports, or trace archives.

## Owner action required

1. Copy `.env.example` to `.env` only if you do not already have a local `.env`.
2. Enter the dedicated synthetic account in `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` locally. Do not paste credentials into chat or commit `.env`.
3. Run `npx playwright test tests/ui/authenticated-session.spec.js --project=chromium`.
4. If it passes, run `npx playwright test tests/api/fixtures.spec.js --project=api` and then `npm test`.
5. B5 is not fully verified until the authenticated-session test passes with the owner's account and the API fixture cleanup succeeds.

If both credential variables are blank, the authenticated-session smoke test is skipped while other tests can run. If only one is set, or supplied credentials return HTTP 401, global setup fails clearly.
