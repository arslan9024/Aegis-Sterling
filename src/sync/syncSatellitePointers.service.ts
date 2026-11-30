/**
 * src/sync/syncSatellitePointers.service.ts — Cross-Repo Agent Pointer & Contract Synchronizer (Stateful OOP)
 * Generates SHA-256 stamped .agents/manifest.json and synchronizes shared contracts across repos.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export interface SyncResult {
  readonly repo: string;
  readonly updatedPointers: boolean;
  readonly updatedContracts: boolean;
  readonly checksum: string;
}

export class SyncSatellitePointersService {
  private readonly rootDir: string;
  private readonly aegisRoot: string;

  constructor(rootDir: string = path.resolve(process.cwd(), '..')) {
    this.rootDir = rootDir;
    this.aegisRoot = path.join(rootDir, 'Aegis-Sterling');
  }

  private computeHash(content: string): string {
    return crypto.createHash('sha256').update(content, 'utf8').digest('hex').slice(0, 16);
  }

  public syncAll(): readonly SyncResult[] {
    const repos = ['White-Caves-Frontend', 'White-Caves-Server', 'White-Caves-Web'];
    const results: SyncResult[] = [];

    // Read canonical contracts from Aegis/Server
    const codecPath = path.join(this.aegisRoot, 'shared', 'contracts', 'akoyaPmsCodec.fp.ts');
    const openapiPath = path.join(this.aegisRoot, 'shared', 'contracts', 'openapi.json');

    const codecContent = fs.existsSync(codecPath) ? fs.readFileSync(codecPath, 'utf8') : '';
    const openapiContent = fs.existsSync(openapiPath) ? fs.readFileSync(openapiPath, 'utf8') : '';
    const combinedHash = this.computeHash(codecContent + openapiContent);

    for (const repo of repos) {
      const repoDir = path.join(this.rootDir, repo);
      if (!fs.existsSync(repoDir)) continue;

      // 1. Sync thin .agents/manifest.json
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

      fs.writeFileSync(
        path.join(agentsDir, 'manifest.json'),
        JSON.stringify(manifestPayload, null, 2) + '\n',
        'utf8'
      );

      // 2. Ensure shared/contracts
      const contractsDir = path.join(repoDir, 'shared', 'contracts');
      fs.mkdirSync(contractsDir, { recursive: true });
      if (codecContent) {
        fs.writeFileSync(path.join(contractsDir, 'akoyaPmsCodec.fp.ts'), codecContent, 'utf8');
      }
      if (openapiContent) {
        fs.writeFileSync(path.join(contractsDir, 'openapi.json'), openapiContent, 'utf8');
      }

      results.push({
        repo,
        updatedPointers: true,
        updatedContracts: true,
        checksum: combinedHash
      });
    }

    return results;
  }
}
