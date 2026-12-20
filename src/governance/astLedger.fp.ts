import fs from 'node:fs';
import { linkRupTriadsFromRegistry } from './rupTriadLinker.fp.ts';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

export type SymbolKind = 'oop-class' | 'fp-function' | 'react-component' | 'api-route' | 'prisma-model' | 'export';

export interface LedgerSymbol {
  id: string;
  name: string;
  kind: SymbolKind;
  repo: string;
  file: string;
  line: number;
  hash: string;
  signature: string;
  rupId?: string;
}

export interface CollisionFinding {
  symbolA: string;
  symbolB: string;
  repoA: string;
  repoB: string;
  reason: 'duplicate-name' | 'ast-overlap';
  similarity: number;
}

export interface SymbolLedger {
  version: string;
  generatedAt: string;
  repos: string[];
  totalSymbols: number;
  symbols: LedgerSymbol[];
  collisions: CollisionFinding[];
  rupLinks: Record<string, string>;
}

const TARGET_REPOS = [
  'Aegis-Sterling',
  'White-Caves-Server',
  'White-Caves-Frontend',
  'White-Caves-Web',
] as const;

const IGNORE_DIRS = new Set([
  'node_modules',
  'dist',
  '.next',
  '.vite',
  '.git',
  'legacy_archive',
  'coverage',
  'build',
]);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TsModule = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TsNode = any;

function loadTypeScript(workspaceRoot: string): TsModule {
  const candidates = [
    path.join(workspaceRoot, 'White-Caves-Server/node_modules/typescript/lib/typescript.js'),
    path.join(workspaceRoot, 'White-Caves-Frontend/node_modules/typescript/lib/typescript.js'),
    path.join(workspaceRoot, 'Aegis-Sterling/ui/node_modules/typescript/lib/typescript.js'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return require(candidate);
    }
  }
  return require('typescript');
}

function collectSourceFiles(dir: string, acc: string[] = []): string[] {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectSourceFiles(fullPath, acc);
    } else if (/\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith('.d.ts')) {
      acc.push(fullPath);
    }
  }
  return acc;
}

function sha256Short(input: string): string {
  return crypto.createHash('sha256').update(input).digest('hex').slice(0, 12);
}

function classifySymbol(name: string, fileRel: string, nodeKind: string): SymbolKind {
  if (nodeKind === 'class') return 'oop-class';
  if (fileRel.endsWith('.fp.ts')) return 'fp-function';
  if (fileRel.endsWith('.tsx') && /^[A-Z]/.test(name)) return 'react-component';
  if (fileRel.includes('routes') || fileRel.includes('/api/')) return 'api-route';
  return 'export';
}

function extractTsSymbols(
  ts: TsModule,
  filePath: string,
  repo: string,
  workspaceRoot: string
): LedgerSymbol[] {
  const content = fs.readFileSync(filePath, 'utf8');
  const sourceFile = ts.createSourceFile(filePath, content, ts.ScriptTarget.Latest, true);
  const relFile = path.relative(workspaceRoot, filePath).replace(/\\/g, '/');
  const symbols: LedgerSymbol[] = [];

  const hasExportModifier = (node: TsNode): boolean => {
    const mods = ts.canHaveModifiers(node) ? ts.getModifiers(node) : undefined;
    return Boolean(mods?.some((m: TsNode) => m.kind === ts.SyntaxKind.ExportKeyword));
  };

  sourceFile.forEachChild((node: TsNode) => {
    if (!hasExportModifier(node)) return;

    if (ts.isFunctionDeclaration(node) && node.name) {
      const name = node.name.text;
      const sig = node.parameters.map((p: TsNode) => p.getText(sourceFile)).join(',');
      const line = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1;
      symbols.push({
        id: `${repo}:${relFile}#${name}`,
        name,
        kind: classifySymbol(name, relFile, 'function'),
        repo,
        file: relFile,
        line,
        hash: sha256Short(`${name}(${sig})`),
        signature: `${name}(${sig})`,
      });
    } else if (ts.isClassDeclaration(node) && node.name) {
      const name = node.name.text;
      const members = node.members
        .map((m: TsNode) => (m.name ? m.name.getText(sourceFile) : ''))
        .filter(Boolean)
        .join(',');
      const line = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1;
      symbols.push({
        id: `${repo}:${relFile}#${name}`,
        name,
        kind: 'oop-class',
        repo,
        file: relFile,
        line,
        hash: sha256Short(`class:${name}:${members}`),
        signature: `class ${name}{${members}}`,
      });
    } else if (ts.isVariableStatement(node)) {
      for (const decl of node.declarationList.declarations) {
        if (ts.isIdentifier(decl.name)) {
          const name = decl.name.text;
          const line = sourceFile.getLineAndCharacterOfPosition(decl.getStart(sourceFile)).line + 1;
          const kind = classifySymbol(name, relFile, 'var');
          symbols.push({
            id: `${repo}:${relFile}#${name}`,
            name,
            kind,
            repo,
            file: relFile,
            line,
            hash: sha256Short(`${kind}:${name}`),
            signature: `${kind} ${name}`,
          });
        }
      }
    }
  });

  return symbols;
}

