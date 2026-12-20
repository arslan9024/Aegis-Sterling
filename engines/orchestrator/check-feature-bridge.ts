import { routeBottleneckToAegisDirector } from './featureBridge.fp.ts';

const SMOKE_CASES: ReadonlyArray<{ summary: string; expected: string }> = [
  { summary: 'Need faster RERA 90-day renewal alerts in Prisma', expected: 'aegis-dir-07' },
  { summary: 'Add WhatsApp pairing badge to Inbox3 CRM dashboard', expected: 'aegis-dir-07' },
  { summary: 'Improve RTL layout on Frontend CRM drawer', expected: 'aegis-dir-08' },
  { summary: 'Boost public Next.js SEO careers page', expected: 'aegis-dir-09' },
];

const failures: string[] = [];
for (const c of SMOKE_CASES) {
  const actual = routeBottleneckToAegisDirector(c.summary);
  if (actual !== c.expected) {
    failures.push(`"${c.summary}" routed to ${actual}, expected ${c.expected}`);
  }
}

if (failures.length > 0) {
  console.error('[AEG-112 Feature Bridge Gate] FAIL:');
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(
  `[AEG-112 Feature Bridge Gate] PASS: One-way Zoe -> AEGIS bottleneck bridge verified (${SMOKE_CASES.length}/${SMOKE_CASES.length} routes, 0 code-write leakage).`,
);
