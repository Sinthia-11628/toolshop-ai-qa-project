const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');

const requirementRows = read('docs/01-srs.md').split(/\r?\n/)
  .map(line => line.trim().match(/^\|\s*((?:FR-[A-Z]+-\d{2})|(?:API|NFR)-\d{2})\s*\|(.*)\|$/))
  .filter(Boolean)
  .map(match => {
    const cells = match[2].split('|').map(cell => cell.trim());
    const id = match[1];
    return {
      id,
      priority: id.startsWith('FR-') ? cells[1] : '—'
    };
  });

const features = fs.readdirSync(path.join(root, 'docs/09-acceptance'))
  .filter(name => name.endsWith('.feature'));
const scenariosByRequirement = new Map();

for (const file of features) {
  let tags = [];
  for (const line of read(path.join('docs/09-acceptance', file)).split(/\r?\n/)) {
    const tagLine = line.match(/^\s*((?:@[\w-]+\s*)+)$/);
    if (tagLine) {
      tags = [...tagLine[1].matchAll(/@((?:FR-[A-Z]+-\d{2})|(?:API|NFR)-\d{2})/g)]
        .map(match => match[1]);
      continue;
    }
    const scenario = line.match(/^\s*Scenario(?: Outline)?:\s*(.+)$/);
    if (!scenario) continue;
    for (const id of tags) {
      if (!scenariosByRequirement.has(id)) scenariosByRequirement.set(id, []);
      scenariosByRequirement.get(id).push(`${file}: ${scenario[1]}`);
    }
    tags = [];
  }
}

const testCasesByRequirement = new Map();
for (const line of read('docs/10-test-cases.csv').split(/\r?\n/).slice(1)) {
  const match = line.match(/^"([^"]+)"\s*,\s*"([^"]+)"/);
  if (!match) continue;
  const [, testCaseId, requirementId] = match;
  if (!testCasesByRequirement.has(requirementId)) testCasesByRequirement.set(requirementId, []);
  testCasesByRequirement.get(requirementId).push(testCaseId);
}

function candidateFor(id) {
  if (/^FR-AUTH-/.test(id)) return 'Auth, registration validation, or password recovery spec (candidate)';
  if (/^FR-CAT-/.test(id)) return 'Smoke, search, sorting, or filter spec (candidate)';
  if (/^FR-PROD-/.test(id)) return 'product-details.spec.js (candidate)';
  if (/^FR-CART-/.test(id)) return 'cart.spec.js or product-details.spec.js (candidate)';
  if (/^FR-CHK-/.test(id)) return 'No checkout automation file';
  if (/^FR-ACC-/.test(id)) return 'Account inspection/auth spec (candidate)';
  if (/^FR-CON-/.test(id)) return 'Contact spec (candidate)';
  if (/^API-0[1-5]$/.test(id)) return 'tests/api/contracts.spec.js (candidate)';
  return 'No mapped automated test';
}

function cell(value) {
  return String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
}

const matrix = [
  '# B10 — Requirements Traceability Matrix',
  '',
  'Status: Draft. Each row below uses an exact SRS ID. A scenario tag or CSV row is a design mapping, not proof of a reviewed test or an executed assertion.',
  '',
  '| SRS ID | Priority | Acceptance scenario | Test case ID | Automated test candidate | Execution status |',
  '|---|---|---|---|---|---|'
];

for (const requirement of requirementRows) {
  const scenarios = scenariosByRequirement.get(requirement.id) ?? [];
  const testCases = testCasesByRequirement.get(requirement.id) ?? [];
  matrix.push(`| ${requirement.id} | ${requirement.priority} | ${cell(scenarios.join('<br>') || 'Not mapped')} | ${cell(testCases.join(', ') || 'Not mapped')} | ${cell(candidateFor(requirement.id))} | Not run |`);
}

const p1Requirements = requirementRows.filter(row => row.priority === 'P1');
const p1Mapped = p1Requirements.filter(row =>
  scenariosByRequirement.has(row.id) && testCasesByRequirement.has(row.id)
).length;

matrix.push(
  '',
  '## P1 coverage',
  '',
  `P1 functional requirements with both a tagged acceptance scenario and a CSV test-case ID: ${p1Mapped}/${p1Requirements.length}. These test cases remain drafts, and automation candidates have not been proven to assert each requirement. Verified executed P1 coverage is therefore not established; do not claim 100%.`,
  '',
  'All 10 API IDs and all 10 NFR IDs now have CSV test-case drafts. Checkout requirements have no dedicated checkout automation file. Review the drafts, map concrete assertions, and execute the tests before marking B10 complete.'
);

fs.writeFileSync(path.join(root, 'docs/13-traceability.md'), `${matrix.join('\n')}\n`, 'utf8');
console.log(`Wrote ${requirementRows.length} exact SRS rows; ${p1Mapped}/${p1Requirements.length} P1 requirements have scenario and CSV mappings.`);
