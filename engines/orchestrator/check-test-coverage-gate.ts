import fs from 'node:fs';
import path from 'node:path';
import {
  GOVERNED_FRONTEND_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isTestFile,
} from './gateTargets.constants.ts';

const fpFiles = collectSourceFiles(GOVERNED_FRONTEND_DIRS).filter(
  f => !isTestFile(f) && /\.fp\.ts$/.test(f),
);

const missingTests: string[] = [];

for (const fpFile of fpFiles) {
  const dir = path.dirname(fpFile);
  const baseName = path.basename(fpFile, '.fp.ts');
  const candidates = [
    path.join(dir, `${baseName}.test.ts`),
    path.join(dir, `${baseName}.fp.test.ts`),
    path.join(dir, `${baseName}.test.tsx`),
    path.join(dir, '__tests__', `${baseName}.test.ts`),
    path.join(dir, '__tests__', `${baseName}.fp.test.ts`),
  ];
  const hasTest = candidates.some(c => fs.existsSync(c));
  if (!hasTest) {
    missingTests.push(`${path.relative(MONOREPO_ROOT, fpFile)}: missing co-located *.test.ts`);
  }
}

if (missingTests.length > 0) {
  console.error('[AEG-062 Co-Located Test Gate] FAIL: Pure logic files without tests:');
  for (const m of missingTests) console.error(`  - ${m}`);
  process.exit(1);
}

console.log(
  `[AEG-062 Co-Located Test Gate] PASS: ${fpFiles.length} governed *.fp.ts modules have co-located tests.`,
);
