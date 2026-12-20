import fs from 'node:fs';
import path from 'node:path';
import type { SymbolLedger } from '../governance/astLedger.fp.ts';

export interface LiveMetrics {
  version: string;
  generatedAt: string;
  actors: {
    totalAiAgents: number;
    aegisEngineeringDirectors: number;
    aegisEngineeringSubagents: number;
    zoeBusinessAssistants: number;
    floorBreakdown: Record<string, number>;
  };
  rupTriads: {
    totalActions: number;
    domainObjects: number;
    linkedSymbols: number;
    unlinkedActions: number;
  };
  codebase: {
    totalSymbols: number;
    totalFiles: number;
    oopServices: number;
    fpModules: number;
    reactComponents: number;
    apiRoutes: number;
    prismaModels: number;
    collisions: number;
  };
}

function countDirFiles(dir: string, ext: string): number {
  if (!fs.existsSync(dir)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      count += countDirFiles(full, ext);
    } else if (entry.name.endsWith(ext)) {
      count++;
    }
  }
  return count;
}

export function computeLiveMetrics(
  workspaceRoot: string,
  ledger: SymbolLedger,
  write = true
): LiveMetrics {
  const aegisAgentsDir = path.join(workspaceRoot, 'Aegis-Sterling/.agents/aegis-engineering');
  const zoeAgentsDir = path.join(workspaceRoot, 'Aegis-Sterling/.agents/zoe-business-assistants');
  const rupPath = path.join(workspaceRoot, 'Aegis-Sterling/.agents/rupTriad.index.json');

  const aegisFiles = countDirFiles(aegisAgentsDir, '.json') + countDirFiles(aegisAgentsDir, '.md');
  const zoeFiles = countDirFiles(zoeAgentsDir, '.json') + countDirFiles(zoeAgentsDir, '.md');

  const floorBreakdown: Record<string, number> = {};
  for (let i = 0; i <= 13; i++) {
    const floorKey = `Floor ${String(i).padStart(2, '0')}`;
    floorBreakdown[floorKey] = 0;
  }

  let totalActions = 0;
  const domainObjects = new Set<string>();
  if (fs.existsSync(rupPath)) {
    const rupRaw = JSON.parse(fs.readFileSync(rupPath, 'utf8')) as {
      triads?: Array<{ floor?: string | number; actor?: string; action?: string; object?: string }>;
    };
    for (const t of rupRaw.triads ?? []) {
      totalActions++;
      if (t.object) domainObjects.add(t.object);
      if (t.floor !== undefined) {
        const fNum = String(t.floor).replace(/\D/g, '').padStart(2, '0');
        const key = `Floor ${fNum}`;
        if (key in floorBreakdown) {
          floorBreakdown[key]++;
        }
      }
    }
  }

  const uniqueFiles = new Set(ledger.symbols.map(s => s.file));
  const linkedSymbols = Object.keys(ledger.rupLinks).length;

  const metrics: LiveMetrics = {
    version: '6.1.0',
    generatedAt: new Date().toISOString(),
    actors: {
      totalAiAgents: aegisFiles + zoeFiles,
      aegisEngineeringDirectors: 12,
      aegisEngineeringSubagents: Math.max(0, aegisFiles - 12),
      zoeBusinessAssistants: zoeFiles,
      floorBreakdown,
    },
    rupTriads: {
      totalActions,
      domainObjects: domainObjects.size,
      linkedSymbols,
      unlinkedActions: Math.max(0, totalActions - linkedSymbols),
    },
    codebase: {
      totalSymbols: ledger.totalSymbols,
      totalFiles: uniqueFiles.size,
      oopServices: ledger.symbols.filter(s => s.kind === 'oop-class').length,
      fpModules: ledger.symbols.filter(s => s.kind === 'fp-function').length,
      reactComponents: ledger.symbols.filter(s => s.kind === 'react-component').length,
      apiRoutes: ledger.symbols.filter(s => s.kind === 'api-route').length,
      prismaModels: ledger.symbols.filter(s => s.kind === 'prisma-model').length,
      collisions: ledger.collisions.length,
    },
  };

  if (write) {
    const outPath = path.join(workspaceRoot, 'Aegis-Sterling/registry/live-metrics.json');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(metrics, null, 2), 'utf8');
  }

  return metrics;
}
