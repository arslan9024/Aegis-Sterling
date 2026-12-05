export interface AegisEngineeringNode {
  readonly id: string;
  readonly name: string;
  readonly firstName: string;
  readonly role: string;
  readonly clientContactAllowed: boolean;
}

export interface SanctumRosterEntry {
  readonly id: string;
  readonly name: string;
  readonly firstName: string;
  readonly tier: 'COO' | 'DIRECTOR' | 'MANAGER';
  readonly roleTitle: string;
}

export const MALE_ENGINEERING_ALLOWLIST: ReadonlySet<string> = new Set([
  'Aegis', 'Sterling', 'Turing', 'Orion', 'Marcus', 'Julian', 'Victor', 'Adrian',
  'Caleb', 'Damian', 'Ethan', 'Felix', 'Gabriel', 'Hector', 'Ivan', 'Jasper',
  'Kieran', 'Liam', 'Mason', 'Nathan', 'Oscar', 'Patrick', 'Quentin', 'Rafael',
  'Sebastian', 'Theodore', 'Ulysses', 'Vincent', 'Wesley', 'Xavier', 'Yusuf', 'Zane',
  'Tariq', 'Omar', 'Karim', 'Hassan', 'Bilal', 'Faisal', 'Rami', 'Sami',
]);

export const AEGIS_CANONICAL_ENGINEERING_ROSTER: readonly AegisEngineeringNode[] = [
  { id: 'AEGIS-ROOT-01', name: 'Aegis Sterling (Root)', firstName: 'Aegis', role: 'RootOrchestrator', clientContactAllowed: false },
  { id: 'AEGIS-ENG-01', name: 'Turing (Compiler & Typecheck)', firstName: 'Turing', role: 'TypecheckGate', clientContactAllowed: false },
  { id: 'AEGIS-ENG-02', name: 'Orion (Git & CI/CD)', firstName: 'Orion', role: 'CiCdController', clientContactAllowed: false },
  { id: 'AEGIS-ENG-03', name: 'Marcus (Security & RBAC)', firstName: 'Marcus', role: 'SecurityAuditor', clientContactAllowed: false },
  { id: 'AEGIS-ENG-04', name: 'Victor (Database & Prisma)', firstName: 'Victor', role: 'PersistenceArchitect', clientContactAllowed: false },
  { id: 'AEGIS-ENG-05', name: 'Tariq (WhatsApp & NID Mesh)', firstName: 'Tariq', role: 'MessagingEngineer', clientContactAllowed: false },
  { id: 'AEGIS-ENG-06', name: 'Karim (Frontend & Bundle)', firstName: 'Karim', role: 'FrontendArchitect', clientContactAllowed: false },
];

export function validateTeamSeparation(
  sanctum: readonly SanctumRosterEntry[],
  aegis: readonly AegisEngineeringNode[],
): { readonly valid: boolean; readonly errors: string[] } {
  const errors: string[] = [];

  if (sanctum.length !== 121) {
    errors.push(`Sanctum roster must have exactly 121 employees, got ${sanctum.length}`);
  }
  const coo = sanctum.filter(e => e.tier === 'COO').length;
  const dir = sanctum.filter(e => e.tier === 'DIRECTOR').length;
  const mgr = sanctum.filter(e => e.tier === 'MANAGER').length;
  if (coo !== 1 || dir !== 12 || mgr !== 108) {
    errors.push(`Sanctum structure must be 1/12/108, got ${coo}/${dir}/${mgr}`);
  }

  const sanctumIds = new Set(sanctum.map(e => e.id));
  const sanctumNames = new Set(sanctum.map(e => e.firstName.toLowerCase()));

  for (const node of aegis) {
    if (!MALE_ENGINEERING_ALLOWLIST.has(node.firstName)) {
      errors.push(`AEGIS node ${node.id} has non-male/non-allowlisted firstName: ${node.firstName}`);
    }
    if (node.clientContactAllowed) {
      errors.push(`AEGIS node ${node.id} must not have clientContactAllowed=true`);
    }
    if (sanctumIds.has(node.id)) {
      errors.push(`ID collision between Sanctum and AEGIS: ${node.id}`);
    }
    if (sanctumNames.has(node.firstName.toLowerCase())) {
      errors.push(`First-name collision between Sanctum and AEGIS: ${node.firstName}`);
    }
  }

  return { valid: errors.length === 0, errors };
}
