import fs from 'node:fs';
import path from 'node:path';

const AEGIS_ROOT = path.resolve(import.meta.dirname, '..', '..');
const ZOE_ROOT = path.join(AEGIS_ROOT, '.agents', 'zoe-business-assistants');

function collectFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full));
    else if (entry.name.endsWith('.manager.json') || entry.name.endsWith('.supervisor.json')) {
      out.push(full);
    }
  }
  return out;
}

function toActionCode(text: string): string {
  return text
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 48);
}

function buildLiveDeptEngine(params: {
  slug: string;
  deptCode: string;
  deptName: string;
  managerName: string;
  skillSlug: string;
}): string {
  return `#!/usr/bin/env node
import { runDepartmentAudit, runDepartmentWatchdog } from '../zoeEngine.fp.js';

const DEPT_META = Object.freeze({
  slug: '${params.slug}',
  deptCode: '${params.deptCode}',
  deptName: '${params.deptName}',
  managerName: '${params.managerName}',
  skillSlug: '${params.skillSlug}',
});

export const auditDepartment = () => runDepartmentAudit(DEPT_META);
export const runSlaWatchdog = () => runDepartmentWatchdog(DEPT_META);

if (process.argv[1]?.endsWith('dept.engine.js')) {
  runSlaWatchdog().then(report => console.log(JSON.stringify(report, null, 2)));
}
`;
}

const files = collectFiles(ZOE_ROOT);
let managers = 0;
let supervisors = 0;
let missingSkills = 0;
let enginesUpgraded = 0;
const deptMeta = new Map<string, { slug: string; deptCode: string; deptName: string; managerName: string; skillSlug: string }>();

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, unknown>;
  const id = String(data.id ?? '');
  const name = String(data.name ?? '');
  const title = String(data.title ?? 'Business Operation');
  const dept = (data.department as { code?: string; name?: string } | undefined) ?? {};
  const isManager = file.endsWith('.manager.json');
  const deptSlug = path.basename(path.dirname(file));

  if (isManager) managers++;
  else supervisors++;

  if (typeof data.attachedSkill === 'string') {
    data.attachedSkill = data.attachedSkill.replace('aegis-biz-dept-', 'zoe-sanctum-dept-');
    const skillPath = path.join(AEGIS_ROOT, data.attachedSkill);
    if (!fs.existsSync(skillPath)) missingSkills++;
  }

  const tasks = Array.isArray(data.assignedTasks)
    ? (data.assignedTasks as string[])
    : Array.isArray(data.responsibilities)
      ? (data.responsibilities as string[])
      : [];

  data.team = 'ZOE_AICC_SANCTUM';
  data.aegisDevSubagentPool = false;
  data.ontology = {
    object: dept.name ? `${dept.name} (${title})` : title,
    actor: `${id} (${name})`,
    action: `${isManager ? 'MANAGE' : 'EXECUTE'}_${toActionCode(tasks[0] ?? title)}`,
  };

  if (isManager) {
    const skillSlug = typeof data.attachedSkill === 'string'
      ? path.basename(data.attachedSkill)
      : `zoe-sanctum-${deptSlug}`;
    deptMeta.set(deptSlug, {
      slug: deptSlug,
      deptCode: dept.code ?? 'DEPT-00',
      deptName: dept.name ?? deptSlug,
      managerName: name,
      skillSlug,
    });
  }

  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

for (const meta of deptMeta.values()) {
  const engineFile = path.join(ZOE_ROOT, meta.slug, 'dept.engine.js');
  fs.writeFileSync(engineFile, buildLiveDeptEngine(meta), 'utf8');
  enginesUpgraded++;
}

console.log(
  JSON.stringify(
    { zoeUpdated: files.length, managers, supervisors, missingSkills, enginesUpgraded },
    null,
    2,
  ),
);
