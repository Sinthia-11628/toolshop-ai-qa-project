# 21-Task Submission Checklist

| Task | Required deliverable | Pack status |
|---|---|---|
| A1 | Rules, reviewer, .env.example, .gitignore, prompts, logs | Existing repository files; verify pushed |
| A2 | `docs/01-srs.md` v1.0 | User says replaced; self-check counts/IDs |
| A3 | SRS v1.1 + 10+ SRS-R1 decisions | Completed locally: SRS v1.1 and 10 decisions recorded in `docs/00-ai-review-log.md`; confirm commit/push separately |
| A4 | `docs/02-architecture.md` | Completed locally: logical architecture, component boundaries, 81 exact OpenAPI operations, authentication flow, test seams, risks and limitations documented; commit/push separately |
| A5 | `docs/03-data-model.md` | Revised API-informed Level 0/Level 1 DFD, conceptual ER model, schema-backed entity inventory, test ideas, and explicit evidence gaps; physical database details not inferred |
| A6 | `docs/04-interfaces.md` | Completed: exact OpenAPI-derived operation inventory (81 operations / 57 paths), request/response schemas, security declarations, errors and candidate SRS mapping |
| A7 | SRS v1.2 + 10+ live verification items | Completed: SRS v1.2, live-verification report, OpenAPI evidence, UI/account screenshots, and NET-01–NET-10 evidence organized in the final A7 package; no further A7 evidence requested |
| A8 | Two ADRs | Completed and added by the user: Playwright framework ADR and test-data/auth ADR recorded as accepted decisions with safeguards and review triggers |
| A9 | `docs/06-compliance-review.md` + DESIGN-R1 | Compliance matrix and 8 DESIGN-R1 findings prepared; proposed dispositions require project-owner confirmation before formal sign-off |
| A10 | `docs/07-qa-strategy.md` v2 + 8+ review decisions | Draft supplied; review and decide |
| B1 | `docs/08-test-plan.md` | Draft supplied; review |
| B2 | `docs/09-acceptance/*.feature`, 30 scenarios | 52 scenarios tagged to all 95 FR/API/NFR IDs; still needs human review and validation |
| B3 | `docs/10-test-cases.csv`, 80 cases | 96 SRS-linked AI drafts generated; exact inputs, technique selection and expected results require human review |
| B4 | TC-R1 10+ decisions | Prompt supplied; review and decide |
| B5 | Playwright framework, POM, API client, auth/fixtures | Starter only; complete against verified contracts |
| B6 | 40 UI + 30 API tests, E2E, isolation, axe, 3 browsers | NOT DONE; must implement and execute |
| B7 | GitHub Actions workflow, report artifact | Workflow supplied; push and verify green |
| B8 | Three full runs and flaky analysis | One API-only run: 11 passed; three complete UI/API runs and flaky analysis still required |
| B9 | 5+ real defects, GitHub Issues + evidence | Candidate observations listed; reproduce and create issues |
| B10 | `docs/13-traceability.md`, 100% P1 | 95 exact SRS rows; 40/40 P1 IDs link to a tagged scenario and draft case, but automation assertions and execution are unverified |
| B11 | `docs/14-test-summary.md` + 5-minute video | Template supplied; actual results/reflection/video required |

## Critical truth
A draft file is not a completed task. Do not submit `Not Run`, generic test cases, unreviewed AI findings, or candidate defects as completed evidence.
