import fs from 'node:fs';
import path from 'node:path';
import {
  AEGIS_CANONICAL_ENGINEERING_ROSTER,
  validateTeamSeparation,
  type SanctumRosterEntry,
} from './rosterSeparation.fp.ts';
import { AEGIS_DIRECTORS, AEGIS_SUBAGENTS } from '../../registry/aegisTeamRoster.ts';

function collectJsonFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...collectJsonFiles(full));
    else if (entry.name.endsWith('.json')) results.push(full);
  }
  return results;
}

function main(): void {
  const aegisRoot = path.resolve(import.meta.dirname, '..', '..');
  const rootDir = path.resolve(aegisRoot, '..');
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
  const errors = [...result.errors];

  const sanctumNames = new Set(sanctum.map(e => e.firstName.toLowerCase()));
  const aegisNames = new Set([
    ...AEGIS_DIRECTORS.map(d => d.name.replace(/^@/, '').toLowerCase()),
    ...AEGIS_SUBAGENTS.map(s => s.name.replace(/^@/, '').toLowerCase()),
  ]);

  let aegisFilesChecked = 0;
  for (const relDir of ['.agents/aegis-engineering']) {
    const files = collectJsonFiles(path.join(aegisRoot, relDir)).filter(f =>
      f.endsWith('.agent.json'),
    );
    for (const file of files) {
      aegisFilesChecked++;
      const data = JSON.parse(fs.readFileSync(file, 'utf8')) as {
        name?: string;
        gender?: string;
        clientContactAllowed?: boolean;
      };
      if (data.gender !== 'Male') {
        errors.push(`AEGIS engineering file must be Male (${data.gender ?? 'missing'}): ${file}`);
      }
      if (data.clientContactAllowed !== false) {
        errors.push(`AEGIS engineering file must set clientContactAllowed=false: ${file}`);
      }
      if (data.name && sanctumNames.has(data.name.toLowerCase())) {
        errors.push(`AEGIS engineering node collides with Zoe Sanctum name "${data.name}": ${file}`);
      }
    }
  }

  let zoeFilesChecked = 0;
  const zoeFiles = collectJsonFiles(
    path.join(aegisRoot, '.agents', 'zoe-business-assistants'),
  ).filter(f => f.endsWith('.manager.json') || f.endsWith('.supervisor.json'));
  for (const file of zoeFiles) {
    zoeFilesChecked++;
    const data = JSON.parse(fs.readFileSync(file, 'utf8')) as { name?: string; gender?: string };
    if (data.gender !== 'Female') {
      errors.push(`Zoe AICC-Sanctum file must be Female (${data.gender ?? 'missing'}): ${file}`);
    }
    if (data.name && aegisNames.has(data.name.toLowerCase())) {
      errors.push(`Zoe AICC-Sanctum employee collides with AEGIS name "${data.name}": ${file}`);
    }
  }

  if (errors.length > 0) {
    console.error('[AEGIS Roster] FAIL: Team separation check failed:');
    for (const err of errors) console.error(`  - ${err}`);
    process.exit(1);
  }

  console.log(
    `[AEGIS Roster] PASS: Sanctum (${sanctum.length} female Zoe employees, ${zoeFilesChecked} business configs) & AEGIS (${AEGIS_DIRECTORS.length} male directors + ${AEGIS_SUBAGENTS.length} male subagents, ${aegisFilesChecked} engineering configs) strictly separated.`,
  );
}

main();
