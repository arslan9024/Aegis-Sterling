import fs from 'node:fs';
import path from 'node:path';
import {
  GOVERNED_ALL_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isTestFile,
} from './gateTargets.constants.ts';

const FORBIDDEN_HYGIENE: readonly { pattern: RegExp; label: string }[] = [
  { pattern: /@ts-ignore/, label: 'forbidden @ts-ignore directive' },
  { pattern: /@ts-expect-error/, label: 'forbidden @ts-expect-error directive' },
  { pattern: /\bas\s+any\b/, label: 'unsafe "as any" type assertion' },
  { pattern: /\/\/\s*TODO(?![^\n]*(?:AEG-|TASK-|#\d+))/, label: 'unticketed TODO (link AEG-/TASK-/#id)' },
];

const files = collectSourceFiles(GOVERNED_ALL_DIRS).filter(f => !isTestFile(f));
const violations: string[] = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  for (const rule of FORBIDDEN_HYGIENE) {
    if (rule.pattern.test(content)) {
      violations.push(`${path.relative(MONOREPO_ROOT, file)}: ${rule.label}`);
    }
  }
}

if (violations.length > 0) {
  console.error('[AEG-064 Hygiene Ratchet Gate] FAIL: Hygiene violations detected:');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `[AEG-064 Hygiene Ratchet Gate] PASS: ${files.length} governed files scanned -> 0 @ts-ignore, 0 unsafe "as any", 0 unticketed TODOs.`,
);
