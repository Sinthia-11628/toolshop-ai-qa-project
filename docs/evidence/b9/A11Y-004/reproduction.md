# A11Y-004 - Homepage has no main landmark

**Page:** https://practicesoftwaretesting.com/
**WCAG Criterion:** 1.3.1 Info and Relationships (Level A)
**Severity:** Moderate
**Priority:** P2

## Preconditions
- Chromium desktop
- Homepage loaded

## Steps to Reproduce
1. Open the homepage.
2. Inspect landmark regions using browser accessibility tooling or axe.
3. Search for a single main landmark.

## Expected Result
The primary page content is contained within one discernible main landmark.

## Actual Result
The document has no main landmark.

## Evidence
- Screenshot: [screenshot.png](./screenshot.png)
- Axe evidence: [audit.json](../audit.json)
- Browser: Chromium
- Reproducibility: Confirmed in the 2026-12-30 audit
