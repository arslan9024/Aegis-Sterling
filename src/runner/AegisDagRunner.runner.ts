/**
 * src/runner/AegisDagRunner.runner.ts — AEGIS V6.0 Parallel DAG Multi-Repo Runner (Stateful OOP)
 * Self-healing PID lock recovery, topological dependency execution, and concurrent gate dispatch.
 */

import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { promisify } from 'node:util';
import { parseTscOutput, groupErrorsByRootCause, type GroupedRootCauseError } from './dedupeTsErrors.fp.ts';

const execAsync = promisify(exec);

export interface RepoTaskResult {
  readonly repo: string;
  readonly command: string;
  readonly durationMs: number;
  readonly success: boolean;
  readonly exitCode: number;
  readonly stdout: string;
  readonly stderr: string;
  readonly groupedErrors?: readonly GroupedRootCauseError[];
}

export interface DagExecutionSummary {
  readonly totalTimeMs: number;
  readonly parallelTasksCount: number;
  readonly overallPassed: boolean;
  readonly results: readonly RepoTaskResult[];
}

export class AegisDagRunner {
  private readonly rootDir: string;
  private readonly lockFilePath: string;

  constructor(rootDir: string = path.resolve(process.cwd(), '..')) {
    this.rootDir = rootDir;
    this.lockFilePath = path.join(rootDir, 'Aegis-Sterling', 'ouroboros.lock');
  }

  /**
   * Auto-recovers stale ouroboros.lock by checking process PID liveness.
   */
  public acquireSelfHealingLock(): boolean {
    if (fs.existsSync(this.lockFilePath)) {
      try {
        const content = fs.readFileSync(this.lockFilePath, 'utf8').trim();
        const pid = parseInt(content, 10);
        if (!isNaN(pid)) {
          const isAlive = this.isPidActive(pid);
          if (isAlive) {
            return false; // Active lock held by running process
          }
        }
        // Stale or dead process lock — clear safely
        fs.unlinkSync(this.lockFilePath);
      } catch {
        try { fs.unlinkSync(this.lockFilePath); } catch {}
      }
    }

    try {
      fs.writeFileSync(this.lockFilePath, `${process.pid}\n`, 'utf8');
      return true;
    } catch {
      return false;
    }
  }

  public releaseLock(): void {
    if (fs.existsSync(this.lockFilePath)) {
      try {
        const content = fs.readFileSync(this.lockFilePath, 'utf8').trim();
        if (content === String(process.pid)) {
          fs.unlinkSync(this.lockFilePath);
        }
      } catch {}
    }
  }

  private isPidActive(pid: number): boolean {
    try {
      process.kill(pid, 0);
      return true;
    } catch (err: any) {
      return err.code === 'EPERM'; // Process exists but no permission to signal
    }
  }

  /**
   * Executes a command in a target repo asynchronously.
   */
  public async executeTask(repoName: string, command: string): Promise<RepoTaskResult> {
    const cwd = path.join(this.rootDir, repoName);
    const start = Date.now();
    try {
      const { stdout, stderr } = await execAsync(command, { cwd, maxBuffer: 10 * 1024 * 1024 });
      const durationMs = Date.now() - start;
      return {
        repo: repoName,
        command,
        durationMs,
        success: true,
        exitCode: 0,
        stdout,
        stderr
      };
    } catch (error: any) {
      const durationMs = Date.now() - start;
      const stdout = error.stdout || '';
      const stderr = error.stderr || error.message || '';
      const groupedErrors = groupErrorsByRootCause(parseTscOutput(stdout + '\n' + stderr));
      return {
        repo: repoName,
        command,
        durationMs,
        success: false,
        exitCode: error.code || 1,
        stdout,
        stderr,
        groupedErrors
      };
    }
  }

  /**
   * Runs topological DAG: Step 1: Server check -> Step 2: Parallel settled Frontend & Web checks.
   */
  public async runTopologicalCheck(): Promise<DagExecutionSummary> {
    const overallStart = Date.now();
    const results: RepoTaskResult[] = [];

    // Stage 1: Server Contract Verification
    const serverResult = await this.executeTask('White-Caves-Server', 'npm run typecheck');
    results.push(serverResult);

    // Stage 2: Concurrent Parallel Satellite Checks (Frontend, Web, Aegis)
    const parallelTasks = [
      this.executeTask('White-Caves-Frontend', 'npm run typecheck'),
      this.executeTask('White-Caves-Web', 'npm run typecheck'),
      this.executeTask('Aegis-Sterling', 'npm run typecheck')
    ];

    const settled = await Promise.allSettled(parallelTasks);
    for (const res of settled) {
      if (res.status === 'fulfilled') {
        results.push(res.value);
      }
    }

    const totalTimeMs = Date.now() - overallStart;
    const overallPassed = results.every(r => r.success);

    return {
      totalTimeMs,
      parallelTasksCount: parallelTasks.length,
      overallPassed,
      results
    };
  }
}
