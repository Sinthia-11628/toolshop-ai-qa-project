# A11Y-002 - Language selector visible text is not included in its accessible name

**Page:** https://practicesoftwaretesting.com/auth/login
**WCAG Criterion:** 2.5.3 Label in Name (Level A)
**Severity:** Serious
**Priority:** P2

## Preconditions
- Chromium desktop
- Login page loaded
- Language selector displays `EN`

## Steps to Reproduce
1. Open the login page.
2. Focus or inspect the language selector.
3. Compare its visible text (`EN`) with its accessible name (`Select language`).

## Expected Result
The visible text `EN` is included in the control's accessible name.

## Actual Result
The control's accessible name is `Select language`, which does not include visible text `EN`.

## Evidence
- Screenshot: [screenshot.png](./screenshot.png)
- Axe evidence: [audit.json](../audit.json)
- Browser: Chromium
- Reproducibility: Confirmed in the 2026-12-30 audit
