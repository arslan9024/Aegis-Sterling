import fs from 'node:fs';
import path from 'node:path';

export const AEGIS_ROOT = path.resolve(import.meta.dirname, '..', '..');
export const MONOREPO_ROOT = path.resolve(AEGIS_ROOT, '..');

export const GOVERNED_FRONTEND_DIRS: readonly string[] = [
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'components', 'TopNavbar'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'md', 'aegis'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'md', 'aicc', 'roster'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'md', 'aicc', 'formulas'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'md', 'aicc', 'sanctum-data'),
];

export const GOVERNED_SERVER_DIRS: readonly string[] = [
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'sanctum'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'zoe'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'tms'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'governance'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'rbac'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'dld'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'pricing'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'security'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'valuation'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'ontology'),
];

export const GOVERNED_ALL_DIRS: readonly string[] = [
  path.join(AEGIS_ROOT, '.agents', 'zoe-business-assistants'),
  ...GOVERNED_FRONTEND_DIRS,
  ...GOVERNED_SERVER_DIRS,
];

export function isTestFile(filePath: string): boolean {
  const base = path.basename(filePath);
  return base.includes('.test.') || base.includes('.spec.') || filePath.includes('__tests__');
}

export function isDataOrConstantsFile(filePath: string): boolean {
  const base = path.basename(filePath);
  return base.includes('.constants.') || base.includes('.data.') || base.includes('.config.');
}

export function collectSourceFiles(dirs: readonly string[]): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) out.push(full);
    }
  };
  for (const d of dirs) walk(d);
  return out;
}
