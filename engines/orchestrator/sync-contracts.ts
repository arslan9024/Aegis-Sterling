#!/usr/bin/env node
/**
 * sync-contracts.ts — Canonical Cross-Repo Contract & Port Parity Guard (AEG-044 / AEG-045)
 * Usage:
 *   node Aegis-Sterling/engines/orchestrator/sync-contracts.ts          # sync from Server -> all repos
 *   node Aegis-Sterling/engines/orchestrator/sync-contracts.ts --check  # verify byte-identical SHA-256 parity
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE_ROOT = path.resolve(__dirname, '..', '..', '..');
const SOURCE_REPO = 'White-Caves-Server';
const TARGET_REPOS = ['White-Caves-Frontend', 'White-Caves-Web', 'White-Caves-Mobile'] as const;

const CONTRACT_PAIRS: ReadonlyArray<{ readonly sourceRel: string; readonly targets: ReadonlyArray<{ readonly repo: string; readonly rel: string }> }> = [
  {
    sourceRel: 'shared/contracts/openapi.json',
    targets: [
      ...TARGET_REPOS.map((repo) => ({ repo, rel: 'shared/contracts/openapi.json' })),
      { repo: 'Aegis-Sterling', rel: 'shared/contracts/openapi.json' },
    ],
  },
  {
    sourceRel: 'ports.manifest.json',
    targets: [
      ...TARGET_REPOS.map((repo) => ({ repo, rel: 'ports.manifest.json' })),
      { repo: 'White-Caves-Mobile', rel: 'shared/contracts/ports.manifest.json' },
    ],
  },
];

function sha256File(filePath: string): string {
  const normalized = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
  return createHash('sha256').update(normalized, 'utf8').digest('hex');
}

export function runContractSync(checkOnly: boolean): { ok: boolean; drifted: string[]; synced: string[] } {
  const drifted: string[] = [];
  const synced: string[] = [];

  for (const pair of CONTRACT_PAIRS) {
    const srcPath = path.join(WORKSPACE_ROOT, SOURCE_REPO, pair.sourceRel);
    if (!fs.existsSync(srcPath)) {
      throw new Error(`Canonical contract source missing: ${srcPath}`);
    }
    const srcHash = sha256File(srcPath);

    for (const target of pair.targets) {
      const destPath = path.join(WORKSPACE_ROOT, target.repo, target.rel);
      const label = `${target.repo}/${target.rel}`;
      const exists = fs.existsSync(destPath);
      const destHash = exists ? sha256File(destPath) : null;

      if (destHash !== srcHash) {
        if (checkOnly) {
          drifted.push(label);
        } else {
          fs.mkdirSync(path.dirname(destPath), { recursive: true });
          fs.copyFileSync(srcPath, destPath);
          synced.push(label);
        }
      }
    }
  }

  return { ok: drifted.length === 0, drifted, synced };
}

const isCheckMode = process.argv.includes('--check');
const result = runContractSync(isCheckMode);

if (isCheckMode) {
  if (!result.ok) {
    console.error(`❌ [AEG-044] Contract drift detected in: ${result.drifted.join(', ')}`);
    process.exit(1);
  }
  console.log('✅ [AEG-044/045] All cross-repo OpenAPI & ports.manifest.json contracts are byte-identical.');
} else {
  console.log(
    result.synced.length === 0
      ? '✅ [AEG-044/045] Already in sync across all 4 repos.'
      : `✅ [AEG-044/045] Synced ${result.synced.length} file(s): ${result.synced.join(', ')}`
  );
}
