# A6 — Interfaces and Integration Points

**Source:** `docs/evidence/openapi.json` (OpenAPI 3.2.0, Toolshop API v5.0.0).

**Inventory method:** Each row below is generated from a documented HTTP operation. Request parameters and body schema names are taken from the OpenAPI document; response codes and response schema names are likewise spec-derived. `Inherited/unspecified` means the operation has no local `security` field and may inherit document-level security; it is not a claim that runtime access is public. SRS mapping is a candidate functional grouping, not proof that every API operation is a customer requirement.

**Coverage:** 81 HTTP operations across 57 paths.

| # | Method | Path | operationId | Request parameters/body | Response codes/schema | OpenAPI auth | Other documented codes | Candidate SRS mapping |
|---:|---|---|---|---|---|---|---|---|
| 1 | GET | /brands | getBrands | None documented | 200 (array), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 2 | POST | /brands | storeBrand | application/json: BrandRequest | 201 (BrandResponse), 404, 405, 409, 422 | Inherited/unspecified | 404, 405, 409, 422 | FR-CAT / FR-PROD |
| 3 | GET | /brands/{brandId} | getBrand | brandId (path, string) | 200 (BrandResponse), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 4 | PUT | /brands/{brandId} | updateBrand | brandId (path, string); application/json: BrandRequest | 200, 404, 405, 409, 422 | Inherited/unspecified | 404, 405, 409, 422 | FR-CAT / FR-PROD |
| 5 | DELETE | /brands/{brandId} | deleteBrand | brandId (path, string) | 204, 401, 403, 404, 409, 405, 422 | Required (apiAuth) | 401, 403, 404, 409, 405, 422 | FR-CAT / FR-PROD |
| 6 | PATCH | /brands/{brandId} | patchBrand | brandId (path, string); application/json: BrandRequest | 200, 404, 405, 409, 422 | Inherited/unspecified | 404, 405, 409, 422 | FR-CAT / FR-PROD |
| 7 | GET | /brands/search | searchBrand | q (query, string) | 200 (array), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 8 | POST | /carts | createCart | None documented | 201 (object), 404, 405, 422 | Inherited/unspecified | 404, 405, 422 | FR-CART / FR-CHK |
| 9 | POST | /carts/{id} | addItem | id (path, string); application/json: object | 200 (object), 404, 405, 422 | Inherited/unspecified | 404, 405, 422 | FR-CART / FR-CHK |
| 10 | GET | /carts/{cartId} | getCart | cartId (path, string) | 200 (CartResponse), 404, 405 | Inherited/unspecified | 404, 405 | FR-CART / FR-CHK |
| 11 | DELETE | /carts/{cartId} | deleteCart | cartId (path, string) | 204, 401, 404, 409, 405, 422 | Inherited/unspecified | 401, 404, 409, 405, 422 | FR-CART / FR-CHK |
| 12 | PUT | /carts/{cartId}/product/quantity | updateCartQuantity | cartId (path, string); application/json: object | 200, 404, 405, 422 | Inherited/unspecified | 404, 405, 422 | FR-CART / FR-CHK |
| 13 | DELETE | /carts/{cartId}/product/{productId} | deleteProductFromCart | cartId (path, string); productId (path, string) | 204, 401, 404, 409, 405, 422 | Inherited/unspecified | 401, 404, 409, 405, 422 | FR-CART / FR-CHK |
| 14 | GET | /categories/tree | getCategoriesTree | by_category_slug (query, string) | 200 (array), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 15 | GET | /categories | getCategories | None documented | 200 (array), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 16 | POST | /categories | storeCategory | application/json: CategoryRequest | 201 (CategoryResponse), 404, 405, 409, 422 | Inherited/unspecified | 404, 405, 409, 422 | FR-CAT / FR-PROD |
| 17 | GET | /categories/tree/{categoryId} | getCategory | categoryId (path, string) | 200 (CategoryTreeResponse), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 18 | GET | /categories/search | searchCategory | q (query, string) | 200 (array), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 19 | PUT | /categories/{categoryId} | updateCategory | categoryId (path, string); application/json: CategoryRequest | 200, 404, 405, 409, 422 | Inherited/unspecified | 404, 405, 409, 422 | FR-CAT / FR-PROD |
| 20 | DELETE | /categories/{categoryId} | deleteCategory | categoryId (path, string) | 204, 401, 404, 409, 405, 422 | Required (apiAuth) | 401, 404, 409, 405, 422 | FR-CAT / FR-PROD |
| 21 | PATCH | /categories/{categoryId} | patchCategory | categoryId (path, string); application/json: CategoryRequest | 200, 404, 405, 409, 422 | Inherited/unspecified | 404, 405, 409, 422 | FR-CAT / FR-PROD |
| 22 | GET | /messages | getMessages | page (query, integer) | 200 (object), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 23 | POST | /messages | sendMessage | application/json: ContactRequest | 200 (object), 404, 405 | Inherited/unspecified | 404, 405 | FR-ACC / FR-CON |
| 24 | POST | /messages/{messageId}/attach-file | attachFile | messageId (path, string); multipart/form-data: object | 200 (object), 404, 405 | Inherited/unspecified | 404, 405 | FR-ACC / FR-CON |
| 25 | GET | /messages/{messageId} | getMessage | messageId (path, string) | 200 (inline schema), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 26 | POST | /messages/{messageId}/reply | replyToMessage | messageId (path, string); application/json: ContactRequest | 200 (ContactReplyResponse), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 27 | PUT | /messages/{messageId}/status | updateMessageStatus | messageId (path, string); application/json: object | 200, 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 28 | GET | /favorites | getFavorites | None documented | 200 (array), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 29 | POST | /favorites | storeFavorite | application/json: FavoriteRequest | 200 (FavoriteResponse), 401, 404, 405, 409, 422 | Required (apiAuth) | 401, 404, 405, 409, 422 | FR-ACC / FR-CON |
| 30 | GET | /favorites/{favoriteId} | getFavorite | favoriteId (path, string) | 200 (FavoriteResponse), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 31 | DELETE | /favorites/{favoriteId} | deleteFavorite | favoriteId (path, string) | 204, 401, 404, 409, 405, 422 | Required (apiAuth) | 401, 404, 409, 405, 422 | FR-ACC / FR-CON |
| 32 | GET | /images | getImages | None documented | 200 (array), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 33 | GET | /invoices | getInvoices | page (query, integer) | 200 (object), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 34 | POST | /invoices | storeInvoice | application/json: InvoiceRequest | 200 (InvoiceResponse), 401, 404, 405, 422 | Required (apiAuth) | 401, 404, 405, 422 | FR-ACC / FR-CON |
| 35 | POST | /invoices/guest | storeGuestInvoice | application/json: inline schema | 200 (InvoiceResponse), 422 | Inherited/unspecified | 422 | FR-ACC / FR-CON |
| 36 | GET | /invoices/{invoiceId} | getInvoice | invoiceId (path, string) | 200 (InvoiceResponse), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 37 | PUT | /invoices/{invoiceId} | updateInvoice | invoiceId (path, string); application/json: InvoiceRequest | 200, 401, 404, 405, 422 | Required (apiAuth) | 401, 404, 405, 422 | FR-ACC / FR-CON |
| 38 | PATCH | /invoices/{invoiceId} | patchInvoice | invoiceId (path, string); application/json: InvoiceRequest | 200, 401, 404, 405, 422 | Required (apiAuth) | 401, 404, 405, 422 | FR-ACC / FR-CON |
| 39 | GET | /invoices/{invoice_number}/download-pdf | downloadPDF | invoice_number (path, string) | 200 (InvoiceResponse), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 40 | GET | /invoices/{invoice_number}/download-pdf-status | downloadPDFStatus | invoice_number (path, string) | 200 (InvoiceResponse), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 41 | PUT | /invoices/{invoiceId}/status | updateInvoiceStatus | invoiceId (path, string); application/json: object | 200, 401, 404, 405, 422 | Required (apiAuth) | 401, 404, 405, 422 | FR-ACC / FR-CON |
| 42 | GET | /invoices/search | searchInvoice | q (query, string); page (query, integer) | 200 (object), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-ACC / FR-CON |
| 43 | POST | /payment/check | checkPayment | application/json: PaymentRequest | 200 (object) | Inherited/unspecified | No other response listed | FR-CHK (payment scope remains unverified) |
| 44 | GET | /postcode-lookup | postcodeLookup | country (query, string); postcode (query, string); house_number (query, string) | 200 (object), 422, 502 | Inherited/unspecified | 422, 502 | FR-AUTH registration address fields |
| 45 | GET | /products | getProducts | by_brand (query, string); by_category (query, string); is_rental (query, string); between (query, string); sort (query, string); page (query, integer) | 200 (object), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 46 | POST | /products | storeProduct | application/json: ProductRequest | 200 (ProductResponse), 404, 405, 422 | Inherited/unspecified | 404, 405, 422 | FR-CAT / FR-PROD |
| 47 | GET | /products/{productId} | getProduct | productId (path, string) | 200 (ProductResponse), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 48 | PUT | /products/{productId} | updateProduct | productId (path, string); application/json: ProductRequest | 200, 404, 405, 422 | Inherited/unspecified | 404, 405, 422 | FR-CAT / FR-PROD |
| 49 | DELETE | /products/{productId} | deleteProduct | productId (path, string) | 204, 401, 404, 409, 405, 422 | Required (apiAuth) | 401, 404, 409, 405, 422 | FR-CAT / FR-PROD |
| 50 | PATCH | /products/{productId} | patchProduct | productId (path, string); application/json: ProductRequest | 200, 404, 405, 422 | Inherited/unspecified | 404, 405, 422 | FR-CAT / FR-PROD |
| 51 | GET | /products/{productId}/related | getRelatedProducts | productId (path, string) | 200 (array), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 52 | GET | /products/search | searchProduct | q (query, string); page (query, integer) | 200 (object), 404, 405 | Inherited/unspecified | 404, 405 | FR-CAT / FR-PROD |
| 53 | GET | /products/{productId}/specs | getProductSpecs | productId (path, string) | 200 (array) | Inherited/unspecified | No other response listed | FR-CAT / FR-PROD |
| 54 | POST | /products/{productId}/specs | storeProductSpec | productId (path, string); application/json: object | 201 (ProductSpecResponse), 401, 422 | Required (apiAuth) | 401, 422 | FR-CAT / FR-PROD |
| 55 | GET | /products/{productId}/specs/{specId} | getProductSpec | productId (path, string); specId (path, string) | 200 (ProductSpecResponse) | Inherited/unspecified | No other response listed | FR-CAT / FR-PROD |
| 56 | PUT | /products/{productId}/specs/{specId} | updateProductSpec | productId (path, string); specId (path, string); application/json: object | 200, 401 | Required (apiAuth) | 401 | FR-CAT / FR-PROD |
| 57 | DELETE | /products/{productId}/specs/{specId} | deleteProductSpec | productId (path, string); specId (path, string) | 204, 401 | Required (apiAuth) | 401 | FR-CAT / FR-PROD |
| 58 | GET | /product-specs/names | getSpecNames | None documented | 200 | Inherited/unspecified | No other response listed | Review SRS mapping |
| 59 | GET | /reports/total-sales-per-country | getTotalSalesPerCountry | None documented | 200 (array), 401, 404 | Required (apiAuth) | 401, 404 | No direct customer-facing SRS requirement identified; admin/reporting scope verify |
| 60 | GET | /reports/top10-purchased-products | getTopPurchasedProducts | None documented | 200 (array), 401, 404 | Required (apiAuth) | 401, 404 | No direct customer-facing SRS requirement identified; admin/reporting scope verify |
| 61 | GET | /reports/top10-best-selling-categories | getBestSellingCategories | None documented | 200 (array), 401, 404 | Required (apiAuth) | 401, 404 | No direct customer-facing SRS requirement identified; admin/reporting scope verify |
| 62 | GET | /reports/total-sales-of-years | getTotalSalesOfYears | years (query, integer) | 200 (array), 401, 404 | Required (apiAuth) | 401, 404 | No direct customer-facing SRS requirement identified; admin/reporting scope verify |
| 63 | GET | /reports/average-sales-per-month | getAverageSalesPerMonth | year (query, integer) | 200 (array), 401, 404 | Required (apiAuth) | 401, 404 | No direct customer-facing SRS requirement identified; admin/reporting scope verify |
| 64 | GET | /reports/average-sales-per-week | getAverageSalesPerWeek | year (query, integer) | 200 (array), 401, 404 | Required (apiAuth) | 401, 404 | No direct customer-facing SRS requirement identified; admin/reporting scope verify |
| 65 | GET | /reports/customers-by-country | getCustomersByCountry | None documented | 200 (array), 401, 404 | Required (apiAuth) | 401, 404 | No direct customer-facing SRS requirement identified; admin/reporting scope verify |
| 66 | GET | /sales-stream | salesStream | limit (query, integer); interval (query, integer); seed (query, integer) | 200 (string) | Inherited/unspecified | No other response listed | No direct customer-facing SRS requirement identified; admin/reporting scope verify |
| 67 | POST | /totp/setup | setupTotp | None documented | 200 (object), 400 (object) | Required (apiAuth) | 400 | FR-AUTH / FR-ACC (as applicable) |
| 68 | POST | /totp/verify | verifyTotp | application/json: object | 200 (object), 400 (object) | Required (apiAuth) | 400 | FR-AUTH / FR-ACC (as applicable) |
| 69 | GET | /users | getUsers | page (query, integer) | 200 (object), 400, 401 | Required (apiAuth) | 400, 401 | FR-AUTH / FR-ACC (as applicable) |
| 70 | POST | /users/register | storeUser | application/json: UserRequest | 201 (UserResponse), 400, 401, 409, 422, 403 | Inherited/unspecified | 400, 401, 409, 422, 403 | FR-AUTH / FR-ACC (as applicable) |
| 71 | POST | /users/login | login-customer | application/json: object | 200 (object), 400, 401, 403, 423 | Inherited/unspecified | 400, 401, 403, 423 | FR-AUTH / FR-ACC (as applicable) |
| 72 | POST | /users/forgot-password | forgotPassword | application/json: object | 200, 401, 400, 403 | Inherited/unspecified | 401, 400, 403 | FR-AUTH / FR-ACC (as applicable) |
| 73 | POST | /users/change-password | changePassword | application/json: object | 200, 401 | Required (apiAuth) | 401 | FR-AUTH / FR-ACC (as applicable) |
| 74 | GET | /users/me | get-current-customer-info | None documented | 200 (UserResponse), 401 | Required (apiAuth) | 401 | FR-AUTH / FR-ACC (as applicable) |
| 75 | GET | /users/logout | logOut | None documented | 200 (object), 400, 401 | Required (apiAuth) | 400, 401 | FR-AUTH / FR-ACC (as applicable) |
| 76 | GET | /users/refresh | refreshToken | None documented | 200 (object), 400, 401 | Required (apiAuth) | 400, 401 | FR-AUTH / FR-ACC (as applicable) |
| 77 | GET | /users/{userId} | getUser | userId (path, string) | 200 (UserResponse), 401, 404, 405 | Required (apiAuth) | 401, 404, 405 | FR-AUTH / FR-ACC (as applicable) |
| 78 | PUT | /users/{userId} | updateUser | userId (path, string); application/json: UserRequest | 200, 401, 405, 409, 422, 403 | Required (apiAuth) | 401, 405, 409, 422, 403 | FR-AUTH / FR-ACC (as applicable) |
| 79 | DELETE | /users/{userId} | deleteUser | userId (path, string) | 204, 401, 404, 409, 405, 403 | Required (apiAuth) | 401, 404, 409, 405, 403 | FR-AUTH / FR-ACC (as applicable) |
| 80 | PATCH | /users/{userId} | patchUser | userId (path, string); application/json: UserRequest | 200, 401, 405, 409, 422, 403 | Required (apiAuth) | 401, 405, 409, 422, 403 | FR-AUTH / FR-ACC (as applicable) |
| 81 | GET | /users/search | searchUser | q (query, string); page (query, integer) | 200 (array), 401, 404 | Required (apiAuth) | 401, 404 | FR-AUTH / FR-ACC (as applicable) |

