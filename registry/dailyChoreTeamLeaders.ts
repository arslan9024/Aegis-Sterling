/**
 * dailyChoreTeamLeaders.ts — Separate Daily Chores Team Leaders under @AegisSterling.
 * Strictly separate from the 12 AEGIS Engineering Directors (1-12-108 core).
 */

export interface DailyChoreTeamLeader {
  readonly id: string;
  readonly tier: 'Daily Goal Team Leader';
  readonly majorGoal: 'Build' | 'Debug' | 'Refactor' | 'Maintain';
  readonly dailyGoal: string;
  readonly name: string;
  readonly fullName: string;
  readonly anchor: 'ZOE_AI_EMPLOYEES' | 'ARSLAN_HUMAN_HQ' | 'AEGIS_DAILY_OPS';
  readonly scope: string;
  readonly canDelegateToDirectors: boolean;
  readonly dailyChores: readonly string[];
  readonly teamMembers: readonly { readonly handle: string; readonly role: string }[];
}

export const DAILY_CHORE_TEAM_LEADERS: readonly DailyChoreTeamLeader[] = [
  {
    id: 'chore-lead-lamport',
    tier: 'Daily Goal Team Leader',
    majorGoal: 'Refactor',
    dailyGoal: 'Keep Zoe Team, AICC-Sanctum, and cross-repo state synchronized with zero drift.',
    name: '@Lamport',
    fullName: 'Leslie Lamport',
    anchor: 'ZOE_AI_EMPLOYEES',
    scope: 'Zoe Team & AICC-Sanctum (AI employees) daily synchronization and parity.',
    canDelegateToDirectors: true,
    dailyChores: [
      'Sync sanctumRoster.names.json, zoe-business-assistants, and aiccHierarchy across Server, Frontend, Web, and Aegis-Sterling.',
      'Run check-roster-separation.ts and check-rup-triad-boundary.ts to verify AI employee boundaries.',
      'Audit AICC-Sanctum UI and backend parity for any drift.',
    ],
    teamMembers: [
      { handle: '@Lynch', role: 'Distributed Consensus Auditor' },
      { handle: '@Fischer', role: 'Async Agreement Verifier' },
      { handle: '@Paterson', role: 'Cross-Repo State Synchronizer' },
      { handle: '@Liskov-B', role: 'Replication & Contract Lead' },
      { handle: '@Brewer', role: 'Consistency & Partition Lead' },
      { handle: '@Gilbert', role: 'Sync Guarantee Verifier' },
      { handle: '@Chandy', role: 'Global Snapshot & Audit Lead' },
      { handle: '@Misra', role: 'Distributed Invariant Lead' },
      { handle: '@Mattern', role: 'Vector Clock & Ordering Lead' },
    ],
  },
  {
    id: 'chore-lead-david',
    tier: 'Daily Goal Team Leader',
    majorGoal: 'Build',
    dailyGoal: 'Maintain 13-floor White Caves HQ, human RBAC, and /careers parity across all apps.',
    name: '@David',
    fullName: 'David Parnas',
    anchor: 'ARSLAN_HUMAN_HQ',
    scope: 'White Caves HQ 13-floor physical building, human employees, and non-AI-employee departmental operations.',
    canDelegateToDirectors: true,
    dailyChores: [
      'Audit all 13 physical HQ floors (@Brooks through @Sedgewick) and human department assignments.',
      'Verify human employee (TEAM_LEADER / EMPLOYEE) CRUD, RBAC permissions, and /careers parity across Server, Frontend, and Web.',
      'Run aegis:gates and typecheck on White Caves HQ modules.',
    ],
    teamMembers: [
      { handle: '@Brooks', role: 'HQ Floor 1 Lead' },
      { handle: '@Boehm', role: 'HQ Floor 2 Lead' },
      { handle: '@Meyer', role: 'HQ Floor 3 Lead' },
      { handle: '@Gamma', role: 'HQ Floor 4 Lead' },
      { handle: '@Fowler', role: 'HQ Floor 5 Lead' },
      { handle: '@Beck-K', role: 'HQ Floor 6 Lead' },
      { handle: '@Martin', role: 'HQ Floor 7 Lead' },
      { handle: '@Feathers', role: 'HQ Floor 8 Lead' },
      { handle: '@Evans', role: 'HQ Floor 9 Lead' },
      { handle: '@Hoare', role: 'HQ Floor 10 Lead' },
      { handle: '@Wirth', role: 'HQ Floor 11 Lead' },
      { handle: '@Tarjan', role: 'HQ Floor 12 Lead' },
      { handle: '@Sedgewick', role: 'HQ Floor 13 Lead' },
    ],
  },
  {
    id: 'chore-lead-kay',
    tier: 'Daily Goal Team Leader',
    majorGoal: 'Build',
    dailyGoal: 'Enforce 12-Way UI separation, zero inline styles, and Frontend typecheck.',
    name: '@Kay',
    fullName: 'Alan Kay',
    anchor: 'AEGIS_DAILY_OPS',
    scope: 'Daily Frontend UI, design-system, and component hygiene chores.',
    canDelegateToDirectors: true,
    dailyChores: [
      'Audit React components for 12-Way separation and zero inline styles.',
      'Verify Frontend typecheck and UI parity.',
    ],
    teamMembers: [],
  },
  {
    id: 'chore-lead-kahn',
    tier: 'Daily Goal Team Leader',
    majorGoal: 'Debug',
    dailyGoal: 'Verify API contract parity, endpoint health, and gateway timeouts.',
    name: '@Kahn',
    fullName: 'Bob Kahn',
    anchor: 'AEGIS_DAILY_OPS',
    scope: 'Daily API, gateway, and cross-service connectivity chores.',
    canDelegateToDirectors: true,
    dailyChores: [
      'Verify API contract parity and endpoint health across Server and Frontend.',
      'Check external gateway timeouts and idempotency.',
    ],
    teamMembers: [],
  },
  {
    id: 'chore-lead-hinton',
    tier: 'Daily Goal Team Leader',
    majorGoal: 'Maintain',
    dailyGoal: 'Persist daily scan findings, ADRs, and AI/ML knowledge-base consistency.',
    name: '@Hinton',
    fullName: 'Geoffrey Hinton',
    anchor: 'AEGIS_DAILY_OPS',
    scope: 'Daily AI/ML, knowledge persistence, and pattern-learning chores.',
    canDelegateToDirectors: true,
    dailyChores: [
      'Persist scan findings and architectural decision records.',
      'Audit AI/ML prompt and knowledge-base consistency.',
    ],
    teamMembers: [],
  },
  {
    id: 'chore-lead-orion',
    tier: 'Daily Goal Team Leader',
    majorGoal: 'Maintain',
    dailyGoal: 'Keep dev servers, Cloudflare tunnels, CI/CD pipelines, and aegis:gates green.',
    name: '@Orion',
    fullName: 'Orion (DevOps Team Leader)',
    anchor: 'AEGIS_DAILY_OPS',
    scope: 'Daily DevOps, server/tunnel orchestration, CI/CD pipelines, and release-gate chores (collaborating with @Gwynne on Git Ops).',
    canDelegateToDirectors: true,
    dailyChores: [
      'Manage dev servers, Cloudflare tunnels, and CI/CD pipelines.',
      'Run daily aegis:gates and report any regressions.',
    ],
    teamMembers: ['@Gwynne'],
  },
  {
    id: 'chore-lead-gwynne',
    tier: 'Daily Goal Team Leader',
    majorGoal: 'Maintain',
    dailyGoal: 'Enforce clean conventional commits, branch hygiene, and session-end push to main.',
    name: '@Gwynne',
    fullName: 'Gwynne (Git Ops Team Leader)',
    anchor: 'AEGIS_DAILY_OPS',
    scope: 'Daily Git Ops, conventional commits, branch hygiene, PRs, and main-branch synchronization (collaborating with @Orion on DevOps).',
    canDelegateToDirectors: true,
    dailyChores: [
      'Audit branch status, conventional commits, and clean main-branch merges.',
      'Coordinate with @Orion on release tags and deployment readiness.',
    ],
    teamMembers: ['@Orion'],
  },
  {
    id: 'chore-lead-kent',
    tier: 'Daily Goal Team Leader',
    majorGoal: 'Debug',
    dailyGoal: 'Eliminate silent catches, harden error boundaries, and enforce Given/When/Then tests.',
    name: '@Kent',
    fullName: 'Kent Beck',
    anchor: 'AEGIS_DAILY_OPS',
    scope: 'Daily error handling, resilience, and fault-boundary chores (collaborating with @Beck on unit testing).',
    canDelegateToDirectors: true,
    dailyChores: [
      'Audit silent catches, unhandled promise rejections, and error-boundary coverage across Server and Frontend.',
      'Collaborate with @Beck (Testing/Vitest) to enforce Smalltalk/xUnit-style Given / When / Then structure on every error-path and unit test.',
    ],
    teamMembers: [],
  },
];
