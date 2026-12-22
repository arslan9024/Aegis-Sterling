#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ZOE_SANCTUM_DEPT_MAP } from './zoeSanctumMapping.constants.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SSOT_PATH = path.resolve(
  __dirname,
  '../../../White-Caves-Frontend/src/portals/md/aicc/roster/sanctumRoster.names.json'
);

const FEMALE_AMGR_NAMES = [
  'Aisha', 'Alia', 'Amina', 'Anisa', 'Aria', 'Asma', 'Aya', 'Basma', 'Dalia', 'Dana',
  'Dina', 'Farida', 'Ghada', 'Habiba', 'Hala', 'Huda', 'Iman', 'Inas', 'Joud', 'Khadija',
  'Laila', 'Lama', 'Lana', 'Lara', 'Latifa', 'Lina', 'Lubna', 'Maha', 'Malak', 'Mariam',
  'Marwa', 'Mona', 'Muna', 'Nadia', 'Nadine', 'Naila', 'Najla', 'Nawal', 'Nermin', 'Nour',
  'Noura', 'Rana', 'Rania', 'Rasha', 'Rawan', 'Reema', 'Rima', 'Roaa', 'Ruba', 'Safa',
  'Sahar', 'Salma', 'Sama', 'Samia', 'Sana', 'Sara', 'Shaima', 'Siham', 'Suha', 'Sumaya',
  'Tala', 'Tamara', 'Tasnim', 'Wafa', 'Yara', 'Yasmin', 'Yumna', 'Zahra', 'Zainab', 'Zoya',
  'Elena', 'Sofia', 'Clara', 'Nadia', 'amelia', 'Camila', 'Chloe', 'Diana', 'Eva', 'Fiona',
  'Grace', 'Hannah', 'Iris', 'jade', 'Julia', 'kara', 'Layla', 'Elena', 'Mia', 'Naomi',
  'Nora', 'Olivia', 'Paige', 'Quinn', 'Rachel', 'Ruby', 'Sienna', 'Stella', 'Vera', 'Zara',
  'Adila', 'Bayan', 'Bushra', 'Duha', 'Fajr', 'Ghalia', 'Haneen', 'Ilham', 'Jinan', 'Kawthar',
];

let roster;
try {
  roster = JSON.parse(fs.readFileSync(SSOT_PATH, 'utf8'));
} catch (err) {
  console.error('[syncZoeSanctumRoster] Failed to parse SSOT JSON:', err);
  throw err;
}
const coo = roster.find(r => r.tier === 'COO');
let totalCoo = 0;
let totalDirs = 0;
let totalMgrs = 0;
let totalAmgrs = 0;

if (coo) {
  totalCoo++;
  fs.writeFileSync(path.join(__dirname, `${coo.id.toLowerCase()}.coo.json`), JSON.stringify({
    id: coo.id,
    name: coo.name,
    gender: 'Female',
    tier: 'COO',
    floor: coo.floor,
    department: { code: coo.departmentCode, name: coo.departmentName },
    reportsToId: coo.reportsToId,
    directorsManagedCount: 12,
    team: 'ZOE_AICC_SANCTUM',
    aegisDevSubagentPool: false,
    responsibilities: ['12-floor revenue & SLA orchestration', 'MD-01 executive delegation & OKR rollup', 'Cross-department escalation & compliance'],
    features: ['1,417-seat Sanctum command mesh', 'Sub-15m P0 SLA watchdog', 'Real-time 12-floor KPI telemetry'],
    workings: 'Coordinates all 12 Floor Directors under MD-01, enforcing UAE statutory compliance and revenue velocity.',
    ontology: {
      object: `${coo.departmentName} (12-Floor Sanctum)`,
      actor: `${coo.id} (${coo.name})`,
      action: 'ORCHESTRATE_12_FLOOR_SANCTUM_OPERATIONS',
    },
  }, null, 2));
}

