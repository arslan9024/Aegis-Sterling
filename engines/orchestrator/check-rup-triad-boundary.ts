import fs from 'node:fs';
import path from 'node:path';
import {
  STRICT_DOMAIN_CONTRACTS,
  type DomainTrack,
  type MemberRupTriadAudit,
} from './domainBoundary.constants.ts';

import { AEGIS_ROOT } from './gateTargets.constants.ts';

function collectJson(dir: string, filterFn: (name: string) => boolean): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectJson(full, filterFn));
    else if (filterFn(entry.name)) out.push(full);
  }
  return out;
}

function auditFile(file: string, track: DomainTrack): MemberRupTriadAudit {
  const data = JSON.parse(fs.readFileSync(file, 'utf8')) as {
    id?: string;
    name?: string;
    clientContactAllowed?: boolean;
    aegisDevSubagentPool?: boolean;
    ontology?: { object?: string; actor?: string; action?: string };
  };

  const actorNodeId = data.ontology?.actor?.trim() ?? '';
  const actionCode = data.ontology?.action?.trim() ?? '';
  const objectType = data.ontology?.object?.trim() ?? '';
  const forbidden = STRICT_DOMAIN_CONTRACTS[track].forbiddenDriftScope;
  const combined = `${actorNodeId} ${actionCode} ${objectType}`.toUpperCase();

  const hasForbiddenDrift =
    forbidden.some(term => combined.includes(term)) ||
    (track === 'TRACK_1_AEGIS_ENGINEERING' && data.clientContactAllowed === true) ||
    (track === 'TRACK_2_ZOE_BUSINESS_OPS' && data.aegisDevSubagentPool === true);

  return {
    memberId: data.id ?? path.basename(file),
    name: data.name ?? 'UNKNOWN',
    track,
    actorNodeId,
    actionCode,
    objectType,
    domainDriftDetected: hasForbiddenDrift,
  };
}

function main(): void {
  const aegisFiles = collectJson(
    path.join(AEGIS_ROOT, '.agents', 'aegis-engineering'),
    n => n.endsWith('.agent.json'),
  );
  const zoeFiles = collectJson(
    path.join(AEGIS_ROOT, '.agents', 'zoe-business-assistants'),
    n => n.endsWith('.manager.json') || n.endsWith('.supervisor.json'),
  );

  const audits: Array<MemberRupTriadAudit & { sequenceIndex: number }> = [
    ...aegisFiles.map(f => auditFile(f, 'TRACK_1_AEGIS_ENGINEERING')),
    ...zoeFiles.map(f => auditFile(f, 'TRACK_2_ZOE_BUSINESS_OPS')),
  ].map((entry, idx) => ({ ...entry, sequenceIndex: idx + 1 }));

  const failures = audits.filter(
    a => !a.actorNodeId || !a.actionCode || !a.objectType || a.domainDriftDetected || a.sequenceIndex < 1,
  );

  if (failures.length > 0) {
    console.error(`[AEGIS RUP Triad] FAIL: ${failures.length} member(s) failed triad/boundary audit:`);
    for (const f of failures.slice(0, 15)) {
      console.error(`  ${f.sequenceIndex}. [${f.track}] ${f.memberId} (${f.name}): drift=${f.domainDriftDetected}`);
    }
    process.exit(1);
  }

  console.log(
    `[AEGIS RUP Triad] PASS: ${aegisFiles.length} Track-1 AEGIS + ${zoeFiles.length} Track-2 Zoe members verified (sequenceIndex 1..${audits.length}, >=1 Actor, >=1 Action, >=1 Object, 0 domain drift).`,
  );
}

main();
