# A4 — Toolshop System Architecture

**Status:** Reviewed against the supplied OpenAPI document (`docs/evidence/openapi.json`). This is a logical/test architecture, not a claim about undocumented internal deployment details.

## 1. System context

```mermaid
flowchart LR
  Guest[Guest browser] --> UI[Toolshop web UI]
  Customer[Registered customer browser] --> UI
  UI --> API[Toolshop REST API]
  API --> Data[Application data services]
  UI --> Static[Product images and static assets]
  API --> Postcode[Postcode lookup integration]
  API --> Payment[Payment check operation]
```

The diagram represents the externally visible logical interactions. The supplied OpenAPI specification documents the REST API and two server URLs; it does not disclose the physical database, hosting topology, internal services, or payment-provider implementation. Those implementation details are therefore not asserted.

## 2. Components and responsibilities

| Component | Responsibility / observed scope | Evidence and confidence |
|---|---|---|
| Web UI | Registration, login, password recovery, catalog, product details, cart, checkout entry, My Account, contact form | Manually explored; automated UI journeys recorded in the test suite |
| REST API | User, product, category, brand, cart, contact/message, favourites, invoice, payment-check, postcode, TOTP and reporting operations | 81 operations across 57 paths in supplied OpenAPI 3.2.0 document, API version 5.0.0 |
| Product/static assets | Product images and other static content referenced by the UI/API | Visible in UI and API image resource; physical asset hosting is not documented |
| Application data services | Persist and return users, catalog, cart, favourites, messages and invoice resources | Inferred from resource API operations; storage technology and topology are not documented |
| Postcode lookup integration | Returns address details for a supplied postal code | `GET /postcode-lookup`; manual Bangladesh postal-code observations recorded separately |
| Payment check | Payment-related validation/check operation | `POST /payment/check`; full payment/order workflow was not completed in manual testing |

## 3. API contract and endpoint inventory

The inventory below is generated from the exact `paths`, HTTP methods, `operationId`, request-body schema, security declaration and response codes in `docs/evidence/openapi.json`. `Auth: Yes` means the operation declares an OpenAPI security requirement; it is not independent proof that runtime authorization behaves correctly. `Auth: No` means no operation-level security requirement is declared.

