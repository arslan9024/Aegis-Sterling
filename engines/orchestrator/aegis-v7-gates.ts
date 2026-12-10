#!/usr/bin/env node
/**
 * aegis-v7-gates.ts — AEGIS V7.0 Extended Engineering Gates
 * Enforces:
 *   1. Zero-any / @ts-ignore Diff Gate (#73)
 *   2. Zero inline style={{}} / <style> in .tsx (AEG-056 / #45)
 *   3. Zero raw console.log() in Frontend/Web/Mobile src/ (#131)
 *   4. Centralized Secrets Vault check — no .env outside secrets/ (#34)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPOS = ['White-Caves-Frontend', 'White-Caves-Server', 'White-Caves-Web', 'White-Caves-Mobile', 'Aegis-Sterling'];
const CLIENT_REPOS = new Set(['White-Caves-Frontend', 'White-Caves-Web', 'White-Caves-Mobile']);

interface V7Violation {
  rule: string;
  repo: string;
  file: string;
  message: string;
}

function getChangedFiles(repoRoot: string): string[] {
  try {
    const out = execFileSync('git', ['status', '--porcelain'], { cwd: repoRoot, encoding: 'utf8' });
    return out
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean)
      .map(l => l.slice(3).trim());
  } catch {
    return [];
  }
}

export function runV7Gates(monorepoRoot: string): V7Violation[] {
  const violations: V7Violation[] = [];

  for (const repo of REPOS) {
    const repoRoot = path.join(monorepoRoot, repo);
    if (!fs.existsSync(repoRoot)) continue;

    for (const rel of getChangedFiles(repoRoot)) {
      if (rel === '.env' || rel.endsWith('/.env') || rel.endsWith('\\.env')) {
        violations.push({
          rule: 'TURING-CENTRAL-SECRETS-018',
          repo,
          file: rel,
          message: '.env files must live exclusively in White-Caves/secrets/.',
        });
        continue;
      }

      if (!/\.(ts|tsx)$/.test(rel) || /\.(test|spec|d)\.ts(x)?$/.test(rel)) continue;
      if (rel.endsWith('aegis-v7-gates.ts')) continue;
      const abs = path.join(repoRoot, rel);
      if (!fs.existsSync(abs)) continue;
      const content = fs.readFileSync(abs, 'utf8');

      if (/@ts-ignore|@ts-nocheck|:\s*any\b/.test(content)) {
        violations.push({
          rule: 'AEG-047-ZERO-ANY',
          repo,
          file: rel,
          message: 'Unsafe `any`, `@ts-ignore`, or `@ts-nocheck` detected.',
        });
      }

      if (rel.endsWith('.tsx') && (/style=\{\{/.test(content) || /<style[\s>]/.test(content))) {
        violations.push({
          rule: 'AEG-056-INLINE-STYLE',
          repo,
          file: rel,
          message: 'Inline style={{}} or <style> is banned in .tsx components.',
        });
      }

      if (CLIENT_REPOS.has(repo) && rel.startsWith('src/') && /\bconsole\.log\s*\(/.test(content)) {
        violations.push({
          rule: 'AEG-V7-NO-CONSOLE-LOG',
          repo,
          file: rel,
          message: 'Raw console.log() is banned in client src/ bundles.',
        });
      }
    }
  }

  return violations;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const violations = runV7Gates(process.cwd());
  if (violations.length === 0) {
    console.log('✅ [AEGIS V7 Gates] 0 violations (Zero-Any, AEG-056 Inline-Style, No-Console-Log, Secrets-Vault)');
  } else {
    for (const v of violations) {
      console.error(`❌ [${v.rule}] ${v.repo}/${v.file}: ${v.message}`);
    }
    process.exitCode = 1;
  }
}
