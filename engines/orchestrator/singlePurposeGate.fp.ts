import fs from 'node:fs';

export type SinglePurposeViolationKind =
  | 'MIXED_PARADIGM_FP_WITH_CLASS'
  | 'MIXED_PARADIGM_SERVICE_WITH_EXPORTS'
  | 'MULTIPLE_EXPORTED_CLASSES'
  | 'RUNTIME_CODE_IN_TYPES_FILE';

export interface SinglePurposeViolation {
  file: string;
  kind: SinglePurposeViolationKind;
  detail: string;
}

/**
 * Pure FP evaluator checking whether a source file violates the Atomic Single-Purpose File Law.
 */
export function evaluateSinglePurposeFile(
  filePath: string,
  content: string,
): SinglePurposeViolation[] {
  const violations: SinglePurposeViolation[] = [];
  const normalized = filePath.replace(/\\/g, '/');

  if (normalized.endsWith('.fp.ts')) {
    if (/\bexport\s+class\b|\bclass\s+[A-Z]/.test(content)) {
      violations.push({
        file: filePath,
        kind: 'MIXED_PARADIGM_FP_WITH_CLASS',
        detail: '*.fp.ts must contain pure functions only (no class declarations).',
      });
    }
  }

  if (normalized.endsWith('.service.ts')) {
    const classMatches = content.match(/\bexport\s+class\b/g) ?? [];
    if (classMatches.length > 1) {
      violations.push({
        file: filePath,
        kind: 'MULTIPLE_EXPORTED_CLASSES',
        detail: `*.service.ts should export at most 1 class (found ${classMatches.length}).`,
      });
    }
    if (classMatches.length === 1 && /\bexport\s+(?:async\s+)?function\b/.test(content)) {
      violations.push({
        file: filePath,
        kind: 'MIXED_PARADIGM_SERVICE_WITH_EXPORTS',
        detail: '*.service.ts mixes an OOP class with standalone exported functions.',
      });
    }
  }

  if (normalized.endsWith('.types.ts')) {
    if (/\bexport\s+(?:async\s+)?function\b|\bexport\s+class\b/.test(content)) {
      violations.push({
        file: filePath,
        kind: 'RUNTIME_CODE_IN_TYPES_FILE',
        detail: '*.types.ts must contain only type/interface declarations.',
      });
    }
  }

  return violations;
}

export function auditSinglePurposeFiles(files: readonly string[]): SinglePurposeViolation[] {
  const all: SinglePurposeViolation[] = [];
  for (const file of files) {
    try {
      const content = fs.readFileSync(file, 'utf8');
      all.push(...evaluateSinglePurposeFile(file, content));
    } catch {
      // Skip unreadable files
    }
  }
  return all;
}
