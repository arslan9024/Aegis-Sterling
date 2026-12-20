import fs from 'node:fs';
import path from 'node:path';

export const AEGIS_ROOT = path.resolve(import.meta.dirname, '..', '..');
export const MONOREPO_ROOT = path.resolve(AEGIS_ROOT, '..');

export const GOVERNED_FRONTEND_DIRS: readonly string[] = [
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'components', 'TopNavbar'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'buyer'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'employee'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'landlord'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'md'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'seller'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'shared'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'portals', 'tenant'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'admin'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'architecture-tree'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'aurora'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'auth'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'captain'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'documents'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'finance'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'henry'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'hr-offers'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'inbox2'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'inbox3'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'journeys'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'leads-dedupe'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'profile'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'server-status'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'viewings'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'whatsapp'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'whatsapp-fleet'),
  path.join(MONOREPO_ROOT, 'White-Caves-Frontend', 'src', 'features', 'zoe'),
];

export const GOVERNED_SERVER_DIRS: readonly string[] = [
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'ai'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'audit'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'auth'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'automation'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'calendar'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'campaign'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'campaigns'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'candidateScoring'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'captain'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'cobroke'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'codeAnalysis'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'compliance'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'contracts'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'daisy'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'deals'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'dld'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'documents'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'finance'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'funnel'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'google'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'governance'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'henry'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'hr'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'import'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'integrations'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'interview'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'inventory'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'leads'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'leadScoring'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'leasing'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'linda'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'mary'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'media'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'mock'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'nadia'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'nid'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'nina'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'ontology'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'orchestrator'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'org'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'plans'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'pricing'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'rbac'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'recommendations'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'sales'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'sanctum'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'scheduler'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'scheduling'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'security'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'sequences'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'sessionVault'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'signature'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'staging'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'sync'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'syndication'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'system'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'templates'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'tenancy'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'tms'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'user'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'valuation'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'viewings'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'whatsapp'),
  path.join(MONOREPO_ROOT, 'White-Caves-Server', 'server', 'services', 'zoe'),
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
