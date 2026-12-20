import fs from 'node:fs';
import path from 'node:path';
import { AEGIS_ROOT } from './gateTargets.constants.ts';

export interface LearningLoopEvent {
  readonly timestamp: string;
  readonly lawId: 'AEG-110';
  readonly outcome: 'PASS' | 'FAIL';
  readonly changedFiles: number;
  readonly durationMs: number;
  readonly summary: string;
}

const LEARNING_LOG_PATH = path.join(AEGIS_ROOT, 'knowledge', 'learningEvents.jsonl');

export function recordLearningEvent(event: LearningLoopEvent): void {
  fs.mkdirSync(path.dirname(LEARNING_LOG_PATH), { recursive: true });
  fs.appendFileSync(LEARNING_LOG_PATH, `${JSON.stringify(event)}\n`, 'utf8');
}
