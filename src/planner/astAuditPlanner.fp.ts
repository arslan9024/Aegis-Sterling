/**
 * src/planner/astAuditPlanner.fp.ts — AEGIS V6.0 AST File Decomposer & Boundary Planner (Pure FP)
 * Analyzes file limits (< 350 lines), emits 4-way separation blueprints, and audits boundaries.
 */

export interface FileSplitBlueprint {
  readonly originalFile: string;
  readonly originalLines: number;
  readonly proposedParts: readonly {
    readonly suffix: string;
    readonly description: string;
    readonly responsibility: string;
  }[];
}

export interface BoundaryAuditFinding {
  readonly repo: string;
  readonly violationType: 'FORBIDDEN_DIR' | 'OVERSIZED_FILE' | 'SECRET_PATTERN' | 'CONTEXT_POLLUTION';
  readonly target: string;
  readonly detail: string;
}

export function planFileDecomposition(filePath: string, lineCount: number): FileSplitBlueprint | null {
  if (lineCount < 350) return null;

  const isComponent = filePath.endsWith('.tsx') || filePath.includes('/components/');
  
  if (isComponent) {
    return Object.freeze({
      originalFile: filePath,
      originalLines: lineCount,
      proposedParts: Object.freeze([
        { suffix: '.view.tsx', description: 'Pure presentation JSX/TSX', responsibility: 'DOM layout and styles' },
        { suffix: '.logic.ts', description: 'Custom React hook / domain logic', responsibility: 'State handling & actions' },
        { suffix: '.style.ts', description: 'Tailwind classes or CSS definitions', responsibility: 'Visual tokens' },
        { suffix: '.types.ts', description: 'TypeScript interfaces and DTOs', responsibility: 'Data contracts' }
      ])
    });
  }

  return Object.freeze({
    originalFile: filePath,
    originalLines: lineCount,
    proposedParts: Object.freeze([
      { suffix: '.service.ts', description: 'Stateful OOP class / lifecycle', responsibility: 'IO and external services' },
      { suffix: '.fp.ts', description: 'Stateless pure functions', responsibility: 'Domain transforms & calculations' },
      { suffix: '.types.ts', description: 'TypeScript interfaces', responsibility: 'Contract definitions' }
    ])
  });
}

export function auditRepoBoundaries(repoName: string, relativePath: string): BoundaryAuditFinding | null {
  const normalized = relativePath.replace(/\\/g, '/');

  if (repoName === 'White-Caves-Frontend') {
    if (normalized.startsWith('server/') || normalized.startsWith('prisma/') || normalized === 'requirements.txt') {
      return Object.freeze({
        repo: repoName,
        violationType: 'FORBIDDEN_DIR',
        target: relativePath,
        detail: 'AEG-045 Violation: Frontend repo must not contain backend server/prisma or python requirements.'
      });
    }
  }

  if (repoName === 'White-Caves-Server') {
    if (normalized.startsWith('.postman/')) {
      return Object.freeze({
        repo: repoName,
        violationType: 'FORBIDDEN_DIR',
        target: relativePath,
        detail: 'AEG-045 Violation: Server postman resources must be unified into postman/ directory.'
      });
    }
  }

  return null;
}
