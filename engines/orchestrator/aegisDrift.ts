/**
 * AEGIS 4-Repo Drift Checker & Pure *.fp.ts Zero-I/O Import Guard (Fixes 98-99)
 */
import fs from 'node:fs';
import path from 'node:path';

const FORBIDDEN_IO_IMPORTS = ['node:fs', 'fs', 'node:http', 'http', 'node:https', 'https', 'axios', 'express'];

export function checkFpZeroIoImports(filePath: string): string[] {
  if (!filePath.endsWith('.fp.ts')) return [];
  const content = fs.readFileSync(filePath, 'utf8');
  const violations: string[] = [];
  for (const mod of FORBIDDEN_IO_IMPORTS) {
    const re = new RegExp(`from\\s+['"]${mod}['"]`, 'g');
    if (re.test(content)) {
      violations.push(`Forbidden I/O import "${mod}" in pure FP module: ${filePath}`);
    }
  }
  return violations;
}

export function checkFourRepoPresence(monorepoRoot: string): { ok: boolean; missing: string[] } {
  const repos = ['White-Caves-Server', 'White-Caves-Web', 'White-Caves-Frontend', 'White-Caves-Mobile'];
  const missing = repos.filter((r) => !fs.existsSync(path.join(monorepoRoot, r)));
  return { ok: missing.length === 0, missing };
}
