# A10 — QA Strategy v2 (Draft)

## Scope
Toolshop web UI and documented REST API. Scope is limited to accessible features and approved test accounts. Admin and successful payment completion remain unverified.

## Test levels
- Component/unit: only if application source is available; not currently in scope.
- API/contract: validate documented request/response schemas and authentication.
- UI/system: registration, login, catalog, product details, cart, checkout entry, account, contact.
- End-to-end: login → catalog → product → cart → checkout entry (stop before real payment).

## Test types and mix
| Type | Focus | Priority |
|---|---|---|
| Functional | Main user journeys and field validations | P1 |
| Negative/boundary | Empty, malformed, min/max, unauthorized | P1/P2 |
| Compatibility | Chromium, Firefox, WebKit | P1 |
| Accessibility | axe smoke scan on key screens | P1 |
| Security smoke | Unauthorized access, no secret leakage | P1 |
| Performance | Measured response time under controlled conditions | P2; thresholds VERIFY |
| Exploratory | Address lookup, duplicate registration, intermittent login | P1 |

## Risk register
| ID | Risk | Likelihood (1-5) | Impact (1-5) | Score | Priority | Mitigation |
|---|---|---:|---:|---:|---|---|
| R-01 | Authentication instability | 3 | 5 | 15 | P1 | Repeat with stable network; capture traces |
| R-02 | Profile operations Unauthorized | 4 | 4 | 16 | P1 | Verify token/cookie and contract |
| R-03 | Incorrect Bangladesh address auto-population | 4 | 4 | 16 | P1 | Reproduce postal codes 1216 and 1205 |
| R-04 | Duplicate registration accepted | 3 | 4 | 12 | P1 | Compare UI and API contract |
| R-05 | Payment path unverified | 2 | 5 | 10 | P1 | Sandbox-only test |
| R-06 | Admin scope unknown | 3 | 3 | 9 | P2 | Confirm role and scope |

## Environments
- Local: Windows + Node.js + Playwright.
- Target: public Toolshop normal version.
- Browsers: Chromium, Firefox, WebKit.
- CI: GitHub Actions; credentials via secrets only.

## Entry criteria
- SRS reviewed and approved.
- OpenAPI endpoint inventory verified.
- Dedicated test account available.
- Environment variables configured without committing secrets.
- Test data and cleanup strategy approved.

## Exit criteria
- All planned P1 tests executed with recorded results.
- No open Critical/High defects without explicit release decision.
- 100% P1 traceability.
- Cross-browser P1 suite executed.
- CI status and flaky tests reported truthfully.

## Suspension criteria
Stop tests if the site is unavailable, account lockout occurs, payment would be real, or test activity risks modifying another user's data.

## STRATEGY-R1
Add at least 8 reviewed findings to `docs/00-ai-review-log.md` after human review. Do not copy these draft risks as review findings without checking them.