| Method | Path | Operation ID | Auth | Request body schema | Responses | SRS mapping |
|---|---|---|---|---|---|---|
| GET | `/brands` | `getBrands` | No | — | 200, 404, 405 | FR-CAT |
| POST | `/brands` | `storeBrand` | No | #/components/schemas/BrandRequest | 201, 404, 405, 409, 422 | FR-CAT |
| GET | `/brands/{brandId}` | `getBrand` | No | — | 200, 404, 405 | FR-CAT |
| PUT | `/brands/{brandId}` | `updateBrand` | No | #/components/schemas/BrandRequest | 200, 404, 405, 409, 422 | FR-CAT |
| DELETE | `/brands/{brandId}` | `deleteBrand` | Yes | — | 204, 401, 403, 404, 409, 405, 422 | FR-CAT |
| PATCH | `/brands/{brandId}` | `patchBrand` | No | #/components/schemas/BrandRequest | 200, 404, 405, 409, 422 | FR-CAT |
| GET | `/brands/search` | `searchBrand` | No | — | 200, 404, 405 | FR-CAT |
| POST | `/carts` | `createCart` | No | — | 201, 404, 405, 422 | FR-CART; FR-CHK |
| POST | `/carts/{id}` | `addItem` | No | inline schema | 200, 404, 405, 422 | FR-CART; FR-CHK |
| GET | `/carts/{cartId}` | `getCart` | No | — | 200, 404, 405 | FR-CART; FR-CHK |
| DELETE | `/carts/{cartId}` | `deleteCart` | No | — | 204, 401, 404, 409, 405, 422 | FR-CART; FR-CHK |
| PUT | `/carts/{cartId}/product/quantity` | `updateCartQuantity` | No | inline schema | 200, 404, 405, 422 | FR-CART; FR-CHK |
| DELETE | `/carts/{cartId}/product/{productId}` | `deleteProductFromCart` | No | — | 204, 401, 404, 409, 405, 422 | FR-CART; FR-CHK |
| GET | `/categories/tree` | `getCategoriesTree` | No | — | 200, 404, 405 | FR-CAT |
| GET | `/categories` | `getCategories` | No | — | 200, 404, 405 | FR-CAT |
| POST | `/categories` | `storeCategory` | No | #/components/schemas/CategoryRequest | 201, 404, 405, 409, 422 | FR-CAT |
| GET | `/categories/tree/{categoryId}` | `getCategory` | No | — | 200, 404, 405 | FR-CAT |
| GET | `/categories/search` | `searchCategory` | No | — | 200, 404, 405 | FR-CAT |
| PUT | `/categories/{categoryId}` | `updateCategory` | No | #/components/schemas/CategoryRequest | 200, 404, 405, 409, 422 | FR-CAT |
| DELETE | `/categories/{categoryId}` | `deleteCategory` | Yes | — | 204, 401, 404, 409, 405, 422 | FR-CAT |
| PATCH | `/categories/{categoryId}` | `patchCategory` | No | #/components/schemas/CategoryRequest | 200, 404, 405, 409, 422 | FR-CAT |
| GET | `/messages` | `getMessages` | Yes | — | 200, 401, 404, 405 | FR-CON; FR-ACC |
| POST | `/messages` | `sendMessage` | No | #/components/schemas/ContactRequest | 200, 404, 405 | FR-CON; FR-ACC |
| POST | `/messages/{messageId}/attach-file` | `attachFile` | No | AttachFileRequest | 200, 404, 405 | FR-CON; FR-ACC |
| GET | `/messages/{messageId}` | `getMessage` | Yes | — | 200, 401, 404, 405 | FR-CON; FR-ACC |
| POST | `/messages/{messageId}/reply` | `replyToMessage` | Yes | #/components/schemas/ContactRequest | 200, 401, 404, 405 | FR-CON; FR-ACC |
| PUT | `/messages/{messageId}/status` | `updateMessageStatus` | Yes | ContactStatusRequest | 200, 401, 404, 405 | FR-CON; FR-ACC |
| GET | `/favorites` | `getFavorites` | Yes | — | 200, 401, 404, 405 | FR-ACC |
| POST | `/favorites` | `storeFavorite` | Yes | #/components/schemas/FavoriteRequest | 200, 401, 404, 405, 409, 422 | FR-ACC |
| GET | `/favorites/{favoriteId}` | `getFavorite` | Yes | — | 200, 401, 404, 405 | FR-ACC |
| DELETE | `/favorites/{favoriteId}` | `deleteFavorite` | Yes | — | 204, 401, 404, 409, 405, 422 | FR-ACC |
| GET | `/images` | `getImages` | No | — | 200, 404, 405 | FR-CAT; FR-PROD |
| GET | `/invoices` | `getInvoices` | Yes | — | 200, 401, 404, 405 | FR-ACC; FR-CHK |
| POST | `/invoices` | `storeInvoice` | Yes | #/components/schemas/InvoiceRequest | 200, 401, 404, 405, 422 | FR-ACC; FR-CHK |
| POST | `/invoices/guest` | `storeGuestInvoice` | No | inline schema | 200, 422 | FR-ACC; FR-CHK |
| GET | `/invoices/{invoiceId}` | `getInvoice` | Yes | — | 200, 401, 404, 405 | FR-ACC; FR-CHK |
| PUT | `/invoices/{invoiceId}` | `updateInvoice` | Yes | #/components/schemas/InvoiceRequest | 200, 401, 404, 405, 422 | FR-ACC; FR-CHK |
| PATCH | `/invoices/{invoiceId}` | `patchInvoice` | Yes | #/components/schemas/InvoiceRequest | 200, 401, 404, 405, 422 | FR-ACC; FR-CHK |
| GET | `/invoices/{invoice_number}/download-pdf` | `downloadPDF` | Yes | — | 200, 401, 404, 405 | FR-ACC; FR-CHK |
| GET | `/invoices/{invoice_number}/download-pdf-status` | `downloadPDFStatus` | Yes | — | 200, 401, 404, 405 | FR-ACC; FR-CHK |
| PUT | `/invoices/{invoiceId}/status` | `updateInvoiceStatus` | Yes | InvoiceStatusRequest | 200, 401, 404, 405, 422 | FR-ACC; FR-CHK |
| GET | `/invoices/search` | `searchInvoice` | Yes | — | 200, 401, 404, 405 | FR-ACC; FR-CHK |
| POST | `/payment/check` | `checkPayment` | No | #/components/schemas/PaymentRequest | 200 | FR-CHK |
| GET | `/postcode-lookup` | `postcodeLookup` | No | — | 200, 422, 502 | FR-AUTH; FR-ACC |
| GET | `/products` | `getProducts` | No | — | 200, 404, 405 | FR-CAT; FR-PROD |
| POST | `/products` | `storeProduct` | No | #/components/schemas/ProductRequest | 200, 404, 405, 422 | FR-CAT; FR-PROD |
| GET | `/products/{productId}` | `getProduct` | No | — | 200, 404, 405 | FR-CAT; FR-PROD |
| PUT | `/products/{productId}` | `updateProduct` | No | #/components/schemas/ProductRequest | 200, 404, 405, 422 | FR-CAT; FR-PROD |
| DELETE | `/products/{productId}` | `deleteProduct` | Yes | — | 204, 401, 404, 409, 405, 422 | FR-CAT; FR-PROD |
| PATCH | `/products/{productId}` | `patchProduct` | No | #/components/schemas/ProductRequest | 200, 404, 405, 422 | FR-CAT; FR-PROD |
| GET | `/products/{productId}/related` | `getRelatedProducts` | No | — | 200, 404, 405 | FR-CAT; FR-PROD |
| GET | `/products/search` | `searchProduct` | No | — | 200, 404, 405 | FR-CAT; FR-PROD |
| GET | `/products/{productId}/specs` | `getProductSpecs` | No | — | 200 | FR-CAT; FR-PROD |
| POST | `/products/{productId}/specs` | `storeProductSpec` | Yes | inline schema | 201, 401, 422 | FR-CAT; FR-PROD |
| GET | `/products/{productId}/specs/{specId}` | `getProductSpec` | No | — | 200 | FR-CAT; FR-PROD |
| PUT | `/products/{productId}/specs/{specId}` | `updateProductSpec` | Yes | inline schema | 200, 401 | FR-CAT; FR-PROD |
| DELETE | `/products/{productId}/specs/{specId}` | `deleteProductSpec` | Yes | — | 204, 401 | FR-CAT; FR-PROD |
| GET | `/product-specs/names` | `getSpecNames` | No | — | 200 | FR-CAT; FR-PROD |
| GET | `/reports/total-sales-per-country` | `getTotalSalesPerCountry` | Yes | — | 200, 401, 404 | No direct customer UI requirement mapped |
| GET | `/reports/top10-purchased-products` | `getTopPurchasedProducts` | Yes | — | 200, 401, 404 | No direct customer UI requirement mapped |
| GET | `/reports/top10-best-selling-categories` | `getBestSellingCategories` | Yes | — | 200, 401, 404 | No direct customer UI requirement mapped |
| GET | `/reports/total-sales-of-years` | `getTotalSalesOfYears` | Yes | — | 200, 401, 404 | No direct customer UI requirement mapped |
| GET | `/reports/average-sales-per-month` | `getAverageSalesPerMonth` | Yes | — | 200, 401, 404 | No direct customer UI requirement mapped |
| GET | `/reports/average-sales-per-week` | `getAverageSalesPerWeek` | Yes | — | 200, 401, 404 | No direct customer UI requirement mapped |
| GET | `/reports/customers-by-country` | `getCustomersByCountry` | Yes | — | 200, 401, 404 | No direct customer UI requirement mapped |
| GET | `/sales-stream` | `salesStream` | No | — | 200 | No direct customer UI requirement mapped |
| POST | `/totp/setup` | `setupTotp` | Yes | — | 200, 400 | FR-AUTH; FR-ACC |
| POST | `/totp/verify` | `verifyTotp` | Yes | TOTPVerifyRequest | 200, 400 | FR-AUTH; FR-ACC |
| GET | `/users` | `getUsers` | Yes | — | 200, 400, 401 | FR-AUTH; FR-ACC |
| POST | `/users/register` | `storeUser` | No | #/components/schemas/UserRequest | 201, 400, 401, 409, 422, 403 | FR-AUTH; FR-ACC |
| POST | `/users/login` | `login-customer` | No | AccountRequest | 200, 400, 401, 403, 423 | FR-AUTH; FR-ACC |
| POST | `/users/forgot-password` | `forgotPassword` | No | ForgotPasswordRequest | 200, 401, 400, 403 | FR-AUTH; FR-ACC |
| POST | `/users/change-password` | `changePassword` | Yes | ChangePasswordRequest | 200, 401 | FR-AUTH; FR-ACC |
| GET | `/users/me` | `get-current-customer-info` | Yes | — | 200, 401 | FR-AUTH; FR-ACC |
| GET | `/users/logout` | `logOut` | Yes | — | 200, 400, 401 | FR-AUTH; FR-ACC |
| GET | `/users/refresh` | `refreshToken` | Yes | — | 200, 400, 401 | FR-AUTH; FR-ACC |
| GET | `/users/{userId}` | `getUser` | Yes | — | 200, 401, 404, 405 | FR-AUTH; FR-ACC |
| PUT | `/users/{userId}` | `updateUser` | Yes | #/components/schemas/UserRequest | 200, 401, 405, 409, 422, 403 | FR-AUTH; FR-ACC |
| DELETE | `/users/{userId}` | `deleteUser` | Yes | — | 204, 401, 404, 409, 405, 403 | FR-AUTH; FR-ACC |
| PATCH | `/users/{userId}` | `patchUser` | Yes | #/components/schemas/UserRequest | 200, 401, 405, 409, 422, 403 | FR-AUTH; FR-ACC |
| GET | `/users/search` | `searchUser` | Yes | — | 200, 401, 404 | FR-AUTH; FR-ACC |

