# A11Y-005 - Homepage heading order skips to level four

**Page:** https://practicesoftwaretesting.com/
**WCAG Criterion:** 1.3.1 Info and Relationships (Level A)
**Severity:** Moderate
**Priority:** P2

## Preconditions
- Chromium desktop
- Homepage loaded
- Catalog filter headings visible

## Steps to Reproduce
1. Open the homepage.
2. Inspect the heading sequence.
3. Check the first catalog filter heading level.

## Expected Result
Heading levels follow a logical hierarchy without skipping levels.

## Actual Result
The first catalog filter heading is level four (`h4`) without the required intermediate heading hierarchy.

## Evidence
- Screenshot: [screenshot.png](./screenshot.png)
- Axe evidence: [audit.json](../audit.json)
- Browser: Chromium
- Reproducibility: Confirmed in the 2026-12-30 audit
