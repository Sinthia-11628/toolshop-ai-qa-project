# Evidence Index — Organized and Renamed

All supplied screenshots have been organized into `ui/`, `account/`, and `network/` with descriptive filenames. Sensitive account data, passwords, authentication tokens and TOTP setup material have been redacted in packaged copies where visible.

## Folders and files

- `ui/` — Existing application UI evidence: homepage, search, sorting, filters, product details, cart, checkout, registration, login, forgot password, and contact validation.
- `account/` — My Account overview, profile, 2FA setup (secret redacted), invoices and messages.
- `network/` — DevTools Network evidence for NET-01 through NET-10.
- `openapi.json` — Supplied OpenAPI specification.
- `feature-inventory.md` — Existing manual exploration inventory.
- `live-verification.md` — A7 live verification findings and evidence coverage.

## Network capture status

| ID | Evidence present |
|---|---|
| NET-01 | Overview, Headers, Response |
| NET-02 | Overview, Headers, Response |
| NET-03 | Overview, Headers, Response |
| NET-04 | Overview, Headers, Response |
| NET-05 | Overview, Headers, Response |
| NET-06 | Successful and invalid login evidence; token response redacted |
| NET-07 | Overview, Headers, Response |
| NET-08 | Contact submission overview, Headers, Response; attachment UI evidence |
| NET-09 | Profile update overview, Headers, Response |
| NET-10 | Password change validation and successful update evidence; 422 headers/response |

## Method note

The DevTools screenshots for NET-01 and NET-02 show the Request Method as `QUERY`. This exact observed value is recorded in `live-verification.md`; it must not be silently changed to `GET`.

## Redaction note

Do not replace the sanitized screenshots with unredacted originals in the submission repository. If additional screenshots are captured, redact passwords, personal data, cookies, authorization headers, bearer tokens, and TOTP secrets before committing.
