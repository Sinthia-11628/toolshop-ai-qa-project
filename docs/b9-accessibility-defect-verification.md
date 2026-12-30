# B9 - Accessibility Defect Verification

**Status:** Partial

## Execution

- Accessibility test: `npx playwright test tests/ui/accessibility.spec.js --workers=1 --retries=0`
- Exit code: 1
- Result: 9 failed across Chromium, Firefox and WebKit
- Manual audit: Chromium at 1366x768
- Evidence: [b9-accessibility-run.txt](./evidence/b9-accessibility-run.txt)
- Axe detail: [audit.json](./evidence/b9/audit.json)

The run did not pass. The nine failures are the homepage, login and contact axe smoke checks in each configured browser.

## Verified Defects

| Defect ID | Page | Description | Priority | GitHub Issue |
|---|---|---|---|---|
| A11Y-001 | Login | Password visibility button has no discernible accessible name | P1 | [Issue #1](https://github.com/Sinthia-11628/toolshop-ai-qa-project/issues/1) |
| A11Y-002 | Login | Language selector visible `EN` is not included in its accessible name | P2 | [Issue #2](https://github.com/Sinthia-11628/toolshop-ai-qa-project/issues/2) |
| A11Y-003 | Homepage | Catalog filter `ul` elements contain invalid direct `fieldset` children | P2 | [Issue #3](https://github.com/Sinthia-11628/toolshop-ai-qa-project/issues/3) |
| A11Y-004 | Homepage | Document has no main landmark | P2 | [Issue #4](https://github.com/Sinthia-11628/toolshop-ai-qa-project/issues/4) |
| A11Y-005 | Homepage | Heading hierarchy skips to level four | P2 | [Issue #5](https://github.com/Sinthia-11628/toolshop-ai-qa-project/issues/5) |

Each defect has a reproduction record and screenshot under [docs/evidence/b9](./evidence/b9).

## Limitations

- GitHub Issues were created through the authenticated GitHub credential associated with `Sinthia-11628`.
- Issue URLs are recorded in the Verified Defects table.
- No application code was changed.
- The audit does not claim full WCAG conformance or accessibility certification.
