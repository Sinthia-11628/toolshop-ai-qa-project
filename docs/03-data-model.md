# A5 — Data Flow Diagrams and Data Model

Status: Revised against `docs/evidence/openapi.json` (OpenAPI 3.2.0, API 5.0.0). This is an API-informed logical model, not a claim about the deployed physical database schema. Entity names and attributes below are limited to fields exposed by the supplied specification. Relationships inferred from identifier fields are labelled as logical relationships.

## Evidence basis and modelling rules

- Source of truth for this revision: the checked-in OpenAPI document at `docs/evidence/openapi.json`.
- `components.schemas` exposes request/response structures for users, products, categories, brands, carts, favorites, invoices, invoice lines, and contact messages/replies.
- The specification does not expose a standalone `Address`, `Order`, or `OrderItem` schema. Address is represented as a nested object in user request/response schemas; invoice lines are explicitly represented by `InvoiceLineResponse`.
- The cart response schemas expose only an `id` field in this specification. Do not infer cart-item columns or persistence details from the UI.
- The invoice request accepts `cart_id`, billing address fields, a payment method, and method-specific payment details. This does not prove the internal payment-provider architecture.
- IDs and references in the ER diagram indicate logical associations based on API fields; they do not prove database foreign-key constraints, cardinality enforcement, or physical table names.

## Level 0 DFD — System context

```mermaid
flowchart LR
  Guest[Guest] -->|register, login, browse, contact| TS((Toolshop System))
  Customer[Authenticated Customer] -->|profile, favorites, cart, invoice, contact| TS
  TS -->|catalog, account, cart, invoice, validation responses| Guest
  TS -->|catalog, account, cart, invoice, validation responses| Customer
  TS <-->|payment method and payment details in invoice request; provider integration not specified| Payment[Payment processing boundary - implementation unspecified]
  TS <-->|contact messages and replies| Support[Support / staff users]
```

Note: Payment is shown as a logical boundary because invoice requests contain payment method/details. The OpenAPI document does not identify an external payment provider or prove that payment processing is a separate deployed service. Support/staff interaction is inferred from contact reply and full-contact response schemas; its internal workflow is not specified.

## Level 1 DFD — Main processes and logical data stores

```mermaid
flowchart TB
  U[Guest / Customer]
  U --> P1((1.0 Identity and Session))
  U --> P2((2.0 Browse Catalog))
  U --> P3((3.0 Manage Cart))
  U --> P4((4.0 Manage Favorites))
  U --> P5((5.0 Create and Retrieve Invoices))
  U --> P6((6.0 Submit / View Contact Messages))
  P1 <--> D1[(D1 User data - logical)]
  P2 <--> D2[(D2 Product, Category, Brand and Image data - logical)]
  P3 <--> D3[(D3 Cart data - logical)]
  P4 <--> D4[(D4 Favorite data - logical)]
  P5 <--> D5[(D5 Invoice and Invoice Line data - logical)]
  P6 <--> D6[(D6 Contact Message and Reply data - logical)]
  P5 --> X[Payment method/details boundary; integration unspecified]
```

The D1–D6 labels are logical data groupings derived from API schemas and operations. They are not verified database tables or storage technologies.

## Conceptual ER model — API-informed

```mermaid
erDiagram
  USER ||--o{ FAVORITE : has
  PRODUCT ||--o{ FAVORITE : appears_in
  CATEGORY o|--o{ CATEGORY : parent_of
  CATEGORY ||--o{ PRODUCT : categorizes
  BRAND ||--o{ PRODUCT : brands
  PRODUCT ||--o| IMAGE : may_reference
  PRODUCT ||--o{ PRODUCT_SPEC : has
  USER ||--o{ INVOICE : associated_with
  INVOICE ||--o{ INVOICE_LINE : contains
  PRODUCT ||--o{ INVOICE_LINE : referenced_by
  USER o|--o{ CONTACT_MESSAGE : may_submit
  CONTACT_MESSAGE ||--o{ CONTACT_REPLY : has
  USER o|--o{ CONTACT_REPLY : may_author
```

ER notation is conceptual. Optionality/cardinality is indicative and must not be interpreted as a database constraint. In particular, the API schema does not fully specify all relationship constraints.

## Entity and attribute inventory

