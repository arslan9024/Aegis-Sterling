import fs from 'node:fs';
import path from 'node:path';
import {
  GOVERNED_ALL_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isTestFile,
} from './gateTargets.constants.ts';

const STUB_PATTERNS: readonly { pattern: RegExp; label: string }[] = [
  { pattern: /throw\s+new\s+Error\s*\(\s*['"`]Not\s+implemented/i, label: 'unimplemented stub Error' },
  { pattern: /\/\/\s*TODO:\s*implement/i, label: 'unfinished TODO: implement stub' },
  { pattern: /\/\/\s*(?:stub|placeholder\s+implementation)\b/i, label: 'placeholder/stub marker' },
];

const files = collectSourceFiles(GOVERNED_ALL_DIRS).filter(f => !isTestFile(f));
const violations: string[] = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  for (const rule of STUB_PATTERNS) {
    if (rule.pattern.test(content)) {
      violations.push(`${path.relative(MONOREPO_ROOT, file)}: ${rule.label}`);
    }
  }
}

if (violations.length > 0) {
  console.error('[AEG-107 Zero-Stub Gate] FAIL: Unfinished stubs detected:');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `[AEG-107 Zero-Stub Gate] PASS: ${files.length} governed files verified -> 0 unimplemented stubs or placeholders.`,
);