### API servers

| Environment | Base URL |
|---|---|
| Deployed environment | `https://api.practicesoftwaretesting.com` |
| Local environment | `http://localhost:8091` |

### Contract interpretation notes

- The API specification is OpenAPI **3.2.0**, API version **5.0.0**.
- The inventory contains **81 HTTP operations across 57 paths**.
- Registration is `POST /users/register` (`storeUser`); documented responses include `201`, `409` and `422`. A duplicate-registration response of `409` is part of the contract.
- Login is `POST /users/login` (`login-customer`); documented responses include `200`, `401`, `403` and `423`.
- Logout is `GET /users/logout` (`logOut`); current-customer information is `GET /users/me` (`get-current-customer-info`).
- Profile update is represented by `PUT /users/{userId}` (`updateUser`) and partial update by `PATCH /users/{userId}` (`patchUser`). Password change is `POST /users/change-password` (`changePassword`).
- TOTP setup and verification are `POST /totp/setup` and `POST /totp/verify`.
- Favourites are represented by `GET/POST /favorites` and `DELETE /favorites/{favoriteId}`.
- Invoice operations are documented under `/invoices`; the presence of these API operations does not prove that invoice generation was exercised through the UI.
- The specification contains product, category and brand create/update/delete operations. Their presence does not establish that those operations are available to ordinary customer users in the UI.
- Cart operations are documented without an OpenAPI security requirement; the cart identifier/session behaviour must be treated as the documented contract, not assumed to be account-authenticated.

