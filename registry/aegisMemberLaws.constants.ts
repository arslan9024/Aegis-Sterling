import { AEGIS_DIRECTORS } from './aegisDirectors.ts';
import { AEGIS_SUBAGENTS } from './aegisSubagents.ts';

export interface AegisMemberLaw {
  readonly memberId: string;
  readonly memberName: string;
  readonly tier: 'LEAD_ARCHITECT' | 'DIRECTOR' | 'SUBAGENT';
  readonly lawCode: string;
  readonly law: string;
  readonly collaboratesWith: string;
}

export const AEG_109_SUPREME_TEAM_LAW = {
  id: 'AEG-109',
  title: 'Sovereign 121-Member Collaborative Relay & Zero-Dropped-Baton Law',
  mandate:
    'Every AEGIS member (@AegisSterling + 12 Directors + 108 Subagents) must verify their own craft AND hand off a typed, tested, gate-clean artifact directly to their downstream partner until the full vertical slice is live.',
} as const;

const DIRECTOR_RELAY_PARTNER: Readonly<Record<string, string>> = {
  'aegis-dir-01': '@Hejlsberg',
  'aegis-dir-02': '@Codd',
  'aegis-dir-03': '@Diffie',
  'aegis-dir-04': '@Shannon',
  'aegis-dir-05': '@Beck',
  'aegis-dir-06': '@Knuth',
  'aegis-dir-07': '@Engelbart',
  'aegis-dir-08': '@BernersLee',
  'aegis-dir-09': '@Wozniak',
  'aegis-dir-10': '@Dijkstra',
  'aegis-dir-11': '@Tanenbaum',
  'aegis-dir-12': '@AegisSterling',
};

const DIRECTOR_BY_ID = new Map(AEGIS_DIRECTORS.map(d => [d.id, d]));

export const AEGIS_121_MEMBER_LAWS: readonly AegisMemberLaw[] = [
  {
    memberId: 'aegis-lead-00',
    memberName: '@AegisSterling',
    tier: 'LEAD_ARCHITECT',
    lawCode: 'AEG-109-000',
    law: 'Unify all 12 Directors and 108 Subagents on one vertical-slice goal; never accept partial delivery or dropped handoffs.',
    collaboratesWith: '@Turing',
  },
  ...AEGIS_DIRECTORS.map((dir, idx) => ({
    memberId: dir.id,
    memberName: dir.name,
    tier: 'DIRECTOR' as const,
    lawCode: `AEG-109-${String(idx + 1).padStart(3, '0')}`,
    law: `Lead ${dir.domain} with zero-defect precision and deliver verified, typed contracts directly to ${DIRECTOR_RELAY_PARTNER[dir.id] ?? '@AegisSterling'}.`,
    collaboratesWith: DIRECTOR_RELAY_PARTNER[dir.id] ?? '@AegisSterling',
  })),
  ...AEGIS_SUBAGENTS.map((sub, idx) => {
    const dir = DIRECTOR_BY_ID.get(sub.directorId);
    const partner = dir ? dir.name : '@Turing';
    return {
      memberId: sub.id,
      memberName: sub.name,
      tier: 'SUBAGENT' as const,
      lawCode: `AEG-109-${String(idx + 13).padStart(3, '0')}`,
      law: `Execute ${sub.specialty} atomically with co-located tests and hand off a gate-verified slice to ${partner}.`,
      collaboratesWith: partner,
    };
  }),
];