function extractPrismaModels(workspaceRoot: string): LedgerSymbol[] {
  const schemaPath = path.join(workspaceRoot, 'White-Caves-Server/prisma/schema.prisma');
  if (!fs.existsSync(schemaPath)) return [];
  const lines = fs.readFileSync(schemaPath, 'utf8').split(/\r?\n/);
  const models: LedgerSymbol[] = [];
  lines.forEach((line, idx) => {
    const match = /^\s*model\s+([A-Za-z0-9_]+)\s*\{/.exec(line);
    if (match) {
      const name = match[1];
      models.push({
        id: `White-Caves-Server:White-Caves-Server/prisma/schema.prisma#${name}`,
        name,
        kind: 'prisma-model',
        repo: 'White-Caves-Server',
        file: 'White-Caves-Server/prisma/schema.prisma',
        line: idx + 1,
        hash: sha256Short(`prisma:${name}`),
        signature: `model ${name}`,
      });
    }
  });
  return models;
}

function jaccardSimilarity(a: string, b: string): number {
  const tokensA = new Set(a.split(/[^A-Za-z0-9_]+/).filter(Boolean));
  const tokensB = new Set(b.split(/[^A-Za-z0-9_]+/).filter(Boolean));
  if (tokensA.size === 0 || tokensB.size === 0) return 0;
  let intersection = 0;
  for (const t of tokensA) {
    if (tokensB.has(t)) intersection++;
  }
  return intersection / (tokensA.size + tokensB.size - intersection);
}

export function detectCollisions(symbols: readonly LedgerSymbol[]): CollisionFinding[] {
  const byName = new Map<string, LedgerSymbol[]>();
  for (const sym of symbols) {
    const list = byName.get(sym.name) ?? [];
    list.push(sym);
    byName.set(sym.name, list);
  }

  const findings: CollisionFinding[] = [];
  for (const [, group] of byName) {
    if (group.length < 2) continue;
    const first = group[0];
    for (let i = 1; i < group.length && findings.length < 250; i++) {
      const other = group[i];
      if (first.repo === other.repo && first.file === other.file) continue;
      const sim = jaccardSimilarity(first.signature, other.signature);
      findings.push({
        symbolA: first.id,
        symbolB: other.id,
        repoA: first.repo,
        repoB: other.repo,
        reason: sim > 0.6 ? 'ast-overlap' : 'duplicate-name',
        similarity: Number(sim.toFixed(2)),
      });
    }
  }
  return findings;
}

function linkRupTriads(workspaceRoot: string, symbols: LedgerSymbol[]): Record<string, string> {
  const rupPath = path.join(workspaceRoot, 'Aegis-Sterling/.agents/rupTriad.index.json');
  const links: Record<string, string> = {};
  if (!fs.existsSync(rupPath)) return links;

  const rupRaw = JSON.parse(fs.readFileSync(rupPath, 'utf8')) as {
    triads?: Array<{
      id?: string;
      a?: string;
      u?: string;
      o?: string;
      m?: string[];
      actor?: string;
      action?: string;
      object?: string;
      symbol?: string;
    }>;
  };
  const byName = new Map(symbols.map(s => [s.name.toLowerCase(), s]));

  for (const triad of rupRaw.triads ?? []) {
    const rupId = triad.id ?? triad.a;
    if (!rupId) continue;
    const candidates = [
      triad.symbol,
      triad.action,
      triad.a,
      triad.o,
      ...(triad.m ?? []),
    ].filter((v): v is string => Boolean(v));
    for (const candidate of candidates) {
      const match = byName.get(candidate.toLowerCase());
      if (match) {
        match.rupId = rupId;
        links[rupId] = match.hash;
        break;
      }
    }
  }
  return links;
}

export function buildAstSymbolLedger(workspaceRoot: string, write = true): SymbolLedger {
  const ts = loadTypeScript(workspaceRoot);
  const symbols: LedgerSymbol[] = [];

  for (const repo of TARGET_REPOS) {
    const repoDir = path.join(workspaceRoot, repo);
    for (const file of collectSourceFiles(repoDir)) {
      symbols.push(...extractTsSymbols(ts, file, repo, workspaceRoot));
    }
  }

  symbols.push(...extractPrismaModels(workspaceRoot));
  const collisions = detectCollisions(symbols);
  const rupLinks = linkRupTriadsFromRegistry(workspaceRoot, symbols);

  const ledger: SymbolLedger = {
    version: '6.1.0',
    generatedAt: new Date().toISOString(),
    repos: [...TARGET_REPOS],
    totalSymbols: symbols.length,
    symbols,
    collisions,
    rupLinks,
  };

  if (write) {
    const outPath = path.join(workspaceRoot, 'Aegis-Sterling/registry/symbol-ledger.json');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(ledger, null, 2), 'utf8');
  }

  return ledger;
}
