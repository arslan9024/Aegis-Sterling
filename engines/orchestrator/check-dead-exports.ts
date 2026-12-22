import fs from 'node:fs';
import path from 'node:path';
import {
  GOVERNED_FRONTEND_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isTestFile,
} from './gateTargets.constants.ts';

const EXPORT_RE = /export\s+(?:async\s+)?(?:function|const|class)\s+([A-Za-z_][A-Za-z0-9_]*)/g;

const allFiles = collectSourceFiles(GOVERNED_FRONTEND_DIRS);
const consumerSearchFiles = collectSourceFiles([
  ...GOVERNED_FRONTEND_DIRS,
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'md', 'aicc'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'pages'),
]);
const nonTestFiles = allFiles.filter(
  f =>
    !isTestFile(f) &&
    path.basename(f) !== 'index.ts' &&
    !f.endsWith('.formula.ts') &&
    !f.includes('sanctum-data'),
);
const corpus = consumerSearchFiles.map(f => ({ file: f, content: fs.readFileSync(f, 'utf8') }));

const orphans: string[] = [];
let exportsChecked = 0;

for (const file of nonTestFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('@public-api')) continue;
  for (const match of content.matchAll(EXPORT_RE)) {
    const symbol = match[1];
    exportsChecked++;
    const usedElsewhere = corpus.some(
      entry => entry.file !== file && new RegExp(`\\b${symbol}\\b`).test(entry.content),
    );
    if (!usedElsewhere) {
      // Allow top-level React components exported for App.view.tsx or external pages
      if (/^[A-Z][A-Za-z0-9]*(View|Page|Navbar|Search|Drawer)$/.test(symbol)) continue;
      orphans.push(`${path.relative(MONOREPO_ROOT, file)}: unused export "${symbol}"`);
    }
  }
}

if (orphans.length > 0) {
  console.error('[AEG-059 Dead Exports Gate] FAIL: Orphaned exports detected:');
  for (const o of orphans) console.error(`  - ${o}`);
  process.exit(1);
}

console.log(
  `[AEG-059 Dead Exports Gate] PASS: ${exportsChecked} exports across ${nonTestFiles.length} governed files verified (0 orphans).`,
);
