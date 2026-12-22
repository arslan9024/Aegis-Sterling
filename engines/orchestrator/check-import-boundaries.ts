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
const IO_MODULE_RE = /^(node:)?(fs|fs\/promises|http|https|child_process|net|dgram|tls)$|^axios$|^@prisma\/client$|prisma|\.io(\.ts|\.js)?$/;
const CLASS_DECL_RE = /^\s*(?:export\s+)?(?:abstract\s+)?class\s+/m;
const FETCH_CALL_RE = /(?:^|[^\w.])fetch\s*\(/;

const files = collectSourceFiles(GOVERNED_ALL_DIRS).filter(f => !isTestFile(f));
const violations: string[] = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const isFp = /\.fp\.(ts|js|mjs)$/.test(file);
  const isIo = /\.io\.(ts|js|mjs)$/.test(file);
  const isConstOrData = isDataOrConstantsFile(file);

  if (isFp) {
    if (CLASS_DECL_RE.test(content)) {
      violations.push(`${path.relative(MONOREPO_ROOT, file)}: pure *.fp.* file declares an OOP class (AEG-042 ATOMIC_MAX_RESPONSIBILITIES=1)`);
    }
    if (FETCH_CALL_RE.test(content)) {
      violations.push(`${path.relative(MONOREPO_ROOT, file)}: pure *.fp.* file calls fetch() (AEG-042 PARADIGM_SEPARATION_LAYERS fp/io)`);
    }
  }

  for (const match of content.matchAll(IMPORT_RE)) {
    const spec = match[1];
    if (isFp) {
      if (/^react(-dom|-router-dom)?$/.test(spec)) {
        violations.push(`${path.relative(MONOREPO_ROOT, file)}: pure *.fp.* file imports "${spec}"`);
      }
      if (/\.service(\.ts|\.js)?$/.test(spec)) {
        violations.push(`${path.relative(MONOREPO_ROOT, file)}: pure *.fp.* file imports OOP service "${spec}"`);
      }
      if (IO_MODULE_RE.test(spec)) {
        violations.push(`${path.relative(MONOREPO_ROOT, file)}: pure *.fp.* file imports I/O module "${spec}" (AEG-042 PARADIGM_SEPARATION_LAYERS fp/io)`);
      }
    }
    if (isIo) {
      if (/^react(-dom|-router-dom)?$/.test(spec) || /\.tsx$/.test(spec)) {
        violations.push(`${path.relative(MONOREPO_ROOT, file)}: *.io.* file imports UI "${spec}"`);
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
