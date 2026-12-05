import fs from 'node:fs';
import path from 'node:path';
import {
  AEGIS_CANONICAL_ENGINEERING_ROSTER,
  validateTeamSeparation,
  type SanctumRosterEntry,
} from './rosterSeparation.fp.ts';

function main(): void {
  const rootDir = path.resolve(import.meta.dirname, '..', '..', '..');
  const sanctumJsonPath = path.join(
    rootDir,
    'White-Caves-Frontend',
    'src',
    'portals',
    'md',
    'aicc',
    'roster',
    'sanctumRoster.names.json',
  );

  if (!fs.existsSync(sanctumJsonPath)) {
    console.error(`[AEGIS Roster] FAIL: Missing Sanctum roster JSON at ${sanctumJsonPath}`);
    process.exit(1);
  }

  const sanctum = JSON.parse(fs.readFileSync(sanctumJsonPath, 'utf8')) as SanctumRosterEntry[];
  const result = validateTeamSeparation(sanctum, AEGIS_CANONICAL_ENGINEERING_ROSTER);

  if (!result.valid) {
    console.error('[AEGIS Roster] FAIL: Team separation check failed:');
    for (const err of result.errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log(
    `[AEGIS Roster] PASS: Sanctum (${sanctum.length} female Zoe employees) & AEGIS (${AEGIS_CANONICAL_ENGINEERING_ROSTER.length} male engineers) strictly separated.`,
  );
}

main();
