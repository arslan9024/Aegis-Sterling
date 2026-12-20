import fs from 'node:fs';
import path from 'node:path';
import {
  AEGIS_DIRECTORS,
  getSubagentsForDirector,
} from '../../registry/aegisTeamRoster.ts';

const AEGIS_ROOT = path.resolve(import.meta.dirname, '..', '..');

function cleanName(handle: string): string {
  return handle.replace(/^@/, '');
}

function toSlug(handle: string): string {
  return cleanName(handle)
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
}

function buildTargetRoot(targetDir: string): void {
  fs.rmSync(targetDir, { recursive: true, force: true });
  fs.mkdirSync(targetDir, { recursive: true });

  const tableRows: string[] = [];

  for (const dir of AEGIS_DIRECTORS) {
    const deptDir = path.join(targetDir, dir.departmentSlug);
    fs.mkdirSync(deptDir, { recursive: true });

    const dirName = cleanName(dir.name);
    const subs = getSubagentsForDirector(dir.id);

    const directorJson = {
      $schema: 'https://whitecaves.com/schemas/agent-runtime.v1.json',
      id: dir.id,
      name: dirName,
      handle: dir.name,
      title: dir.title,
      gender: 'Male',
      team: 'AEGIS_ENGINEERING',
      clientContactAllowed: false,
      protocol: 'AEGIS_DEPARTMENT_DIRECTOR',
      framework: 'White Caves Sovereign Mesh Topology (1-12-108 Engineering Core)',
      hierarchy: {
        level: 2,
        role: dir.title,
        department: dir.domain,
        departmentId: dir.departmentId,
        departmentSlug: dir.departmentSlug,
        reportingTo: 'AEGIS Level 0 RootOrchestrator -> Arslan Malik (Founder & MD)',
      },
      modelTier: dir.modelTier,
      skills: dir.skills,
      tools: dir.tools,
      scope: dir.scope,
      ontology: {
        object: `${dir.domain} Engineering Artifact`,
        actor: `${dir.id} (${dir.name})`,
        action: `DIRECT_${dir.departmentSlug.toUpperCase().replace(/[^A-Z0-9]+/g, '_')}`,
      },
      subagents: subs.map((s, idx) => ({
        nodeNumber: idx + 1,
        id: s.id,
        handle: s.name,
        role: s.title,
        file: `node-${String(idx + 1).padStart(2, '0')}-${toSlug(s.name)}.agent.json`,
      })),
    };

    fs.writeFileSync(
      path.join(deptDir, 'director.agent.json'),
      JSON.stringify(directorJson, null, 2) + '\n',
      'utf8',
    );

    const nodeManifestEntries = subs.map((sub, idx) => {
      const nodeNum = String(idx + 1).padStart(2, '0');
      const fileName = `node-${nodeNum}-${toSlug(sub.name)}.agent.json`;
      const nodeJson = {
        $schema: 'https://whitecaves.com/schemas/agent-runtime.v1.json',
        id: sub.id,
        name: cleanName(sub.name),
        handle: sub.name,
        title: sub.title,
        gender: 'Male',
        team: 'AEGIS_ENGINEERING',
        clientContactAllowed: false,
        protocol: 'AEGIS_ENGINEERING_NODE',
        framework: 'White Caves Sovereign Mesh Topology (1-12-108 Engineering Core)',
        hierarchy: {
          level: 3,
          role: sub.title,
          department: dir.domain,
          departmentId: dir.departmentId,
          departmentSlug: dir.departmentSlug,
          nodeNumber: idx + 1,
          reportingTo: `${dir.name} (${dir.title})`,
        },
        skills: sub.skills,
        tools: sub.tools,
        ontology: {
          object: `${dir.domain} Slice (${sub.title ?? sub.name})`,
          actor: `${sub.id} (${sub.name})`,
          action: `EXECUTE_${toSlug(sub.title ?? sub.name).toUpperCase().replace(/[^A-Z0-9]+/g, '_')}`,
        },
      };
      fs.writeFileSync(
        path.join(deptDir, fileName),
        JSON.stringify(nodeJson, null, 2) + '\n',
        'utf8',
      );
      return { id: sub.id, name: sub.name, role: sub.title, gender: 'Male', file: fileName };
    });

    const deptManifest = {
      departmentId: dir.departmentId,
      slug: dir.departmentSlug,
      domain: dir.domain,
      team: 'AEGIS_ENGINEERING',
      genderPolicy: 'ALL_MALE',
      director: { id: dir.id, handle: dir.name, title: dir.title, gender: 'Male' },
      nodesCount: nodeManifestEntries.length,
      nodes: nodeManifestEntries,
    };

    fs.writeFileSync(
      path.join(deptDir, 'dept-manifest.json'),
      JSON.stringify(deptManifest, null, 2) + '\n',
      'utf8',
    );

    const deptReadme = [
      `# Dept ${String(dir.departmentId).padStart(2, '0')}: ${dir.domain}`,
      '',
      `> **Team:** AEGIS Engineering & Orchestration (All-Male CS Greats)`,
      `> **Director:** \`${dir.name}\` — ${dir.title}`,
      `> **Scope:** ${dir.scope}`,
      '',
      '| Node | Handle | Role | Config |',
      '| :---: | :--- | :--- | :--- |',
      ...nodeManifestEntries.map(
        (n, i) => `| ${i + 1} | **${n.name}** | ${n.role} | [\`${n.file}\`](./${n.file}) |`,
      ),
      '',
    ].join('\n');

    fs.writeFileSync(path.join(deptDir, 'README.md'), deptReadme, 'utf8');

    tableRows.push(
      `| **${dir.departmentId}** | **${dir.domain}** | \`${dir.name}\` | ${dir.title} | [${dir.departmentSlug}](./${dir.departmentSlug}/README.md) |`,
    );
  }

  const rootReadme = [
    '# White Caves — AEGIS Engineering & Orchestration Mesh (1-12-108)',
    '',
    '> **Mission:** Autonomous Software Engineering, Architecture, Security, Testing & CI/CD Orchestration',
    '> **Team Composition:** 100% Male CS Greats (1 RootOrchestrator · 12 Domain Controllers · 108 Worker Nodes)',
    '> **Strict Separation:** Zero overlap with Zoe\'s AICC-Sanctum AI Employees (100% Female business workforce)',
    '',
    '## Architecture Separation',
    '',
    '| Domain | Root Folder | Leader | Gender Policy | Scope |',
    '| :--- | :--- | :--- | :--- | :--- |',
    '| **AEGIS Engineering & Orchestration** | `.agents/aegis-engineering/` | Aegis Sterling (RootOrchestrator) | **All Male** | Software development, architecture, testing, security, CI/CD |',
    '| **Zoe AICC-Sanctum (Company AI Employees)** | `.agents/zoe-business-assistants/` | @Zoe (COO) | **All Female** | Real estate brokerage, leasing, DLD, client & CRM operations |',
    '',
    '## 12 Engineering Departments (108 Male Nodes)',
    '',
    '| ID | Domain | Director | Director Role | Directory |',
    '| :---: | :--- | :--- | :--- | :--- |',
    ...tableRows,
    '',
  ].join('\n');

  fs.writeFileSync(path.join(targetDir, 'README.md'), rootReadme, 'utf8');
}

