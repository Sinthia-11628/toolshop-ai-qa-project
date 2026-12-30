# A11Y-001 - Password visibility control has no accessible name

**Page:** https://practicesoftwaretesting.com/auth/login
**WCAG Criterion:** 4.1.2 Name, Role, Value (Level A)
**Severity:** Critical
**Priority:** P1

## Preconditions
- Chromium desktop
- Login page loaded
- Password field and adjacent visibility control visible

## Steps to Reproduce
1. Open the login page.
2. Inspect the password visibility button beside the password input.
3. Run axe or inspect the button's accessible name in browser DevTools.

## Expected Result
The password visibility control has a discernible accessible name describing its action.

## Actual Result
The button with selector `.btn-outline-secondary` has no inner text, aria-label, aria-labelledby, or title.

## Evidence
- Screenshot: [screenshot.png](./screenshot.png)
- Axe evidence: [audit.json](../audit.json)
- Browser: Chromium
- Reproducibility: Confirmed in the 2026-12-30 audit
