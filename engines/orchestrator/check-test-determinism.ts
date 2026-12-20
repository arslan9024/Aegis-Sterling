import fs from 'node:fs';
import path from 'node:path';
import {
  GOVERNED_ALL_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isTestFile,
} from './gateTargets.constants.ts';

const FLAKY_TEST_PATTERNS: readonly { pattern: RegExp; label: string }[] = [
  { pattern: /\bMath\.random\s*\(/, label: 'non-deterministic Math.random() in test' },
  { pattern: /\bfetch\s*\(\s*['"`]https?:\/\//, label: 'live network fetch() in unit test' },
  { pattern: /setTimeout\s*\([^,]+,\s*[1-9]\d{3,}\s*\)/, label: 'slow >=1000ms setTimeout in unit test' },
];

const testFiles = collectSourceFiles(GOVERNED_ALL_DIRS).filter(isTestFile);
const violations: string[] = [];

for (const file of testFiles) {
  const content = fs.readFileSync(file, 'utf8');
  for (const rule of FLAKY_TEST_PATTERNS) {
    if (rule.pattern.test(content)) {
      violations.push(`${path.relative(MONOREPO_ROOT, file)}: ${rule.label}`);
    }
  }
}

if (violations.length > 0) {
  console.error('[AEG-105 Test Determinism Gate] FAIL: Flaky test patterns detected:');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `[AEG-105 Test Determinism Gate] PASS: ${testFiles.length} governed test files verified -> 0 flaky patterns.`,
);
