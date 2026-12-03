import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const rootDir = path.resolve('..');
const aegisRoot = path.join(rootDir, 'Aegis-Sterling');

function computeHash(content: string): string {
  return crypto.createHash('sha256').update(content, 'utf8').digest('hex').slice(0, 16);
}

const repos = ['White-Caves-Frontend', 'White-Caves-Server', 'White-Caves-Web'];
const codecPath = path.join(aegisRoot, 'shared', 'contracts', 'akoyaPmsCodec.fp.ts');
const openapiPath = path.join(aegisRoot, 'shared', 'contracts', 'openapi.json');

const codecContent = fs.existsSync(codecPath) ? fs.readFileSync(codecPath, 'utf8') : '';
const openapiContent = fs.existsSync(openapiPath) ? fs.readFileSync(openapiPath, 'utf8') : '';
const combinedHash = computeHash(codecContent + openapiContent);

for (const repo of repos) {
  const repoDir = path.join(rootDir, repo);
  const agentsDir = path.join(repoDir, '.agents');
  fs.mkdirSync(agentsDir, { recursive: true });

  const manifestPayload = {
    version: '6.0.0',
    governance: 'AEGIS V6.0 Sovereign Orchestrator',
    brainRepo: 'Aegis-Sterling',
    statutoryRules: 'Aegis-Sterling/src/rules/masterRules.fp.ts',
    contractChecksum: combinedHash,
    syncedAt: new Date().toISOString()
  };

  fs.writeFileSync(path.join(agentsDir, 'manifest.json'), JSON.stringify(manifestPayload, null, 2) + '\n', 'utf8');

  const agentsMdPointer = `# ${repo} — AEGIS V6.0 Satellite Pointer

> **Governance Authority**: Canonical sovereign intelligence, statutory rules (\`AEG-001\`..\`AEG-051\`), and topological DAG orchestration reside in **\`Aegis-Sterling\`**.

- **Sovereign Brain**: \`Aegis-Sterling\`
- **Manifest**: \`.agents/manifest.json\` (Checksum: \`${combinedHash}\`)
- **Shared Contracts**: \`shared/contracts/akoyaPmsCodec.fp.ts\` & \`shared/contracts/openapi.json\`
- **Canonical Ports**: \`ports.manifest.json\`
- **AEG-047 (Atomic Typecheck-First Gate)**: Verify DTOs/contracts before writing; run \`npm run typecheck\` after every single \`.ts\`/\`.tsx\` file change; split \`*.types.ts\` first on \`>= 350\`-line files; zero \`@ts-ignore\`/\`@ts-nocheck\`/unsafe \`any\`.
- **AEG-051 (3-Tier Need-to-Know & Fail-Closed Allowlist Law)**: Every API endpoint/SSR loader declares \`PUBLIC | INTERNAL | CONFIDENTIAL\`, emits \`X-Data-Classification\`, and projects responses through fail-closed \`*.fp.ts\` allowlist DTOs. React Contexts (\`AEG-003\`/\`AEG-041\`) never gate restricted data.
`;
  fs.writeFileSync(path.join(repoDir, 'AGENTS.md'), agentsMdPointer, 'utf8');

  const contractsDir = path.join(repoDir, 'shared', 'contracts');
  fs.mkdirSync(contractsDir, { recursive: true });
  fs.writeFileSync(path.join(contractsDir, 'akoyaPmsCodec.fp.ts'), codecContent, 'utf8');
  fs.writeFileSync(path.join(contractsDir, 'openapi.json'), openapiContent, 'utf8');

  console.log('Synced pointers and contracts for:', repo);
}