function syncAgentJson(relPath: string): void {
  const fullPath = path.join(AEGIS_ROOT, relPath);
  if (!fs.existsSync(fullPath)) return;
  const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8')) as Record<string, unknown>;
  const sep = parsed.workforceSeparationArchitecture as Record<string, unknown> | undefined;
  if (!sep) return;

  sep.aegisSoftwareEngineering = {
    description:
      'Autonomous Software Engineering, Architecture, Testing, CI/CD, and Codebase Orchestration Mesh — All-Male CS Greats',
    rootFolder: '.agents/aegis-engineering',
    protocol: 'SOVEREIGN_MESH_1_12_108',
    framework: 'White Caves Sovereign Mesh Topology (1-12-108 Engineering Core)',
    version: 'v6',
    genderPolicy: 'ALL_MALE',
    clientContactAllowed: false,
    sovereignLeader: 'Aegis Sterling (RootOrchestrator)',
    departmentsCount: AEGIS_DIRECTORS.length,
    nodesPerDepartment: 9,
    totalEngineeringNodes: AEGIS_DIRECTORS.length * 9,
    departments: AEGIS_DIRECTORS.map(d => ({
      id: d.departmentId,
      name: d.domain,
      slug: d.departmentSlug,
      director: d.name,
      directorRole: d.title,
      gender: 'Male',
      manifest: `.agents/aegis-engineering/${d.departmentSlug}/dept-manifest.json`,
    })),
  };

  fs.writeFileSync(fullPath, JSON.stringify(parsed, null, 2) + '\n', 'utf8');
}

buildTargetRoot(path.join(AEGIS_ROOT, '.agents', 'aegis-engineering'));
syncAgentJson('.agents/aegis.agent.json');
syncAgentJson('core/aegis.agent.json');

console.log(
  `[AEGIS Sync] Rebuilt .agents/aegis-engineering (single source of truth) with ${AEGIS_DIRECTORS.length} male directors + ${AEGIS_DIRECTORS.length * 9} male nodes.`,
);