| Logical entity | API evidence / candidate identifier | Exposed attributes relevant to the model | Confidence / limitation |
|---|---|---|---|
| User | `UserRequest`, `UserResponse`; `id` in response | `first_name`, `last_name`, `email`, nested `address` (`street`, `house_number`, `city`, `state`, `country`, `postal_code`), `phone`, `dob`, `provider`, `totp_enabled`, `enabled`, `failed_login_attempts`, `created_at`; request also includes `password` | API schema confirmed. Password is request-only; do not assume storage format or hash field. |
| Address | Nested object in `UserRequest` / `UserResponse`; no standalone ID | `street`, `house_number`, `city`, `state`, `country`, `postal_code` | Confirmed as a nested API object; not a separately identified entity/table. |
| Product | `ProductRequest`, `ProductResponse`; `id` in response | `name`, `description`, `price`, `is_location_offer`, `is_rental`, `in_stock`, `co2_rating`, `is_eco_friendly`; response embeds `brand`, `category`, `product_image` | API schema confirmed. Request uses `category_id`, `brand_id`, `product_image_id`. |
| Category | `CategoryRequest`, `CategoryResponse`, `CategoryTreeResponse`; `id` | `name`, `slug`, `parent_id`, `sub_categories` | API schema confirmed; parent/child relation represented by `parent_id` and nested categories. |
| Brand | `BrandRequest`, `BrandResponse`; `id` | `name`, `slug` | API schema confirmed. |
| Image | `ImageResponse`; `id` | `by_name`, `by_url`, `source_name`, `source_url`, `file_name`, `title` | API schema confirmed; product response embeds product image. |
| ProductSpec | `ProductSpecRequest`, `ProductSpecResponse`; `id` | `product_id`, `spec_name`, `spec_value`, nullable `spec_unit` | API schema confirmed; product association indicated by `product_id`. |
| Cart | `CartRequest` is not defined; `CartResponse` exposes `id` | `id` | Limited schema. Cart operations exist, but cart-item fields/relationships are not fully described by the supplied schemas. |
| CartItem | `CartItemResponse` exposes `id` only | `id` | Insufficient attribute/relationship detail; do not invent quantity or product fields as schema-confirmed. |
| Favorite | `FavoriteRequest`, `FavoriteResponse`, `FavoriteWithProductResponse`; `id` | `user_id`, `product_id`; expanded response embeds `product` | API schema confirmed. Logical associations to User and Product. |
| Invoice | `InvoiceRequest`, `InvoiceResponse`; `id` | `user_id`, `invoice_date`, `invoice_number`, billing address fields, discount fields, `subtotal`, `total`, `status`, `status_message`, `created_at` | API schema confirmed. Request also includes `cart_id`, `payment_method`, and `payment_details`. |
| InvoiceLine | `InvoiceLineResponse`; `id` | `invoice_id`, `product_id`, `unit_price`, `discount_percentage`, `discounted_price`, `quantity`; response embeds `product` | API schema confirmed. Logical associations to Invoice and Product. |
| ContactMessage | `ContactRequest*`, `ContactResponse*`, `ContactResponseFull`; `id` | `user_id` where exposed, `name`, `email`, `subject`, `message`, `status`, `created_at`; full response includes `user` and `replies` | API schema confirmed. Guest and authenticated request/response variants differ. |
| ContactReply | `ContactReplyResponse`; `id` | `message`, `created_at`, embedded `user` | API schema confirmed; associated with a contact message through the full contact response's `replies` array. |

## Important API relationships and boundaries

1. `ProductRequest` identifies category, brand, and image using `category_id`, `brand_id`, and `product_image_id`; `ProductResponse` expands these as nested objects.
2. `CategoryResponse` contains `parent_id` and `sub_categories`, supporting a hierarchical category model.
3. `FavoriteResponse` exposes `user_id` and `product_id`; `FavoriteWithProductResponse` additionally embeds product details.
4. `InvoiceRequest` requires billing fields, `payment_method`, `payment_details`, and `cart_id`. Supported payment method values in the schema are `bank-transfer`, `cash-on-delivery`, `credit-card`, `buy-now-pay-later`, and `gift-card`.
5. `InvoiceResponse` exposes `user_id` and `invoicelines`; each `InvoiceLineResponse` exposes `invoice_id` and `product_id`.
6. Contact message schemas distinguish guest and authenticated submissions. The full response can include a user and an array of replies.
7. The specification contains no standalone Order schema or order endpoints in the inspected API surface. This document therefore models Invoice and InvoiceLine rather than assuming Order and OrderItem entities.

## Data-flow / model-based test ideas

1. Verify unauthenticated requests cannot retrieve protected customer data (`GET /users/me` and other protected operations).
2. Verify registration rejects missing required user fields and enforces the documented password constraints.
3. Verify duplicate registration behaviour against the documented response contract (including conflict handling).
4. Verify product responses include valid category and brand objects where supplied by the API.
5. Verify category parent/child representation is structurally consistent (`parent_id`, `sub_categories`).
6. Verify adding, updating, and removing cart items changes the cart response consistently; assert only fields actually returned by the endpoint.
7. Verify a favorite is associated with the expected `user_id` and `product_id`, and can be retrieved and deleted.
8. Verify invoice creation validates required billing fields, `cart_id`, payment method, and corresponding payment details.
9. Verify invoice responses expose invoice totals and invoice lines with `invoice_id`, `product_id`, and quantity fields.
10. Verify contact submission supports the documented guest/authenticated request variants and that returned messages/replies have the documented structure.

## Open questions / evidence still required

- Physical database engine, table names, indexes, constraints, and exact foreign-key rules are not disclosed by this OpenAPI document.
- Cart and cart-item schemas expose minimal fields; additional response samples or database documentation would be required to model their complete structure.
- The API specification does not establish whether payment methods are processed by an external provider, an internal service, or a simulated workflow.
- The API does not define a separate Order entity in the supplied schema inventory; do not equate invoices with orders without further product documentation.
- Runtime behaviour and persistence must be verified independently; an OpenAPI schema documents the API contract, not proof of stored records.
