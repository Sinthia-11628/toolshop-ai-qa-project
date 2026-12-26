# A5 — Data Flow Diagrams and Data Model (Draft)

Status: Conceptual model only. Validate entity names, fields, keys and relationships against the OpenAPI schemas/database evidence. Do not treat this as the physical database schema.

## Level 0 DFD — Context
```mermaid
flowchart LR
  Guest[Guest] -->|register/login/browse| System((Toolshop System))
  Customer[Customer] -->|cart/checkout/account| System
  System -->|catalog/account/order responses| Customer
  System -->|validation/auth responses| Guest
  System <-->|payment request/status - VERIFY| Pay[Payment Service]
  System <-->|contact message| Support[Support]
```

## Level 1 DFD — Main processes
```mermaid
flowchart TB
  U[Guest / Customer] --> P1((1.0 Identity and Session))
  U --> P2((2.0 Browse Catalog))
  U --> P3((3.0 Manage Cart))
  U --> P4((4.0 Checkout and Orders))
  U --> P5((5.0 Account and Contact))
  P1 <--> D1[(D1 User Data)]
  P2 <--> D2[(D2 Product / Category Data)]
  P3 <--> D3[(D3 Cart Data)]
  P4 <--> D4[(D4 Order / Invoice Data)]
  P5 <--> D1
  P5 <--> D5[(D5 Messages / Support Data)]
  P4 <--> X[Payment Service - VERIFY]
```

## Conceptual ER model
```mermaid
erDiagram
  USER ||--o{ ADDRESS : has
  USER ||--o{ ORDER : places
  ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : appears_in
  CATEGORY ||--o{ PRODUCT : groups
  USER ||--o{ FAVORITE : saves
  PRODUCT ||--o{ FAVORITE : favorited_as
  ORDER ||--o| INVOICE : may_generate
```

## Entity notes
| Entity | Candidate key | Candidate attributes | Confidence |
|---|---|---|---|
| User | user_id | name, email, phone, password hash | Conceptual |
| Address | address_id | street, postal code, city, state, country | Conceptual |
| Product | product_id | name, price, description, category, brand | UI observed; schema VERIFY |
| Category | category_id | name | UI observed; schema VERIFY |
| Order | order_id | user_id, status, total | Conceptual |
| OrderItem | order_item_id | order_id, product_id, quantity, unit price | Conceptual |
| Favorite | favorite_id | user_id, product_id | UI observed; schema VERIFY |
| Invoice | invoice_id | order_id, invoice number, billing address, date, total | UI columns observed; persistence VERIFY |
| Message | message_id | user_id/contact fields, subject, message | UI observed; schema VERIFY |

## Ten test ideas
1. Guest cannot access protected account data without authentication.
2. Registration rejects missing required fields.
3. Registration enforces the observed 8-character password minimum.
4. Duplicate email behaviour matches the documented API contract.
5. Product belongs to a valid category.
6. Cart quantity changes update item totals.
7. Removing a cart item updates cart contents and count.
8. Checkout uses the registered billing address where displayed.
9. A completed paid order generates an invoice, if documented.
10. A favorite can be added and removed by the authenticated user.
