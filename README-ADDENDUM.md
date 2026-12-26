# Toolshop QA Project — Submission Status Addendum

This pack contains draft deliverables and starter automation files for the remaining tasks.
It is not evidence that tests have executed or that all 21 tasks are complete.

## Existing files to preserve
- `docs/01-srs.md` — user replaced this file already.
- A1 files and evidence already in the repository.
- `docs/evidence/feature-inventory.md`
- `docs/evidence/openapi.json`

## Important
1. Review every `[VERIFY]` item against the live Toolshop app/OpenAPI document.
2. Do not mark tests Passed until you run them and record the actual result.
3. Do not commit `.env`, passwords, tokens, QR/manual 2FA secrets, or personal account data.
4. Fill actual commit hashes, GitHub Actions status, screenshots/traces, defect links and demo URL.
5. Existing account/profile API operations showed `Unauthorized`; this pack records that as observed, not as a proven root cause.

## Install and run (after reviewing configuration)
```bash
npm install
npx playwright install
npx playwright test
```

The starter tests are intentionally tagged/skipped where endpoint contracts or stable test data
must first be confirmed. Remove `test.skip` only after supplying verified data and selectors.
