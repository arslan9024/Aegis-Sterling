import {
  AEG_109_SUPREME_TEAM_LAW,
  AEGIS_121_MEMBER_LAWS,
} from '../../registry/aegisMemberLaws.constants.ts';

const EXPECTED_TOTAL = 121;
const errors: string[] = [];
const seenCodes = new Set<string>();
const seenMembers = new Set<string>();

if (AEGIS_121_MEMBER_LAWS.length !== EXPECTED_TOTAL) {
  errors.push(`Expected ${EXPECTED_TOTAL} member laws, got ${AEGIS_121_MEMBER_LAWS.length}`);
}

for (const entry of AEGIS_121_MEMBER_LAWS) {
  if (seenCodes.has(entry.lawCode)) errors.push(`Duplicate lawCode: ${entry.lawCode}`);
  seenCodes.add(entry.lawCode);

  if (seenMembers.has(entry.memberId)) errors.push(`Duplicate memberId: ${entry.memberId}`);
  seenMembers.add(entry.memberId);

  if (!entry.law.trim()) errors.push(`Empty law for ${entry.memberName}`);
  if (!entry.collaboratesWith.startsWith('@')) {
    errors.push(`Invalid collaboratesWith handle for ${entry.memberName}: ${entry.collaboratesWith}`);
  }
}

if (errors.length > 0) {
  console.error(`[${AEG_109_SUPREME_TEAM_LAW.id} Member Laws Gate] FAIL:`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `[${AEG_109_SUPREME_TEAM_LAW.id} Member Laws Gate] PASS: ${AEGIS_121_MEMBER_LAWS.length}/121 AEGIS members (@AegisSterling + 12 Directors + 108 Subagents) bound with unique craft & collaboration laws.`,
);
