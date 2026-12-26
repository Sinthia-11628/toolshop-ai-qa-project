# A8 — Architecture Decision Records (ADR)

## Purpose
This task records two project-level decisions for the Toolshop QA automation approach.

## Deliverables
- `docs/05-adr/0001-framework.md` — Playwright + JavaScript framework decision.
- `docs/05-adr/0002-test-data-and-auth.md` — synthetic test data and authentication strategy.
- `docs/00-ai-review-log.md` — A8 decision summary, alongside the earlier SRS-R1 and A7 verification history.
- `docs/21-task-checklist.md` — updated task status.

## Key decisions
1. Use Playwright with JavaScript for UI and API automation.
2. Use a hybrid test-data strategy: a dedicated synthetic account for login/session tests and unique generated users for registration tests.

## Security and reliability controls
- Never commit `.env`, passwords, tokens, cookies, TOTP secrets or personal data.
- Keep CI credentials in repository secrets.
- Generate unique synthetic registration identities.
- Clean up only test-created data through documented and safe operations.
- Do not weaken authorization assertions to make tests pass.
- Validate automated login/session behaviour during B5; manual HTTP success alone does not prove Playwright authentication reliability.

## Review status
The ADRs are fully drafted as recommended project decisions. The project owner should review and sign off on the choices before treating them as formally approved. No unverified automation result is claimed here.

## Apply and commit
Extract this package into the project root, preserving the existing project files. Then run:

```powershell
git status
git add A8_README.md docs/05-adr/0001-framework.md docs/05-adr/0002-test-data-and-auth.md docs/00-ai-review-log.md docs/21-task-checklist.md
git commit -m "A8: add framework and test data ADRs"
```

Do not add `.env` to Git.
