import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { MONOREPO_ROOT } from './gateTargets.constants.ts';

const REPOS = ['White-Caves-Frontend', 'White-Caves-Server', 'Aegis-Sterling'] as const;

function getChangedFiles(repoDir: string): string[] {
  try {
    const out = execFileSync('git', ['status', '--porcelain'], {
      cwd: repoDir,
      encoding: 'utf8',
    });
    return out
      .split(/\r?\n/)
      .map(line => line.trim().replace(/^[A-Z?]{1,2}\s+/, ''))
      .filter(Boolean);
  } catch {
    return [];
  }
}

const started = Date.now();
let totalChanged = 0;

for (const repo of REPOS) {
  const changed = getChangedFiles(path.join(MONOREPO_ROOT, repo));
  totalChanged += changed.length;
  console.log(`[AEG-102 Diff Gate] ${repo}: ${changed.length} changed file(s)`);
}

execFileSync('npm', ['run', 'aegis:gates'], {
  cwd: MONOREPO_ROOT,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

const elapsedMs = Date.now() - started;
console.log(
  `[AEG-102 Diff Gate] PASS: ${totalChanged} changed file(s) across ${REPOS.length} repos verified in ${elapsedMs}ms.`,
);
