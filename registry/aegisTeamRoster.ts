/**
 * aegisTeamRoster.ts — Unified 12 Directors + 108 Subagents roster helpers.
 */

import { AEGIS_DIRECTORS } from './aegisDirectors.ts';
import { AEGIS_DAILY_GOAL_LEADERS, AEGIS_GOAL_LEADERS } from './aegisGoalLeaders.ts';
import { AEGIS_SUBAGENTS } from './aegisSubagents.ts';
import type {
  AegisDirectorSpec,
  AegisGoal,
  AegisGoalLeaderSpec,
  AegisSubagentSpec,
  AegisTeamRosterSummary,
  AegisToolPermission,
} from './aegisTeamTypes.ts';

export { AEGIS_DAILY_GOAL_LEADERS, AEGIS_DIRECTORS, AEGIS_GOAL_LEADERS, AEGIS_SUBAGENTS };

/** Pre-computed O(1) lookup indexes (Point 216). */
export const GOAL_LEADER_BY_GOAL: ReadonlyMap<AegisGoal, AegisGoalLeaderSpec> = new Map(
  AEGIS_GOAL_LEADERS.map(g => [g.goal, g])
);

export function getGoalLeaderForDirector(directorId: string): AegisGoalLeaderSpec | undefined {
  return AEGIS_GOAL_LEADERS.find(g => g.directorIds.includes(directorId));
}
export const DIRECTOR_BY_ID: ReadonlyMap<string, AegisDirectorSpec> = new Map(
  AEGIS_DIRECTORS.map(d => [d.id, d])
);

export const SUBAGENT_BY_NAME: ReadonlyMap<string, AegisSubagentSpec> = new Map(
  AEGIS_SUBAGENTS.map(s => [s.name.toLowerCase(), s])
);

const DOMAIN_SYNONYMS: Readonly<Record<string, string[]>> = {
  'aegis-dir-01': ['architecture', 'orchestration', 'dag', 'mesh', 'aeg-'],
  'aegis-dir-02': ['typescript', 'typecheck', 'tsc', 'dto', 'type', 'ts'],
  'aegis-dir-03': ['testing', 'vitest', 'test', 'flaky', 'qa', 'coverage'],
  'aegis-dir-04': ['security', 'auth', 'rbac', 'secrets', 'ejari', 'aeg-051'],
  'aegis-dir-05': ['dedup', 'optimization', 'performance', 'dead-code', 'root'],
  'aegis-dir-06': ['12-way', '350', 'modular', 'wilkes', 'aeg-042', 'split'],
  'aegis-dir-07': ['backend', 'prisma', 'schema', 'postgres', 'express', 'api'],
  'aegis-dir-08': ['frontend', 'react', 'redux', 'ui', 'css', 'rtl', 'aeg-056'],
  'aegis-dir-09': ['next.js', 'nextjs', 'web', 'seo', 'ssr', 'portal'],
  'aegis-dir-10': ['mobile', 'expo', 'react native', 'ios', 'android'],
  'aegis-dir-11': ['knowledge', 'learning', 'memory', 'handover', 'docs'],
  'aegis-dir-12': ['sync', 'git', 'ci', 'whatsapp', 'hardware', 'ports'],
};

export function getSubagentsForDirector(directorId: string): AegisSubagentSpec[] {
  return AEGIS_SUBAGENTS.filter(sub => sub.directorId === directorId);
}

export function getDirectorByDomain(domain: string): AegisDirectorSpec | undefined {
  const q = domain.toLowerCase();
  const direct = AEGIS_DIRECTORS.find(d => d.domain.toLowerCase().includes(q));
  if (direct) return direct;
  for (const [dirId, keywords] of Object.entries(DOMAIN_SYNONYMS)) {
    if (keywords.some(kw => q.includes(kw))) {
      return DIRECTOR_BY_ID.get(dirId);
    }
  }
  return undefined;
}

export function getSubagentByName(name: string): AegisSubagentSpec | undefined {
  const normalized = name.startsWith('@') ? name.toLowerCase() : `@${name.toLowerCase()}`;
  return SUBAGENT_BY_NAME.get(normalized);
}

export function getSubagentsBySkill(skill: string): AegisSubagentSpec[] {
  return AEGIS_SUBAGENTS.filter(sub => sub.skills.includes(skill));
}

export function getAgentsByTool(tool: AegisToolPermission): Array<AegisDirectorSpec | AegisSubagentSpec> {
  return [...AEGIS_DIRECTORS, ...AEGIS_SUBAGENTS].filter(agent => agent.tools.includes(tool));
}

export function routeTaskToAegisAgent(query: string): {
  director: AegisDirectorSpec;
  subagents: AegisSubagentSpec[];
  matchedBy: 'domain-keyword' | 'fallback-architect';
} {
  const matched = getDirectorByDomain(query);
  const director = matched ?? AEGIS_DIRECTORS[0];
  return {
    director,
    subagents: getSubagentsForDirector(director.id).slice(0, 3),
    matchedBy: matched ? 'domain-keyword' : 'fallback-architect',
  };
}

export function getAegisTeamReadiness(): {
  ready: boolean;
  directorsWithModelTier: number;
  totalDirectors: number;
  totalSubagents: number;
  missingModelTiers: string[];
} {
  const missingModelTiers = AEGIS_DIRECTORS.filter(d => !d.modelTier).map(d => d.id);
  return {
    ready:
      missingModelTiers.length === 0 &&
      AEGIS_DIRECTORS.length === 12 &&
      AEGIS_SUBAGENTS.length === 108,
    directorsWithModelTier: AEGIS_DIRECTORS.length - missingModelTiers.length,
    totalDirectors: AEGIS_DIRECTORS.length,
    totalSubagents: AEGIS_SUBAGENTS.length,
    missingModelTiers,
  };
}

export function getAegisTeamSummary(): AegisTeamRosterSummary {
  return {
    directorsCount: AEGIS_DIRECTORS.length,
    subagentsCount: AEGIS_SUBAGENTS.length,
    totalAegisTeam: AEGIS_DIRECTORS.length + AEGIS_SUBAGENTS.length,
    departments: AEGIS_DIRECTORS.map(d => ({
      departmentId: d.departmentId,
      director: d.name,
      domain: d.domain,
      subagentsCount: getSubagentsForDirector(d.id).length,
    })),
  };
}