## Contract test guidance

- Validate request and response structures against the referenced schema names in the OpenAPI document; do not infer requiredness from a schema name alone.
- Exercise documented success and error status codes, including 401/403/404/409/422 where listed, using isolated test data.
- Do not run destructive CRUD operations against shared production data. Use a controlled local/test environment or safe read-only contract checks.
- Treat OpenAPI `security` as a declared contract. Runtime authentication and authorization must be verified separately with captured requests.
- The API exposes product/category/brand management, invoices, reports and message administration operations. Their presence does not establish that corresponding admin UI workflows are in project scope.

## Observed application/API boundary notes

- User-reported profile update and password-change attempts returned `Unauthorized`; this is a live observation, not a proven API root cause.
- The UI exposes cart, checkout-entry and contact workflows. Successful payment completion was not tested.
- Guest checkout displayed a registration prompt in manual exploration. The API includes `POST /invoices/guest`, but its presence alone does not prove the UI flow or payment behaviour.
- The API includes postcode lookup; manual UI observations for Bangladesh postal codes 1216 and 1205 produced unexpected address values. Runtime request/response evidence is still needed.

## Evidence gaps

- The OpenAPI document is a contract artifact, not a live capture. Attach DevTools HAR/request-response evidence for key user journeys in A7.
- Confirm whether document-level security applies to operations marked `Inherited/unspecified` before asserting public access.
- Confirm exact UI-to-API call mappings with browser Network evidence.