for (let f = 1; f <= 12; f++) {
  const deptCode = `DEPT-${String(f).padStart(2, '0')}`;
  const { slug, skill, domainAction, responsibilities, features, workings } = ZOE_SANCTUM_DEPT_MAP[deptCode];
  const deptDir = path.join(__dirname, slug);
  const director = roster.find(r => r.departmentCode === deptCode && r.tier === 'DIRECTOR');
  const managers = roster.filter(r => r.departmentCode === deptCode && r.tier === 'MANAGER');

  if (director) {
    totalDirs++;
    const dirFile = path.join(deptDir, `${director.id.toLowerCase()}.director.json`);
    fs.writeFileSync(dirFile, JSON.stringify({
      id: director.id,
      name: director.name,
      gender: 'Female',
      tier: 'DIRECTOR',
      floor: f,
      department: { code: deptCode, name: director.departmentName, slug, skill },
      reportsToId: director.reportsToId,
      managersManagedCount: 9,
      team: 'ZOE_AICC_SANCTUM',
      aegisDevSubagentPool: false,
      responsibilities,
      features,
      workings,
      ontology: {
        object: `${director.departmentName} (Floor ${f})`,
        actor: `${director.id} (${director.name})`,
        action: `DIRECT_${domainAction}`,
      },
    }, null, 2));
  }

  const amgrDir = path.join(deptDir, 'amgr');
  fs.mkdirSync(amgrDir, { recursive: true });

  managers.forEach((mgr, mIdx) => {
    totalMgrs++;
    const mgrNum = String(mIdx + 1).padStart(2, '0');
    const mgrFile = path.join(deptDir, `${mgr.id.toLowerCase()}.manager.json`);
    const mgrPayload = {
      id: mgr.id,
      name: mgr.name,
      gender: 'Female',
      tier: 'MANAGER',
      floor: f,
      department: { code: deptCode, name: mgr.departmentName },
      reportsToId: director.id,
      assistantManagersManagedCount: 12,
      team: 'ZOE_AICC_SANCTUM',
      aegisDevSubagentPool: false,
      responsibilities,
      features,
      workings,
      ontology: {
        object: `${mgr.departmentName} (Division ${mgrNum})`,
        actor: `${mgr.id} (${mgr.name})`,
        action: `MANAGE_${domainAction}_DIV_${mgrNum}`,
      },
    };
    fs.writeFileSync(mgrFile, JSON.stringify(mgrPayload, null, 2));

    for (let a = 1; a <= 12; a++) {
      totalAmgrs++;
      const aNum = String(a).padStart(2, '0');
      const amgrId = `ZOE-AMGR-${String(f).padStart(2, '0')}-${mgrNum}-${aNum}`;
      const rawName = FEMALE_AMGR_NAMES[(f * 17 + mIdx * 12 + a) % FEMALE_AMGR_NAMES.length];
      const firstName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
      const amgrFile = path.join(amgrDir, `${amgrId.toLowerCase()}.amgr.json`);
      const amgrPayload = {
        id: amgrId,
        name: `Assistant Manager ${firstName}`,
        firstName,
        gender: 'Female',
        tier: 'ASSISTANT_MANAGER',
        floor: f,
        department: { code: deptCode, name: mgr.departmentName },
        reportsToId: mgr.id,
        supervisorsManagedCount: 9,
        team: 'ZOE_AICC_SANCTUM',
        aegisDevSubagentPool: false,
        responsibilities,
        features,
        workings,
        ontology: {
          object: `${mgr.departmentName} (Unit ${mgrNum}-${aNum})`,
          actor: `${amgrId} (Assistant Manager ${firstName})`,
          action: `EXECUTE_${domainAction}_UNIT_${mgrNum}_${aNum}`,
        },
      };
      fs.writeFileSync(amgrFile, JSON.stringify(amgrPayload, null, 2));
    }
  });
}

console.log(JSON.stringify({ ok: true, floors: 12, coo: totalCoo, directors: totalDirs, managers: totalMgrs, assistantManagers: totalAmgrs, totalEmployees: totalCoo + totalDirs + totalMgrs + totalAmgrs }));
