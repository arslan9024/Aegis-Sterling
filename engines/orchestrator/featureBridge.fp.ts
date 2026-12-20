import fs from 'node:fs';
import path from 'node:path';
import { AEGIS_ROOT } from './gateTargets.constants.ts';
import type {
  SubmitFeatureTicketInput,
  ZoeFeatureTicket,
} from '../../shared/contracts/featureBridge.types.ts';

const BRIDGE_QUEUE_PATH = path.join(AEGIS_ROOT, 'knowledge', 'featureBridgeQueue.jsonl');

const DOMAIN_DIRECTOR_ROUTES: ReadonlyArray<{ pattern: RegExp; directorId: string }> = [
  { pattern: /\b(prisma|db|database|sql|api|whatsapp|rera|dld|ejari|pdc)\b/i, directorId: 'aegis-dir-07' },
  { pattern: /\b(ui|dashboard|crm|drawer|react|inbox|frontend|rtl)\b/i, directorId: 'aegis-dir-08' },
  { pattern: /\b(seo|web|portal|careers|next\.js|public)\b/i, directorId: 'aegis-dir-09' },
  { pattern: /\b(mobile|ios|android|expo)\b/i, directorId: 'aegis-dir-10' },
  { pattern: /\b(security|auth|rbac|secret|leak)\b/i, directorId: 'aegis-dir-04' },
];

export function routeBottleneckToAegisDirector(summary: string): string {
  for (const route of DOMAIN_DIRECTOR_ROUTES) {
    if (route.pattern.test(summary)) return route.directorId;
  }
  return 'aegis-dir-01';
}

export function submitZoeFeatureTicket(
  input: SubmitFeatureTicketInput,
  nowIso: string,
): ZoeFeatureTicket {
  const ticket: ZoeFeatureTicket = {
    id: `BRIDGE-${input.departmentCode}-${nowIso.replace(/\D/g, '').slice(0, 12)}`,
    submittedByZoeId: input.submittedByZoeId,
    departmentCode: input.departmentCode,
    bottleneckSummary: input.bottleneckSummary.trim(),
    revenueImpactAed: Math.max(0, input.revenueImpactAed),
    targetAegisDirectorId: routeBottleneckToAegisDirector(input.bottleneckSummary),
    status: 'QUEUED',
    createdAt: nowIso,
  };
  fs.mkdirSync(path.dirname(BRIDGE_QUEUE_PATH), { recursive: true });
  fs.appendFileSync(BRIDGE_QUEUE_PATH, `${JSON.stringify(ticket)}\n`, 'utf8');
  return ticket;
}

export function listFeatureBridgeTickets(): readonly ZoeFeatureTicket[] {
  if (!fs.existsSync(BRIDGE_QUEUE_PATH)) return [];
  return fs
    .readFileSync(BRIDGE_QUEUE_PATH, 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map(line => JSON.parse(line) as ZoeFeatureTicket);
}
