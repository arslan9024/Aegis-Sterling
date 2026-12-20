import fs from 'node:fs';
import path from 'node:path';

const AEGIS_ROOT = path.resolve(import.meta.dirname, '..', '..');
const MONOREPO_ROOT = path.resolve(AEGIS_ROOT, '..');

const FORBIDDEN_PATTERNS: readonly { pattern: RegExp; label: string }[] = [
  { pattern: /https?:\/\/localhost:\d+/, label: 'hardcoded localhost URL (move to *.constants.*)' },
  { pattern: /['"`]\/api\/v\d+\//, label: 'hardcoded API route string (move to *.constants.*)' },
  { pattern: /\bAPI_TIMEOUT_MS\s*=\s*\d+/, label: 'hardcoded timeout constant (move to *.constants.*)' },
];

function isExemptFile(filePath: string): boolean {
  const base = path.basename(filePath);
  return (
    base.includes('.constants.') ||
    base.includes('.data.') ||
    base.includes('.config.') ||
    base.includes('.test.') ||
    base.includes('.spec.')
  );
}

function collectFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full));
    else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const targetDirs = [
  path.join(AEGIS_ROOT, '.agents', 'zoe-business-assistants'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'components', 'TopNavbar'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'md', 'aegis'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'md', 'aicc', 'roster'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'sanctum'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'zoe'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'tms'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'governance'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'rbac'),
];

const violations: string[] = [];
let filesScanned = 0;

for (const dir of targetDirs) {
  for (const file of collectFiles(dir)) {
    if (isExemptFile(file)) continue;
    filesScanned++;
    const content = fs.readFileSync(file, 'utf8');
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.pattern.test(content)) {
        violations.push(`${path.relative(MONOREPO_ROOT, file)}: ${rule.label}`);
      }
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
