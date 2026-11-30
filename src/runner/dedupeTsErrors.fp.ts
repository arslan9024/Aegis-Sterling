/**
 * src/runner/dedupeTsErrors.fp.ts — Cascading TypeScript Error Deduplicator (Pure FP)
 * Groups cascading TypeScript compiler diagnostics by root-cause file and primary error code.
 */

export interface RawTsError {
  readonly filePath: string;
  readonly line: number;
  readonly column: number;
  readonly code: string;
  readonly message: string;
}

export interface GroupedRootCauseError {
  readonly filePath: string;
  readonly errorCount: number;
  readonly primaryCode: string;
  readonly sampleMessage: string;
  readonly allErrors: readonly RawTsError[];
}

export function parseTscOutput(rawOutput: string): readonly RawTsError[] {
  const lines = rawOutput.split('\n');
  const errorRegex = /^(.+?)\((\d+),(\d+)\):\s+error\s+(TS\d+):\s+(.+)$/;
  const parsed: RawTsError[] = [];

  for (const line of lines) {
    const match = line.trim().match(errorRegex);
    if (match) {
      parsed.push(Object.freeze({
        filePath: match[1].replace(/\\/g, '/'),
        line: parseInt(match[2], 10),
        column: parseInt(match[3], 10),
        code: match[4],
        message: match[5]
      }));
    }
  }

  return Object.freeze(parsed);
}

export function groupErrorsByRootCause(errors: readonly RawTsError[]): readonly GroupedRootCauseError[] {
  const map = new Map<string, RawTsError[]>();

  for (const err of errors) {
    const existing = map.get(err.filePath) || [];
    existing.push(err);
    map.set(err.filePath, existing);
  }

  const grouped: GroupedRootCauseError[] = [];
  for (const [filePath, fileErrors] of map.entries()) {
    grouped.push(Object.freeze({
      filePath,
      errorCount: fileErrors.length,
      primaryCode: fileErrors[0].code,
      sampleMessage: fileErrors[0].message,
      allErrors: Object.freeze([...fileErrors])
    }));
  }

  // Sort by highest error count first
  return Object.freeze(grouped.sort((a, b) => b.errorCount - a.errorCount));
}
