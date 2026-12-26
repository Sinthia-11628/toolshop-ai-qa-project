# A4 — Toolshop System Architecture (Draft)

Status: Draft; validate against `docs/evidence/openapi.json` and the running application.

## 1. System context

```mermaid
flowchart LR
  Guest[Guest] --> UI[Toolshop Web UI]
  Customer[Registered Customer] --> UI
  Admin[Admin - access not verified] --> UI
  UI --> API[Toolshop REST API]
  API --> DB[(Application Database)]
  UI --> Assets[Product Images / Static Assets]
  API --> Payment[Payment Provider - integration details VERIFY]
```

## 2. Components
| Component | Responsibility | Evidence / status |
|---|---|---|
| Web UI | Registration, login, catalog, cart, checkout, account, contact | Observed |
| REST API | Supplies application resources and authentication | OpenAPI file supplied; endpoint inventory must be extracted |
| Database | Persists users, products, carts/orders and related data | Internal implementation not inspected |
| Payment integration | Payment processing | Checkout reached payment stage; completion not tested |
| Admin interface | Administrative operations | Not explored; VERIFY |

## 3. API endpoint inventory
Do not invent endpoint paths. Populate this table directly from `docs/evidence/openapi.json`.
| Method | Path | Operation ID | Auth | Request schema | Response codes | SRS IDs |
|---|---|---|---|---|---|---|
| [extract] | [extract] | [extract] | [verify] | [schema] | [codes] | [map from SRS] |

## 4. Authentication flow
1. Guest submits registration/login form.
2. UI sends request to the documented authentication endpoint.
3. API response determines authenticated state/session.
4. Protected account operations require an authenticated session.
5. Observed login was intermittent during manual exploration; cause is unknown.
6. Profile update/password change returned `Unauthorized` during manual checks; root cause is unknown.

## 5. Test seams
- UI: accessible labels, roles, visible validation messages, navigation.
- API: OpenAPI-defined endpoints and schemas.
- Authentication: test-only account/session; never hardcode credentials.
- Data: create uniquely identifiable test records and clean them up only through verified APIs.
- CI: GitHub Actions with credentials stored as repository secrets.

## 6. Testability risks (initial)
| ID | Risk | Impact | Action |
|---|---|---|---|
| AR-01 | Login behaviour appeared intermittent during manual testing | High | Repeat with stable network; capture request/response |
| AR-02 | Profile update/password change returned Unauthorized | High | Inspect auth header/cookie and API response |
| AR-03 | Payment completion not tested | High | Use approved sandbox only |
| AR-04 | Admin role and screens not explored | Medium | Confirm whether test role exists |
| AR-05 | Address auto-population returned mismatched Bangladesh location data | High | Reproduce and capture API response |
| AR-06 | Duplicate registration appeared accepted in repeated UI attempts | High | Verify documented API contract and clean test data |