## 4. Authentication and account flow

1. A guest opens the registration or login UI.
2. Registration is submitted to `POST /users/register`; the contract documents `201` for creation and `409` for conflict (including duplicate data).
3. Login is submitted to `POST /users/login`; the contract documents success and authentication/authorization failure responses.
4. Authenticated customer information is available through `GET /users/me`; logout is represented by `GET /users/logout`.
5. Password recovery is represented by `POST /users/forgot-password`; password change is represented by `POST /users/change-password`.
6. The Profile update operations are `PUT/PATCH /users/{userId}`. The tester observed `Unauthorized` during profile-update and password-change attempts; the root cause is not established by the available evidence.
7. TOTP setup and verification are represented by `POST /totp/setup` and `POST /totp/verify`. The UI setup controls and empty-code rejection were observed; successful activation is not claimed.

## 5. Test seams

- **UI seam:** accessible labels, roles, data-test attributes, visible validation messages, URL changes and browser state.
- **API seam:** exact OpenAPI paths, operation IDs, request schemas and response codes listed above.
- **Authentication seam:** use generated test accounts and environment-provided credentials; do not commit `.env`, tokens, passwords or TOTP secrets.
- **Test data seam:** create unique registration identities per run; avoid reusing account state where the test is intended to verify new registration.
- **Address seam:** postcode lookup is a separate API operation; record request/response evidence when investigating incorrect address auto-population.
- **CI seam:** GitHub Actions executes Playwright projects; credentials, if required, must be stored as repository secrets rather than workflow literals.

## 6. Architecture and testability risks

| ID | Risk / observation | Impact | Test or mitigation action |
|---|---|---|---|
| AR-01 | Manual login/re-login behaviour was inconsistent in earlier exploration | High | Reproduce with a newly registered account; capture login/logout requests and response codes; keep the observation separate from duplicate-registration contract behaviour |
| AR-02 | Profile update and password-change attempts returned `Unauthorized` | High | Capture exact request, auth state and response; do not mark the operations as working until a successful update is demonstrated |
| AR-03 | Payment/order completion was not completed during manual testing | High | Limit claims to checkout entry/billing/payment-stage observations; use only an approved sandbox if payment testing is required |
| AR-04 | Administrative API operations exist in the contract, but customer/admin UI roles were not fully explored | Medium | Do not infer role permissions from endpoint presence; verify authorization requirements and UI availability separately |
| AR-05 | Bangladesh postcode lookup produced unexpected address values in the manual checks | High | Reproduce with controlled postal codes and capture the postcode lookup request/response; retain the observed output as evidence |
| AR-06 | Duplicate registration UI observations appeared inconsistent with expected duplicate handling | High | Compare UI request/response with `POST /users/register` contract; documented conflict response is `409` |
| AR-07 | OpenAPI security declarations and runtime authorization may differ | High | Validate protected operations using authenticated and unauthenticated requests; record actual status codes |

## 7. Limitations

- The supplied OpenAPI specification describes the external API contract, not internal source code or deployment architecture.
- Database engine, schema implementation, hosting topology, internal service boundaries and payment-provider details are not documented in the supplied material.
- Endpoint presence does not mean the corresponding operation was manually or automatically tested.
- Runtime security behaviour must be established by execution; the `Auth` column above reflects only the OpenAPI security declaration.
