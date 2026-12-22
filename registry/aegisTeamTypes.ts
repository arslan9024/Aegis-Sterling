/**
 * aegisTeamTypes.ts — Typed definitions for the 12 AEGIS Directors & 108 AEGIS Subagents.
 * Strictly separate from Zoe Team / White Caves operational hierarchy.
 */

export type AegisToolPermission = 'read_file' | 'edit_file' | 'write_file' | 'run_command' | 'search_web';
export type AegisModelTier = 'pro' | 'flash' | 'flash_lite' | 'inherit';
export type AegisGoal = 'Build' | 'Debug' | 'Refactor' | 'Maintain';
export type AegisTeamTier = 'Major Goal Team Leader' | 'Daily Goal Team Leader' | 'Director' | 'Manager' | 'Specialist';

export interface AegisDailyGoalLeaderSpec {
  id: string;
  tier: 'Daily Goal Team Leader';
  name: string;
  title: string;
  dailyGoal: string;
  majorGoal: AegisGoal;
  modelTier: 'pro' | 'flash' | 'flash_lite';
  skills: string[];
  tools: AegisToolPermission[];
  scope: string;
}

export interface AegisGoalLeaderSpec {
  id: string;
  goal: AegisGoal;
  name: string;
  title: string;
  modelTier: 'pro' | 'flash' | 'flash_lite';
  skills: string[];
  tools: AegisToolPermission[];
  directorIds: readonly string[];
  scope: string;
  ontology: {
    object: string;
    actor: string;
    action: string;
  };
  law: string;
  doneCriteria: readonly string[];
}

export interface AegisDirectorSpec {
  id: string;
  departmentId: number;
  departmentSlug: string;
  domain: string;
  name: string;
  title: string;
  modelTier?: AegisModelTier;
  skills: string[];
  tools: AegisToolPermission[];
  scope: string;
  modelTier: 'pro' | 'flash' | 'flash_lite';
  ontology: {
    object: string;
    actor: string;
    action: string;
  };
  law: string;
  doneCriteria: readonly string[];
}

export interface AegisSubagentSpec {
  id: string;
  directorId: string;
  departmentId: number;
  nodeNumber: number;
  name: string;
  role: string;
  skills: string[];
  tools: AegisToolPermission[];
  scope: string;
  modelTier: 'pro' | 'flash' | 'flash_lite';
  ontology: {
    object: string;
    actor: string;
    action: string;
  };
  law: string;
  doneCriteria: readonly string[];
}

export interface AegisTeamRosterSummary {
  directorsCount: number;
  subagentsCount: number;
  totalAegisTeam: number;
  departments: Array<{
    departmentId: number;
    director: string;
    domain: string;
    subagentsCount: number;
  }>;
}
