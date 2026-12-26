const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const srsPath = path.join(root, 'docs/01-srs.md');
const csvPath = path.join(root, 'docs/10-test-cases.csv');
const lines = fs.readFileSync(srsPath, 'utf8').split(/\r?\n/);

function parseRow(line) {
  const trimmed = line.trim();
  const match = trimmed.match(/^\|\s*((?:FR-[A-Z]+-\d{2})|(?:API|NFR)-\d{2})\s*\|(.*)\|$/);
  if (!match) return null;
  const fields = match[2].split('|').map(value => value.trim());
  const id = match[1];
  if (id.startsWith('FR-')) {
    return { id, requirement: fields[0], priority: fields[1], criterion: fields[2] };
  }
  if (id.startsWith('API-')) {
    return { id, requirement: `${fields[0]} — ${fields[1]}`, priority: 'P1', criterion: fields[2] };
  }
  return { id, requirement: `${fields[0]} — ${fields[1]}`, priority: 'P2', criterion: fields[2] };
}

const requirements = lines.map(parseRow).filter(Boolean);
const techniques = [
  { name: 'Equivalence Partitioning', pattern: /email|invalid|valid|format|empty|missing|required|reject|accept/i },
  { name: 'Boundary Value Analysis', pattern: /at least|minimum|within|range|limit|seconds|consecutive|width|quantity|price|length|date/i },
  { name: 'Decision Table', pattern: /and|or|both|either|unauthorized|authenticated|guest|duplicate|status|condition/i },
  { name: 'State Transition', pattern: /when|after|before|proceed|add|remove|update|login|register|cart|checkout|page|navigate/i }
];

function techniqueFor(requirement, index) {
  const text = `${requirement.requirement} ${requirement.criterion}`;
  return techniques.find(item => item.pattern.test(text))?.name ?? techniques[index % techniques.length].name;
}

function quote(value) {
  return `"${String(value).replaceAll('"', '""').replaceAll('\n', ' ')}"`;
}

const cases = requirements.map((requirement, index) => {
  const scope = requirement.id.startsWith('API-')
    ? 'Use the configured API base URL and only isolated test data for operations that create records.'
    : requirement.id.startsWith('NFR-')
      ? 'Use a stable network and the browser, viewport, or repeated-run conditions stated by the requirement.'
      : `Open the application area identified by the SRS source for ${requirement.id}; prepare only the test data stated in the acceptance criterion.`;
  return {
    id: `TC-${String(index + 1).padStart(3, '0')}`,
    requirement,
    title: `Draft — ${requirement.id}: ${requirement.requirement}`,
    preconditions: scope,
    steps: `1. Arrange the input and state from the SRS acceptance criterion. 2. Perform the behavior stated for ${requirement.id}. 3. Observe and record the resulting UI state or API response.`,
    expected: `Pass when: ${requirement.criterion}`,
    technique: techniqueFor(requirement, index)
  };
});

const passwordRequirement = requirements.find(item => item.id === 'FR-AUTH-05');
if (passwordRequirement) {
  cases.push({
    id: `TC-${String(cases.length + 1).padStart(3, '0')}`,
    requirement: passwordRequirement,
    title: 'Draft — FR-AUTH-05 password minimum-length boundary',
    preconditions: 'Open the registration page and keep all unrelated fields valid.',
    steps: '1. Enter a password shorter than the stated minimum. 2. Enter a password at the minimum length with uppercase, lowercase, numeric and special characters. 3. Compare validation feedback.',
    expected: 'The six-character password fails the observed minimum; a password with at least eight characters and all required character classes satisfies the displayed rules.',
    technique: 'Boundary Value Analysis'
  });
}

const header = [
  'Test Case ID', 'SRS ID', 'Title', 'Preconditions / Test Data', 'Steps',
  'Expected Result', 'Priority', 'Test Design Technique', 'Actual Status', 'Evidence'
];
const output = [header.map(quote).join(',')];
for (const testCase of cases) {
  output.push([
    testCase.id,
    testCase.requirement.id,
    testCase.title,
    testCase.preconditions,
    testCase.steps,
    testCase.expected,
    testCase.requirement.priority,
    testCase.technique,
    'Not Run',
    'Not captured'
  ].map(quote).join(','));
}

fs.writeFileSync(csvPath, `${output.join('\n')}\n`, 'utf8');
console.log(`Generated ${cases.length} SRS-linked test-case drafts. They remain unreviewed and not run.`);
