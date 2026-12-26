# A10 — QA Strategy v2 (Final Owner-Approved Package)

**Approval date:** 2026-12-26  
**Project:** Toolshop AI-Driven QA

## Files in this package

1. `docs/07-qa-strategy.md` — final QA Strategy v2, including scope, test levels/types, risk register, environment, entry/exit/suspension criteria, roles and Part B sequence.
2. `docs/00-ai-review-log.md` — complete prior review history carried forward, including SRS-R1, ADR decisions, A7 evidence addendum, DESIGN-R1 and the final STRATEGY-R1 decisions.
3. `docs/21-task-checklist.md` — updated A1–A10 and B1–B11 checklist; A10 is marked owner-approved, while commit/push and Part B execution remain separate.
4. `A10_README.md` — this instruction file.

## Apply the files

Extract the ZIP into the project root:

`G:\SQA Leanrning\Ostad\Ostad assignment\toolshop-ai-qa-project`

Allow the three `docs` files to replace the existing files:
- `docs/07-qa-strategy.md`
- `docs/00-ai-review-log.md`
- `docs/21-task-checklist.md`

Keep this README at the project root as `A10_README.md`.

## Verify and commit in PowerShell

Run these commands from the project root:

```powershell
git status
Get-Content docs/07-qa-strategy.md
Get-Content docs/00-ai-review-log.md -Tail 90
Get-Content docs/21-task-checklist.md
```

If the files look correct, make the A10 commit separately:

```powershell
git add docs/07-qa-strategy.md docs/00-ai-review-log.md docs/21-task-checklist.md A10_README.md
git commit -m "A10: complete QA strategy review and update"
git status
```

A successful local commit does not automatically push to GitHub. Push only when you are ready and verify the remote result separately.

## Owner-approved decisions

The Project Owner approved all ten STRATEGY-R1 recommended decisions (F01–F10) and the overall A10 QA Strategy v2 approach on 2026-12-26:
- Accepted: F05
- Changed: F01–F04 and F06–F10
- Rejected: none

## Important limitations

Approval of A10 does not mean Part B testing has been completed. Performance measurements, accessibility checks, full cross-browser results, complete B10 traceability, confirmed defects and the B11 video/report still require their own evidence. Do not mark tests Passed unless they were actually executed and their results were checked.
