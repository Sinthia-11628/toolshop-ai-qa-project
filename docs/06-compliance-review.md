# A9 — Design Compliance Review (Draft)

Status: Initial review based on the current architecture draft and observed UI. Re-check every P1 SRS row.

| SRS area / requirement group | Status | Evidence | Action |
|---|---|---|---|
| Registration/login | Partial | Registration and account access observed; login intermittently failed then later succeeded | Capture repeatable request/response; map exact FR IDs |
| Product catalog | Compliant for observed browse/search/filter/sort | Manual checks recorded in feature inventory | Map each P1 FR to interface and test |
| Product details | Compliant for observed details display | Screenshot `product-details.png` | Add contract coverage |
| Cart | Partial | Add, quantity update and removal observed; no API contract verified | Verify cart persistence and API |
| Checkout | Partial | Billing address displayed; payment completion intentionally not attempted | Use sandbox only; no real payment |
| Favorites | Compliant for add/list/remove observed | My Account exploration | Verify API/auth contract |
| Profile update | Conflict / possible defect | Update returned Unauthorized | Inspect auth and response; do not assume root cause |
| Password change | Conflict / possible defect | Returned Unauthorized during manual check | Inspect auth and response |
| 2FA | Partial | QR/manual key shown; empty TOTP rejected; successful activation not tested | Test only with private test account; rotate exposed setup secret |
| Invoices | Partial | Empty invoice table; no completed paid order | Verify invoice creation after approved sandbox checkout |
| Messages | Partial | Empty state shown; contact form exists | Verify message persistence/admin workflow |
| Contact form | Compliant for observed validations | Required/email/message/attachment checks | Add API contract test |
| Admin | Missing / unverified | Admin role not explored | Confirm scope and access before claiming coverage |

## Design elements without clear SRS coverage
- Payment provider integration details
- Product image/static asset delivery
- Admin role and admin workflows
- Session expiry/refresh behaviour
- Logging/monitoring
- Rate limiting and abuse prevention

## DESIGN-R1 review findings
Record only after reviewing the architecture. Add Finding, Severity, Decision (Accepted/Changed/Rejected), and reason to `docs/00-ai-review-log.md`.
