import fs from 'node:fs';
import path from 'node:path';
import {
  GOVERNED_ALL_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isTestFile,
} from './gateTargets.constants.ts';

const SILENT_CATCH_RE = /catch\s*(?:\([^)]*\))?\s*\{\s*\}/g;

const files = collectSourceFiles(GOVERNED_ALL_DIRS).filter(f => !isTestFile(f));
const violations: string[] = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  if (SILENT_CATCH_RE.test(content)) {
    violations.push(`${path.relative(MONOREPO_ROOT, file)}: empty silent catch {} block`);
  }
  SILENT_CATCH_RE.lastIndex = 0;
}

if (violations.length > 0) {
  console.error('[AEG-061 Silent Catch Gate] FAIL: Empty catch blocks found:');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `[AEG-061 Silent Catch Gate] PASS: ${files.length} governed files scanned -> 0 silent swallowed errors.`,
);
