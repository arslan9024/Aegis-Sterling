/**
 * src/rules/masterRules.fp.ts — AEGIS V6.0 Master Statutory Rules Registry (Pure FP)
 * Canonical definitions for AEG-001 through AEG-050. Zero IO, strictly immutable.
 */

export interface AegisRuleDef {
  readonly ruleId: `AEG-${string}`;
  readonly name: string;
  readonly pillar: 'PROMETHEUS' | 'TURING' | 'PHOENIX' | 'VALKYRIE' | 'APOCALYPSE';
  readonly departmentCode: string;
  readonly summary: string;
  readonly ceilingLines?: number;
}

export const MASTER_RULES: Readonly<Record<`AEG-${string}`, AegisRuleDef>> = Object.freeze({
  'AEG-001': {
    ruleId: 'AEG-001',
    name: 'Unified Executive Authority',
    pillar: 'PROMETHEUS',
    departmentCode: 'WC-EXE',
    summary: 'Single Managing Director apex (MD-01) with sovereign executive bypass.'
  },
  'AEG-002': {
    ruleId: 'AEG-002',
    name: '1-12-108 Bhakti Fractal Matrix',
    pillar: 'PROMETHEUS',
    departmentCode: 'WC-EXE',
    summary: '1 MD -> 12 Directors -> 108 Managers -> 1296 AMs -> 11664 Supervisors (13,081 seats).'
  },
  'AEG-003': {
    ruleId: 'AEG-003',
    name: 'Global React Context Triad',
    pillar: 'PROMETHEUS',
    departmentCode: 'WC-DEV',
    summary: 'Global React Contexts limited strictly to Theme, Language, and Currency. State in RTK.'
  },
  'AEG-008': {
    ruleId: 'AEG-008',
    name: 'Mary Allen Wilkes Single-Purpose Limit',
    pillar: 'PROMETHEUS',
    departmentCode: 'WC-DEV',
    ceilingLines: 350,
    summary: 'Every non-test source file strictly < 350 lines across all active repositories.'
  },
  'AEG-010': {
    ruleId: 'AEG-010',
    name: 'Turing Zero-Waste Execution',
    pillar: 'TURING',
    departmentCode: 'WC-OPS',
    summary: 'Eliminate redundant execution cycles and duplicate prompt emissions.'
  },
  'AEG-015': {
    ruleId: 'AEG-015',
    name: 'PowerShell Terminal Discipline',
    pillar: 'TURING',
    departmentCode: 'WC-DEV',
    summary: 'No broad Get-ChildItem -Recurse, no head (use Select-Object -First N), avoid file locks.'
  },
  'AEG-016': {
    ruleId: 'AEG-016',
    name: 'Zero-Secret Source Code Protection',
    pillar: 'PHOENIX',
    departmentCode: 'WC-SEC',
    summary: 'No plaintext keys, tokens, credentials, or private connection strings in source code.'
  },
  'AEG-018': {
    ruleId: 'AEG-018',
    name: 'Centralized Monorepo Secrets Vault',
    pillar: 'PHOENIX',
    departmentCode: 'WC-SEC',
    summary: 'All env files and private credentials live exclusively in White-Caves/secrets/.'
  },
  'AEG-019': {
    ruleId: 'AEG-019',
    name: 'Top-to-Bottom Supervisor Accountability Chain',
    pillar: 'TURING',
    departmentCode: 'WC-EXE',
    summary: 'Every task group resolves downward through COO Zoe to one accountable Supervisor.'
  },
  'AEG-020': {
    ruleId: 'AEG-020',
    name: 'Hardware Zero-Loop & Confirmed Input Law',
    pillar: 'TURING',
    departmentCode: 'WC-OPS',
    summary: 'Zero blind automated retry loops on external APIs/hardware; accumulate input before execution.'
  },
  'AEG-028': {
    ruleId: 'AEG-028',
    name: 'UAE Statutory VAT & Tax Reserves',
    pillar: 'VALKYRIE',
    departmentCode: 'WC-FIN',
    summary: 'UAE 5% VAT and 9% corporate tax reserve calculation compliance on all financials.'
  },
  'AEG-030': {
    ruleId: 'AEG-030',
    name: 'DLD Ejari Statutory Integration',
    pillar: 'VALKYRIE',
    departmentCode: 'WC-REG',
    summary: 'DLD/Ejari idempotency keys, 1500ms external gov API timeouts, and immutable COMPLETED deals.'
  },
  'AEG-041': {
    ruleId: 'AEG-041',
    name: 'Strict Context Triad Enforcement',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-EXE',
    summary: 'Strictly ThemeContext, LanguageContext, and CurrencyContext only. Custom context banned.'
  },
  'AEG-042': {
    ruleId: 'AEG-042',
    name: 'Single-Purpose Architecture File Ceiling (< 350 lines)',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-EXE',
    ceilingLines: 350,
    summary: 'Every non-test file strictly < 350 lines across 12-Way separated modules.'
  },
  'AEG-043': {
    ruleId: 'AEG-043',
    name: 'Numeric Codec Storage & Public DTO Privacy',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-EXE',
    summary: 'Compact integer codes in MongoDB, normalized LandlordProfile, zero private fields in public DTOs.'
  },
  'AEG-044': {
    ruleId: 'AEG-044',
    name: 'Zero-Secret & Cloudflare Tunnel Guard',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-SEC',
    summary: 'Block hardcoded secrets/URIs; enforce watchdog and cloudflared tunnel health verification.'
  },
  'AEG-045': {
    ruleId: 'AEG-045',
    name: 'Ecosystem Repo Boundary Law',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-EXE',
    summary: 'Ban server/prisma/python in Frontend; postman/ unified in Server; mobile isolated until init.'
  },
  'AEG-046': {
    ruleId: 'AEG-046',
    name: 'Hybrid OOP Stateful vs Pure FP Stateless Law',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-EXE',
    summary: 'Stateful lifecycle & IO in OOP classes (*.service.ts, *.runner.ts); transforms & math in pure FP (*.fp.ts).'
  },
  'AEG-047': {
    ruleId: 'AEG-047',
    name: 'Atomic Typecheck-First Gate',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-EXE',
    summary: 'Verify contracts before write; run npm run typecheck after every single .ts/.tsx file change; split *.types.ts first; zero @ts-ignore/@ts-nocheck/any bypasses.'
  },
  'AEG-048': {
    ruleId: 'AEG-048',
    name: 'Cross-Repo Contract, Port & Circular-Import Gate',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-EXE',
    summary: 'Verify shared/contracts/openapi.json and ports.manifest.json (:5000/:5173/:3001) sync and detect circular dependencies in modified TypeScript modules.'
  },
  'AEG-049': {
    ruleId: 'AEG-049',
    name: 'Zero-Suppression, Privacy & Origin Guard',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-EXE',
    summary: 'Block @ts-ignore/@ts-nocheck, newly introduced : any, hardcoded http://localhost:3000 origins, unmasked private fields (AEG-043-P), and committed secrets (AEG-044).'
  },
  'AEG-050': {
    ruleId: 'AEG-050',
    name: 'File-Limit & Related-Test Gate',
    pillar: 'APOCALYPSE',
    departmentCode: 'WC-EXE',
    summary: 'Enforce <350-line file limits (AEG-042) and run vitest related --run on staged/modified .ts/.tsx files.'
  },
  'AEG-051': {
    ruleId: 'AEG-051',
    name: '3-Tier Need-to-Know & Fail-Closed Allowlist Law',
    pillar: 'SECURITY',
    departmentCode: 'WC-EXE',
    summary: 'Every API endpoint and SSR loader must declare PUBLIC, INTERNAL, or CONFIDENTIAL, emit X-Data-Classification, and project responses through fail-closed *.fp.ts allowlist DTOs; React Contexts never gate data.'
  },
  'AEG-053': {
    ruleId: 'AEG-053',
    name: 'Logic-First & Backend-First Execution Order',
    pillar: 'TURING',
    departmentCode: 'WC-EXE',
    summary: 'Mandatory 5-stage sequence: 1) Prisma Schema & Seed -> 2) Pure FP Logic (*.fp.ts + Vitest) -> 3) Server Services/RBAC/OpenAPI -> 4) Frontend Headless Hooks/Reducers -> 5) UI/View Styling (lowest priority). Never polish UI before Stages 1-4 pass.'
  },
  'AEG-054': {
    ruleId: 'AEG-054',
    name: '12 Locked Departments & Zero-Gap 5-Tier Org Hierarchy',
    pillar: 'PROMETHEUS',
    departmentCode: 'WC-EXE',
    summary: 'Enforce exactly 12 locked departments (isLocked=true) and zero-gap Levels 0-4 (0=MANAGING_DIRECTOR, 1=DEPARTMENT_DIRECTOR, 2=MANAGER, 3=ASSISTANT_MANAGER, 4=SUPERVISOR) with child.level === parent.level + 1 and same-department reporting for Levels 1-4.'
  },
  'AEG-055': {
    ruleId: 'AEG-055',
    name: 'Lean MongoDB & Google Workspace First Law',
    pillar: 'TURING',
    departmentCode: 'WC-EXE',
    summary: 'Keep MongoDB minimal (Auth, Org/12 Depts/13 Floors, public-safe Property, Lead, Viewing, TenancyContract summary). Keep Akoya PMS private vault fields in Google Sheets, landlord contacts in Google Contacts, and Tenancy/Ejari/Cheque/Invoice PDFs in Google Drive via pure TS functions.'
  }
});

export function lookupRule(ruleId: string): AegisRuleDef | undefined {
  return MASTER_RULES[ruleId as `AEG-${string}`];
}

export function getAllRules(): readonly AegisRuleDef[] {
  return Object.values(MASTER_RULES);
}
