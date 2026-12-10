#!/usr/bin/env node
/**
 * aegis-strict-rules.ts — AEGIS V6.0 Strict Engineering Gates
 * Enforces:
 *   1. Mandatory Test-Pair Rule for new server/services/ and src/hooks/ files
 *   2. AEG-051 Route Classification Enforcement (PUBLIC | INTERNAL | CONFIDENTIAL / X-Data-Classification)
 *   3. TURING-HARDWARE-FAILFAST-020 WhatsApp & Polling AbortError reason + retry-loop guard
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPOS = ['White-Caves-Frontend', 'White-Caves-Server', 'White-Caves-Web', 'White-Caves-Mobile', 'Aegis-Sterling'];

interface RuleViolation {
  rule: string;
  repo: string;
  file: string;
  message: string;
}

function getGitChangedFiles(repoRoot: string): { added: string[]; modified: string[] } {
  try {
    const out = execFileSync('git', ['status', '--porcelain'], { cwd: repoRoot, encoding: 'utf8' });
    const added: string[] = [];
    const modified: string[] = [];
    for (const line of out.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const status = line.slice(0, 2);
      const file = line.slice(3).trim();
      if (status.includes('?') || status.includes('A')) added.push(file);
      else if (status.includes('M') || status.includes('R')) modified.push(file);
    }
    return { added, modified };
  } catch {
    return { added: [], modified: [] };
  }
}

function hasTestPair(repoRoot: string, relFile: string): boolean {
  const base = relFile.replace(/\.(ts|tsx)$/, '');
  return (
    fs.existsSync(path.join(repoRoot, `${base}.test.ts`)) ||
    fs.existsSync(path.join(repoRoot, `${base}.test.tsx`)) ||
    fs.existsSync(path.join(repoRoot, `${base}.spec.ts`))
  );
}

export function runStrictRules(monorepoRoot: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  for (const repo of REPOS) {
    const repoRoot = path.join(monorepoRoot, repo);
    if (!fs.existsSync(repoRoot)) continue;
    const { added, modified } = getGitChangedFiles(repoRoot);
    const allChanged = [...new Set([...added, ...modified])];

    for (const rel of added) {
      if (!/\.(ts|tsx)$/.test(rel) || /\.(test|spec|d)\.ts(x)?$/.test(rel) || rel.endsWith('index.ts')) continue;
      if (rel.startsWith('server/services/') || rel.startsWith('src/hooks/')) {
        if (!hasTestPair(repoRoot, rel)) {
          violations.push({
            rule: 'AEGIS-TEST-PAIR',
            repo,
            file: rel,
            message: 'New service/hook file requires a matching .test.ts(x) file.',
          });
        }
      }
    }

    for (const rel of allChanged) {
      const abs = path.join(repoRoot, rel);
      if (!fs.existsSync(abs) || !/\.(ts|tsx)$/.test(rel) || /\.(test|spec)\./.test(rel)) continue;
      const content = fs.readFileSync(abs, 'utf8');

      if (rel.startsWith('server/routes/') && !/PUBLIC|INTERNAL|CONFIDENTIAL|X-Data-Classification/.test(content)) {
        violations.push({
          rule: 'AEG-051',
          repo,
          file: rel,
          message: 'Route file must declare PUBLIC | INTERNAL | CONFIDENTIAL or X-Data-Classification.',
        });
      }

      if (rel.startsWith('server/services/whatsapp/') && /while\s*\(\s*true\s*\)/.test(content)) {
        violations.push({
          rule: 'TURING-HARDWARE-FAILFAST-020',
          repo,
          file: rel,
          message: 'Unguarded while(true) loop is banned in WhatsApp hardware/session services.',
        });
      }

      if ((rel.startsWith('server/services/whatsapp/') || rel.startsWith('src/hooks/')) && /\.abort\(\s*\)/.test(content)) {
        violations.push({
          rule: 'TURING-HARDWARE-FAILFAST-020',
          repo,
          file: rel,
          message: 'controller.abort() must pass an explicit AbortError reason.',
        });
      }
    }
  }

  return violations;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = process.cwd();
  const violations = runStrictRules(root);
  if (violations.length === 0) {
    console.log('✅ [AEGIS Strict Rules] 0 violations (Test-Pair, AEG-051, TURING-HARDWARE-FAILFAST-020)');
  } else {
    for (const v of violations) {
      console.error(`❌ [${v.rule}] ${v.repo}/${v.file}: ${v.message}`);
    }
    process.exitCode = 1;
  }
}
