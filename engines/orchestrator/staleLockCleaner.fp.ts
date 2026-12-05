import fs from 'node:fs';
import path from 'node:path';

export interface LockCleanupResult {
  readonly checked: number;
  readonly removed: string[];
  readonly keptLive: string[];
}

export function isPidAlive(pid: number): boolean {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    return code === 'EPERM';
  }
}

export function clearStalePidLockfiles(lockDir: string, pidAliveFn: (pid: number) => boolean = isPidAlive): LockCleanupResult {
  if (!fs.existsSync(lockDir)) {
    return { checked: 0, removed: [], keptLive: [] };
  }
  const entries = fs.readdirSync(lockDir).filter(f => f.endsWith('.lock') || f.endsWith('.pid'));
  const removed: string[] = [];
  const keptLive: string[] = [];

  for (const name of entries) {
    const full = path.join(lockDir, name);
    try {
      const raw = fs.readFileSync(full, 'utf8').trim();
      const pid = Number.parseInt(raw, 10);
      if (!Number.isInteger(pid) || !pidAliveFn(pid)) {
        fs.unlinkSync(full);
        removed.push(name);
      } else {
        keptLive.push(name);
      }
    } catch {
      // Ignore unreadable lockfiles
    }
  }

  return { checked: entries.length, removed, keptLive };
}
