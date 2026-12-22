/**
 * delegationMesh.rule.ts — Bidirectional AEGIS Delegation Mesh Rule
 *
 * Allows @AegisSterling, Daily Chore Team Leaders, Directors, and Subagents
 * to delegate and escalate tasks to each other while enforcing:
 *   1. No circular ping-pong loops (max delegation depth + visited-agent check)
 *   2. Single accountable owner (TURING-SUPERVISOR-CHAIN-019)
 *   3. Strict team separation (AEG-058: AEGIS Engineering vs Zoe Business Assistants)
 */

export type DelegationRole =
  | 'ROOT_ORCHESTRATOR'
  | 'TEAM_LEADER'
  | 'DIRECTOR'
  | 'SUBAGENT';

export type DelegationPool = 'AEGIS_ENGINEERING' | 'ZOE_BUSINESS';

export interface DelegationActor {
  readonly handle: string;
  readonly role: DelegationRole;
  readonly pool: DelegationPool;
}

export interface DelegationRequest {
  readonly from: DelegationActor;
  readonly to: DelegationActor;
  readonly taskId: string;
  readonly reason: string;
  readonly chain: readonly string[];
  readonly maxDepth?: number;
}

export interface DelegationResult {
  readonly ok: boolean;
  readonly status: 'APPROVED' | 'REJECTED_LOOP' | 'REJECTED_DEPTH' | 'REJECTED_POOL_BOUNDARY' | 'REJECTED_EMPTY_REASON';
  readonly accountableOwner: string;
  readonly error?: string;
}

export const DEFAULT_MAX_DELEGATION_DEPTH = 4;

export function validateDelegation(req: DelegationRequest): DelegationResult {
  const maxDepth = req.maxDepth ?? DEFAULT_MAX_DELEGATION_DEPTH;

  if (!req.reason.trim()) {
    return {
      ok: false,
      status: 'REJECTED_EMPTY_REASON',
      accountableOwner: req.from.handle,
      error: 'Delegation requires a non-empty handoff reason.',
    };
  }

  if (req.from.pool !== req.to.pool) {
    return {
      ok: false,
      status: 'REJECTED_POOL_BOUNDARY',
      accountableOwner: req.from.handle,
      error: `AEG-058 boundary violation: cannot delegate across ${req.from.pool} -> ${req.to.pool}.`,
    };
  }

  if (req.chain.includes(req.to.handle) || req.from.handle === req.to.handle) {
    return {
      ok: false,
      status: 'REJECTED_LOOP',
      accountableOwner: req.from.handle,
      error: `Circular delegation detected for ${req.to.handle}.`,
    };
  }

  if (req.chain.length >= maxDepth) {
    return {
      ok: false,
      status: 'REJECTED_DEPTH',
      accountableOwner: req.from.handle,
      error: `Delegation depth ${req.chain.length} reached maxDepth=${maxDepth}.`,
    };
  }

  return {
    ok: true,
    status: 'APPROVED',
    accountableOwner: req.to.handle,
  };
}
