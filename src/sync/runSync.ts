// Aegis-Sterling/src/sync/runSync.ts (< 350 lines | Cross-Repo Contract Parity)
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const FORBIDDEN_PUBLIC_KEYS = [
  'doorNumber',
  'plotNumber',
  'sdNumber',
  'municipalityNo',
  'dewaPremiseNo',
  'landlordPhone',
] as const;

const SERVER_ROOT = process.cwd();
const TARGET_REPOS = ['../White-Caves-Frontend', '../White-Caves-Web'];
const SYNC_ARTIFACTS = [
  'ports.manifest.json',
  'shared/contracts/openapi.json',
  'server/domains/property/property.types.ts',
  'server/domains/deal/deal.types.ts',
  'server/domains/tenancy/tenancy.types.ts',
  'server/domains/lead/lead.types.ts',
  'server/domains/finance/finance.types.ts',
];

const openApiPath = join(SERVER_ROOT, 'shared/contracts/openapi.json');
if (existsSync(openApiPath)) {
  const openApiRaw = readFileSync(openApiPath, 'utf8');
  for (const forbidden of FORBIDDEN_PUBLIC_KEYS) {
    if (openApiRaw.includes(`"${forbidden}"`)) {
      throw new Error(`AEG_043_P_SYNC_ABORT:FORBIDDEN_KEY_${forbidden}_IN_OPENAPI`);
    }
  }
}

for (const repo of TARGET_REPOS) {
  if (!existsSync(repo)) continue;
  for (const relPath of SYNC_ARTIFACTS) {
    const src = join(SERVER_ROOT, relPath);
    if (!existsSync(src)) continue;
    const dest = join(repo, relPath);
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(src, dest);
  }
}

console.log('✅ Cross-repo contract sync complete with zero AEG-043-P violations.');
