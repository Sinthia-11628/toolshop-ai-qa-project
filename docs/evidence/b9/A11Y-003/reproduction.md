# A11Y-003 - Catalog filter list contains invalid direct fieldset children

**Page:** https://practicesoftwaretesting.com/
**WCAG Criterion:** 1.3.1 Info and Relationships (Level A)
**Severity:** Serious
**Priority:** P2

## Preconditions
- Chromium desktop
- Homepage loaded
- Catalog filter controls visible

## Steps to Reproduce
1. Open the homepage.
2. Inspect the category, brand, or sustainability filter lists.
3. Run axe or inspect the DOM structure.

## Expected Result
List elements contain permitted list-item structures and preserve semantic relationships.

## Actual Result
Three `ul` elements contain `fieldset` elements directly, which are invalid direct list children.

## Evidence
- Screenshot: [screenshot.png](./screenshot.png)
- Axe evidence: [audit.json](../audit.json)
- Browser: Chromium
- Reproducibility: Confirmed in the 2026-12-30 audit
