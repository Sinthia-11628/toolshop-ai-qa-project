const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

async function auditPage(page) {
  const results = await new AxeBuilder({ page }).analyze();
  const findings = results.violations.map(violation => ({
    id: violation.id,
    impact: violation.impact,
    nodes: violation.nodes.length
  }));
  const seriousFindings = results.violations.filter(
    violation => violation.impact === 'critical' || violation.impact === 'serious'
  );

  console.log('axe violations:', JSON.stringify(findings));
  expect(
    seriousFindings,
    JSON.stringify(seriousFindings.map(violation => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help
    })))
  ).toEqual([]);
}

test('@NFR-09 axe smoke check: homepage', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('a[data-test^="product-"]').first()).toBeVisible();
  await auditPage(page);
});

test('@NFR-09 axe smoke check: login form', async ({ page }) => {
  await page.goto('/auth/login', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('[data-test="login-submit"]')).toBeVisible();
  await auditPage(page);
});

test('@NFR-09 axe smoke check: contact form', async ({ page }) => {
  await page.goto('/contact', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('[data-test="contact-submit"]')).toBeVisible();
  await auditPage(page);
});
