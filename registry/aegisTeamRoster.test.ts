import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  AEGIS_DIRECTORS,
  AEGIS_SUBAGENTS,
  getAegisTeamReadiness,
  getAegisTeamSummary,
  getAgentsByTool,
  getDirectorByDomain,
  getSubagentByName,
  getSubagentsBySkill,
  getSubagentsForDirector,
  routeTaskToAegisAgent,
} from './aegisTeamRoster.ts';
import { getEnforcedPatterns, loadLearningLog, recordLearningEntry } from '../knowledge/learningLoop.ts';

describe('AEGIS Team 12 Directors -> 108 Subagents Roster', () => {
  it('defines exactly 12 Directors and 108 Subagents (9 per Director)', () => {
    const summary = getAegisTeamSummary();
    expect(AEGIS_DIRECTORS).toHaveLength(12);
    expect(AEGIS_SUBAGENTS).toHaveLength(108);
    expect(summary.directorsCount).toBe(12);
    expect(summary.subagentsCount).toBe(108);
    expect(summary.totalAegisTeam).toBe(120);

    for (const director of AEGIS_DIRECTORS) {
      expect(getSubagentsForDirector(director.id)).toHaveLength(9);
    }
  });

  it('has 120 unique male CS-great names with no duplicates', () => {
    const allNames = [...AEGIS_DIRECTORS.map(d => d.name), ...AEGIS_SUBAGENTS.map(s => s.name)];
    expect(new Set(allNames).size).toBe(120);
  });

  it('resolves Directors by domain', () => {
    expect(getDirectorByDomain('TypeScript')?.name).toBe('@Hejlsberg');
    expect(getDirectorByDomain('Security')?.name).toBe('@Diffie');
    expect(getDirectorByDomain('Knowledge')?.name).toBe('@Shannon');
  });

  it('persists and retrieves learning loop entries', () => {
    const tmpLog = path.join(os.tmpdir(), `aegis-learning-${Date.now()}.json`);
    recordLearningEntry(
      {
        id: 'learn-001',
        category: 'architecture-decision',
        pattern: 'AEG-042 <350-line limit',
        resolution: 'Split modules into 12-Way single-purpose files',
        enforcedRuleId: 'AEG-042',
      },
      tmpLog
    );
    const log = loadLearningLog(tmpLog);
    expect(log.entries).toHaveLength(1);
    expect(getEnforcedPatterns(tmpLog)).toContain('AEG-042 <350-line limit');
    fs.rmSync(tmpLog, { force: true });
  });

  it('enforces explicit modelTier on all 12 Directors and 120/120 readiness', () => {
    const readiness = getAegisTeamReadiness();
    expect(readiness.ready).toBe(true);
    expect(readiness.directorsWithModelTier).toBe(12);
    expect(readiness.missingModelTiers).toEqual([]);
  });

  it('supports O(1) subagent lookup, skill/tool filtering, and intent routing', () => {
    expect(getSubagentByName('@vonNeumann')?.directorId).toBe('aegis-dir-01');
    expect(getSubagentByName('Milner')?.directorId).toBe('aegis-dir-02');
    expect(getSubagentsBySkill('ts-typecheck-triage').length).toBeGreaterThanOrEqual(9);
    expect(getAgentsByTool('read_file')).toHaveLength(120);

    const prismaRoute = routeTaskToAegisAgent('Fix prisma schema migration');
    expect(prismaRoute.director.id).toBe('aegis-dir-07');
    expect(prismaRoute.matchedBy).toBe('domain-keyword');
    expect(prismaRoute.subagents).toHaveLength(3);

    const fallbackRoute = routeTaskToAegisAgent('unknown general request');
    expect(fallbackRoute.director.id).toBe('aegis-dir-01');
    expect(fallbackRoute.matchedBy).toBe('fallback-architect');
  });
});
