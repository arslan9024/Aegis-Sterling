import fs from 'node:fs';
import path from 'node:path';

export interface LinkableSymbol {
  id: string;
  name: string;
  file: string;
  hash: string;
  rupId?: string;
}

interface RegistryNode {
  i: string;
  n: string;
  p: string;
}

interface RupTriadEntry {
  id?: string;
  a?: string;
  u?: string;
  o?: string;
  m?: string[];
  actor?: string;
  action?: string;
  object?: string;
  symbol?: string;
}

function normalizePath(filePath: string): string {
  return filePath.replace(/\\/g, '/').toLowerCase();
}

export function linkRupTriadsFromRegistry(
  workspaceRoot: string,
  symbols: LinkableSymbol[],
): Record<string, string> {
  const rupPath = path.join(workspaceRoot, 'Aegis-Sterling/.agents/rupTriad.index.json');
  const regPath = path.join(workspaceRoot, 'Aegis-Sterling/.agents/registry.index.json');
  const links: Record<string, string> = {};
  if (!fs.existsSync(rupPath)) return links;

  const rupRaw = JSON.parse(fs.readFileSync(rupPath, 'utf8')) as { triads?: RupTriadEntry[] };
  const nodeById = new Map<string, RegistryNode>();
  if (fs.existsSync(regPath)) {
    const regRaw = JSON.parse(fs.readFileSync(regPath, 'utf8')) as { nodes?: RegistryNode[] };
    for (const node of regRaw.nodes ?? []) {
      if (node.i) nodeById.set(node.i, node);
    }
  }

  const byFileAndName = new Map<string, LinkableSymbol>();
  const byName = new Map<string, LinkableSymbol>();
  for (const sym of symbols) {
    const normFile = normalizePath(sym.file);
    const normName = sym.name.toLowerCase();
    byFileAndName.set(`${normFile}::${normName}`, sym);
    if (!byName.has(normName)) byName.set(normName, sym);
  }

  for (const triad of rupRaw.triads ?? []) {
    const rupId = triad.id ?? triad.a;
    if (!rupId) continue;
    const candidates = [
      ...(triad.m ?? []),
      triad.o,
      triad.symbol,
      triad.action,
      triad.a,
    ].filter((v): v is string => Boolean(v));

    for (const candidate of candidates) {
      const regNode = nodeById.get(candidate);
      let match: LinkableSymbol | undefined;
      if (regNode) {
        const key = `${normalizePath(regNode.p)}::${regNode.n.toLowerCase()}`;
        match = byFileAndName.get(key) ?? byName.get(regNode.n.toLowerCase());
      } else {
        match = byName.get(candidate.toLowerCase());
      }
      if (match) {
        match.rupId = rupId;
        links[rupId] = match.hash;
        break;
      }
    }
  }

  return links;
}
