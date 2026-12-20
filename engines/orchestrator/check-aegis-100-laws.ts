import fs from 'node:fs';
import path from 'node:path';
import {
  AEGIS_36_EXPANSION_LAWS,
  LEGACY_INLINE_STYLE_EXEMPT,
} from './aegis100Laws.constants.ts';
import {
  GOVERNED_ALL_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isTestFile,
} from './gateTargets.constants.ts';

const files = collectSourceFiles(GOVERNED_ALL_DIRS).filter(f => !isTestFile(f));
const violations: string[] = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const isFp = /\.fp\.(ts|js|mjs)$/.test(file);
  const isTsx = /\.tsx$/.test(file);

  for (const law of AEGIS_36_EXPANSION_LAWS) {
    if (law.scope === 'FP_ONLY' && !isFp) continue;
    if (law.scope === 'TSX_ONLY' && !isTsx) continue;
    if (law.id === 'AEG-078' && LEGACY_INLINE_STYLE_EXEMPT.has(path.basename(file))) continue;

    if (law.pattern.test(content)) {
      if (law.requireAbsenceOf && law.requireAbsenceOf.test(content)) {
        continue;
      }
      violations.push(`[${law.id}] ${path.relative(MONOREPO_ROOT, file)}: ${law.title}`);
    }
  }
}

if (violations.length > 0) {
  console.error('[AEGIS-100 Laws Gate (AEG-065..100)] FAIL: Violations detected:');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `[AEGIS-100 Laws Gate] PASS: ${AEGIS_36_EXPANSION_LAWS.length} expansion laws (AEG-065..100) verified across ${files.length} governed files -> 0 violations.`,
);
