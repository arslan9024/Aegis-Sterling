import fs from 'node:fs';
import path from 'node:path';
import {
  GOVERNED_ALL_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isDataOrConstantsFile,
  isTestFile,
} from './gateTargets.constants.ts';

const IMPORT_RE = /import\s+[^'"]+['"]([^'"]+)['"]/g;

const files = collectSourceFiles(GOVERNED_ALL_DIRS).filter(f => !isTestFile(f));
const violations: string[] = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const isFp = /\.fp\.(ts|js|mjs)$/.test(file);
  const isConstOrData = isDataOrConstantsFile(file);

  for (const match of content.matchAll(IMPORT_RE)) {
    const spec = match[1];
    if (isFp) {
      if (/^react(-dom|-router-dom)?$/.test(spec)) {
        violations.push(`${path.relative(MONOREPO_ROOT, file)}: pure *.fp.* file imports "${spec}"`);
      }
      if (/\.service(\.ts|\.js)?$/.test(spec)) {
        violations.push(`${path.relative(MONOREPO_ROOT, file)}: pure *.fp.* file imports OOP service "${spec}"`);
      }
    }
    if (isConstOrData) {
      if (/\.tsx$/.test(spec) || /\/hooks\//.test(spec)) {
        violations.push(`${path.relative(MONOREPO_ROOT, file)}: constants/data file imports UI/hook "${spec}"`);
      }
    }
  }
}

if (violations.length > 0) {
  console.error('[AEG-063 Import Boundary Gate] FAIL: 12-Way layer violations detected:');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `[AEG-063 Import Boundary Gate] PASS: ${files.length} governed files obey strict 12-Way layer boundaries.`,
);
