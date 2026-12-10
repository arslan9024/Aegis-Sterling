#!/usr/bin/env node
/**
 * aegis-blast-test.ts — AEGIS V7.0 Blast-Radius Runtime Test Runner
 * Maps git-changed files to matching .test.ts(x) files and runs targeted vitest suites.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const TEST_REPOS = ['White-Caves-Frontend', 'White-Caves-Server', 'White-Caves-Web', 'Aegis-Sterling'];

function findImpactedTests(repoRoot: string): string[] {
  try {
    const out = execFileSync('git', ['status', '--porcelain'], { cwd: repoRoot, encoding: 'utf8' });
    const tests = new Set<string>();
    for (const line of out.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const rel = line.slice(3).trim();
      if (!/\.(ts|tsx)$/.test(rel)) continue;
      if (/\.(test|spec)\.ts(x)?$/.test(rel) && fs.existsSync(path.join(repoRoot, rel))) {
        tests.add(rel);
        continue;
      }
      const base = rel.replace(/\.(ts|tsx)$/, '');
      for (const ext of ['.test.ts', '.test.tsx', '.spec.ts']) {
        const candidate = `${base}${ext}`;
        if (fs.existsSync(path.join(repoRoot, candidate))) {
          tests.add(candidate);
        }
      }
    }
    return [...tests];
  } catch {
    return [];
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = process.cwd();
  let totalTests = 0;

  for (const repo of TEST_REPOS) {
    const repoRoot = path.join(root, repo);
    if (!fs.existsSync(repoRoot)) continue;
    const impacted = findImpactedTests(repoRoot);
    if (impacted.length === 0) continue;

    totalTests += impacted.length;
    console.log(`🎯 [aegis:blast] ${repo}: running ${impacted.length} impacted test file(s)...`);
    execFileSync('npx', ['vitest', 'run', ...impacted], {
      cwd: repoRoot,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    });
  }

  if (totalTests === 0) {
    console.log('✅ [aegis:blast] 0 impacted test files in current diff.');
  } else {
    console.log(`✅ [aegis:blast] Passed ${totalTests} impacted test file(s).`);
  }
}
