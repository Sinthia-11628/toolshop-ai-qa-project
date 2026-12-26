# B1 — Test Plan (Draft)

## Objective
Validate Toolshop functional behaviour and documented API contracts, emphasizing P1 user journeys and observed risk areas.

## Scope
Registration/login, catalog, product details, cart, checkout entry, favorites/profile/2FA/invoices/messages, contact form, and API operations documented in OpenAPI.

## Out of scope
Real payment processing, production data modification, unverified admin workflows, load testing beyond approved limits.

## Approach
Risk-based testing; requirements → acceptance scenarios → test cases → automated tests → execution report → defects → traceability.

## Roles
| Role | Responsibility |
|---|---|
| QA engineer / student | Test design, execution, evidence, defect reporting |
| AI assistant | Drafting/review support; no autonomous approval |
| Instructor/reviewer | Evaluation |

## Schedule
Deadline-driven. Record actual start/end dates; do not invent completion dates.

## Test data
Dedicated synthetic account; unique test emails; non-sensitive product/cart data. No real payment details.

## Risks and mitigations
See `docs/07-qa-strategy.md`.

## Entry criteria
SRS and API contract reviewed; environment reachable; test account ready; Playwright installed.

## Exit criteria
All planned tests have actual status/evidence; all P1 requirements traced; unresolved defects and limitations documented.

## Suspension / resumption
Suspend for outage, account lockout, suspected data corruption, or real-payment risk. Resume after environment and data are safe.

## Deliverables
Acceptance `.feature` files, `docs/10-test-cases.csv`, automation under `tests/`, execution report, defect summary, traceability matrix, test summary, demo link.

## Review
AI review required once; human decision and reason recorded in the AI review log.
