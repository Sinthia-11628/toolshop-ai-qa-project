# A6 — Interfaces and Integration Points (Draft)

Status: Candidate interfaces. Confirm each exact method/path/schema from `docs/evidence/openapi.json` before treating any row as a contract.

| ID | Interface | Request | Response | Auth | Error cases | Contract test idea | SRS mapping |
|---|---|---|---|---|---|---|---|
| IF-01 | Register | Registration payload from schema | Created user/session | Public | Required/invalid/duplicate | Validate schema and documented status | FR-AUTH |
| IF-02 | Login | Email/password | Session/token | Public | Invalid credentials | Valid/invalid credentials | FR-AUTH |
| IF-03 | Logout | Session/token | Logout result | Auth | Expired session | Session invalidated | FR-AUTH |
| IF-04 | Password recovery request | Email | Generic recovery response | Public | Invalid email format | Response does not expose account existence | FR-AUTH |
| IF-05 | Product list | Query/filter/sort params | Product collection | Public | Invalid params | Schema and paging | FR-CAT |
| IF-06 | Product detail | Product identifier | Product object | Public | Unknown identifier | 404/contract-defined result | FR-PROD |
| IF-07 | Categories | Optional query | Category collection | Public | Invalid query | Collection schema | FR-CAT |
| IF-08 | Cart read | Cart/session context | Cart items/totals | Auth/session VERIFY | Empty/invalid cart | Totals schema | FR-CART |
| IF-09 | Cart update | Product/quantity | Updated cart | Auth/session VERIFY | Invalid quantity | Boundary quantity | FR-CART |
| IF-10 | Cart item removal | Cart item identifier | Updated cart | Auth/session VERIFY | Unknown item | Item removed | FR-CART |
| IF-11 | Checkout/order create | Billing/shipping/order payload | Order result | Auth | Invalid address/payment | Validation and response schema | FR-CHK |
| IF-12 | Profile read | None/path params | Profile fields | Auth | Unauthorized | Auth required | FR-ACC |
| IF-13 | Profile update | Editable profile payload | Updated profile | Auth | Unauthorized/invalid fields | Contract and auth | FR-ACC |
| IF-14 | Favorites | Product/user identifiers | Favorite state/list | Auth | Unauthorized/duplicate | Add/list/remove | FR-ACC |
| IF-15 | Contact message | Name/email/subject/message | Submission result | Public | Required/invalid attachment | Validation and response | FR-CON |

**Important:** These are interface concepts, not verified endpoint names. Replace each with exact OpenAPI `operationId`, method, path, request schema and response codes. If the spec does not contain an operation, remove the row.
