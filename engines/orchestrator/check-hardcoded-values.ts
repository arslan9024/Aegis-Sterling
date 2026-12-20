import fs from 'node:fs';
import path from 'node:path';
import {
  GOVERNED_ALL_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isDataOrConstantsFile,
  isTestFile,
} from './gateTargets.constants.ts';

const FORBIDDEN_PATTERNS: readonly { pattern: RegExp; label: string }[] = [
  { pattern: /https?:\/\/localhost:\d+/, label: 'hardcoded localhost URL (move to *.constants.*)' },
  { pattern: /['"`]\/api\/v\d+\//, label: 'hardcoded API route string (move to *.constants.*)' },
  { pattern: /\bAPI_TIMEOUT_MS\s*=\s*\d+/, label: 'hardcoded timeout constant (move to *.constants.*)' },
];

const violations: string[] = [];
let filesScanned = 0;

for (const file of collectSourceFiles(GOVERNED_ALL_DIRS)) {
  if (isDataOrConstantsFile(file) || isTestFile(file)) continue;
  filesScanned++;
  const content = fs.readFileSync(file, 'utf8');
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.pattern.test(content)) {
      violations.push(`${path.relative(MONOREPO_ROOT, file)}: ${rule.label}`);
    }
  }
}

if (violations.length > 0) {
  console.error('[AEGIS Hardcoded Gate] FAIL: Hardcoded values found outside *.constants.* / *.data.*:');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `[AEGIS Hardcoded Gate] PASS: ${filesScanned} dynamic logic/UI files scanned -> 0 hardcoded URLs, routes, or timeouts.`,
);
