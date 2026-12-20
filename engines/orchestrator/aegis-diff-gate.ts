import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { MONOREPO_ROOT } from './gateTargets.constants.ts';
import { recordLearningEvent } from './learningCapture.fp.ts';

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

try {
  execFileSync('npm', ['run', 'aegis:gates'], {
    cwd: MONOREPO_ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  const elapsedMs = Date.now() - started;
  recordLearningEvent({
    timestamp: new Date().toISOString(),
    lawId: 'AEG-110',
    outcome: 'PASS',
    changedFiles: totalChanged,
    durationMs: elapsedMs,
    summary: `All 14 AEGIS gates passed across ${REPOS.length} repos`,
  });
  console.log(
    `[AEG-102/110 Diff & Learning Gate] PASS: ${totalChanged} changed file(s) across ${REPOS.length} repos verified in ${elapsedMs}ms (recorded to knowledge/learningEvents.jsonl).`,
  );
} catch (error) {
  const elapsedMs = Date.now() - started;
  const message = error instanceof Error ? error.message : String(error);
  recordLearningEvent({
    timestamp: new Date().toISOString(),
    lawId: 'AEG-110',
    outcome: 'FAIL',
    changedFiles: totalChanged,
    durationMs: elapsedMs,
    summary: `Gate failure captured: ${message.slice(0, 200)}`,
  });
  console.error('[AEG-110 Self-Learning] Failure signature recorded to knowledge/learningEvents.jsonl. Run "npm run aegis:fix" to self-heal.');
  process.exit(1);
}
