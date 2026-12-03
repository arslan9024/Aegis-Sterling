/**
 * src/context/resolveTaskContext.fp.ts — AEGIS V6.0 JIT Micro-Context Loader (Pure FP)
 * Resolves minimal task context payload with Floor Director, 3-5 relevant rules, and token bounds.
 */

import { MASTER_RULES, type AegisRuleDef } from '../rules/masterRules.fp.ts';

export interface FloorDirector {
  readonly floor: number;
  readonly departmentId: string;
  readonly name: string;
  readonly directorCode: string;
  readonly focusAreas: readonly string[];
}

export const FLOOR_DIRECTORS: readonly FloorDirector[] = Object.freeze([
  { floor: 1, departmentId: 'sales', name: 'Luxury Sales & Brokerage', directorCode: 'DIR-01', focusAreas: ['sales', 'listings', 'brokerage'] },
  { floor: 2, departmentId: 'offplan', name: 'Off-Plan & Developer Relations', directorCode: 'DIR-02', focusAreas: ['offplan', 'launch', 'developers'] },
  { floor: 3, departmentId: 'commercial', name: 'Commercial Real Estate', directorCode: 'DIR-03', focusAreas: ['commercial', 'industrial', 'retail'] },
  { floor: 4, departmentId: 'leasing', name: 'Residential Leasing', directorCode: 'DIR-04', focusAreas: ['leasing', 'tenants', 'rent'] },
  { floor: 5, departmentId: 'asset_mgmt', name: 'Asset Management (DH2)', directorCode: 'DIR-05', focusAreas: ['assets', 'pms', 'maintenance'] },
  { floor: 6, departmentId: 'finance', name: 'Revenue, Accounting & Treasury', directorCode: 'DIR-06', focusAreas: ['finance', 'vat', 'accounting', 'tax'] },
  { floor: 7, departmentId: 'marketing', name: 'Performance Marketing & Brand', directorCode: 'DIR-07', focusAreas: ['marketing', 'campaigns', 'leads'] },
  { floor: 8, departmentId: 'comms', name: 'Corporate Communications & PR', directorCode: 'DIR-08', focusAreas: ['comms', 'pr', 'media'] },
  { floor: 9, departmentId: 'executive', name: 'Executive Governance & Legal', directorCode: 'DIR-09', focusAreas: ['governance', 'executive', 'md'] },
  { floor: 10, departmentId: 'compliance', name: 'RERA, AML & Regulatory', directorCode: 'DIR-10', focusAreas: ['compliance', 'aml', 'kyc', 'rera'] },
  { floor: 11, departmentId: 'conveyancing', name: 'DLD Conveyancing & Contracts', directorCode: 'DIR-11', focusAreas: ['dld', 'ejari', 'conveyancing', 'contracts'] },
  { floor: 12, departmentId: 'intelligence', name: 'Market Intelligence & DevSecOps', directorCode: 'DIR-12', focusAreas: ['dev', 'architecture', 'orchestration', 'security', 'tech'] },
]);

export interface TaskContextQuery {
  readonly targetRepo: string;
  readonly filePaths: readonly string[];
  readonly taskType: 'code' | 'review' | 'test' | 'refactor' | 'audit' | 'pipeline';
  readonly tokenBudget?: number;
}

export interface ResolvedMicroContext {
  readonly activeDirector: FloorDirector;
  readonly applicableRules: readonly AegisRuleDef[];
  readonly targetRepo: string;
  readonly estimatedTokens: number;
  readonly systemPromptSummary: string;
}

export function resolveFloorDirector(query: TaskContextQuery): FloorDirector {
  const queryStr = `${query.targetRepo} ${query.filePaths.join(' ')} ${query.taskType}`.toLowerCase();
  
  if (queryStr.includes('ejari') || queryStr.includes('dld') || queryStr.includes('contract')) {
    return FLOOR_DIRECTORS[10]; // Floor 11: Conveyancing
  }
  if (queryStr.includes('vat') || queryStr.includes('tax') || queryStr.includes('invoice') || queryStr.includes('payment')) {
    return FLOOR_DIRECTORS[5]; // Floor 6: Finance
  }
  if (queryStr.includes('kyc') || queryStr.includes('aml') || queryStr.includes('rera')) {
    return FLOOR_DIRECTORS[9]; // Floor 10: Compliance
  }
  if (queryStr.includes('lead') || queryStr.includes('campaign')) {
    return FLOOR_DIRECTORS[6]; // Floor 7: Marketing
  }
  if (queryStr.includes('tenant') || queryStr.includes('lease')) {
    return FLOOR_DIRECTORS[3]; // Floor 4: Leasing
  }
  // Default to Floor 12: DevSecOps & Architecture for engineering/orchestration tasks
  return FLOOR_DIRECTORS[11];
}

export function selectApplicableRules(query: TaskContextQuery): readonly AegisRuleDef[] {
  const rules: AegisRuleDef[] = [];
  const add = (id: `AEG-${string}`) => {
    const r = MASTER_RULES[id];
    if (r && !rules.some(x => x.ruleId === id)) rules.push(r);
  };

  // Always apply single-purpose limit, hybrid OOP/FP, and atomic typecheck-first rules
  add('AEG-008');
  add('AEG-042');
  add('AEG-046');
  add('AEG-047');

  const text = `${query.targetRepo} ${query.filePaths.join(' ')} ${query.taskType}`.toLowerCase();
  if (query.targetRepo.includes('Frontend') || text.includes('context') || text.includes('.tsx')) {
    add('AEG-003');
    add('AEG-041');
  }
  if (text.includes('codec') || text.includes('property') || text.includes('pms') || text.includes('akoya')) {
    add('AEG-043');
  }
  if (text.includes('secret') || text.includes('tunnel') || text.includes('auth')) {
    add('AEG-016');
    add('AEG-044');
  }
  if (text.includes('boundary') || text.includes('repo') || text.includes('server')) {
    add('AEG-045');
  }

  // Bound to at most 5 rules for token efficiency
  return Object.freeze(rules.slice(0, 5));
}

export function resolveTaskContext(query: TaskContextQuery): ResolvedMicroContext {
  const director = resolveFloorDirector(query);
  const rules = selectApplicableRules(query);
  
  const rulesSummary = rules.map(r => `[${r.ruleId}] ${r.name}: ${r.summary}`).join('\n');
  const summary = `Active Director: Floor ${director.floor} - ${director.name} (${director.directorCode})\nTarget Repo: ${query.targetRepo}\nRules (${rules.length}):\n${rulesSummary}`;
  
  // Lightweight token estimate (approx 4 chars per token)
  const estimatedTokens = Math.ceil(summary.length / 4);

  return Object.freeze({
    activeDirector: director,
    applicableRules: rules,
    targetRepo: query.targetRepo,
    estimatedTokens,
    systemPromptSummary: summary
  });
}
