/**
 * folderOrganization.rule.ts — AEG-042 Atomic Folder Organization Rule
 *
 * Enforces predictable, 12-Way folder structure for feature/domain modules:
 *   - Barrel entrypoint: `index.ts` (or `index.tsx`)
 *   - Contracts & static: `*.types.ts`, `*.constants.ts`, `*.data.ts`
 *   - Paradigm-separated logic: `*.fp.ts` (pure), `*.io.ts` (I/O), `*.service.ts` (OOP)
 *   - UI & hooks: `*.tsx`, `hooks/use*.ts`
 *   - Tests: `*.test.ts(x)` or `__tests__/`
 */

export const CANONICAL_FOLDER_BUCKETS = [
  'types',
  'constants',
  'data',
  'fp',
  'io',
  'service',
  'hooks',
  'view',
  'styles',
  'tests',
] as const;

export type FolderBucket = (typeof CANONICAL_FOLDER_BUCKETS)[number];

export interface FolderOrganizationResult {
  readonly ok: boolean;
  readonly hasBarrel: boolean;
  readonly missingRecommended: readonly string[];
  readonly strayFiles: readonly string[];
}

const BARREL_RE = /^index\.(ts|tsx|js|mjs)$/;
const RECOGNIZED_FILE_RE =
  /\.(types|constants|data|fp|io|service|test|spec|styles|style)\.(ts|tsx|js|mjs|css)$|^use[A-Z].*\.ts$|\.tsx$|\.css$|^index\.(ts|tsx|js|mjs)$/;

export function evaluateFolderOrganization(
  fileNames: readonly string[],
): FolderOrganizationResult {
  const hasBarrel = fileNames.some((f) => BARREL_RE.test(f));
  const strayFiles = fileNames.filter((f) => !RECOGNIZED_FILE_RE.test(f));
  const missingRecommended: string[] = [];

  if (!hasBarrel) {
    missingRecommended.push('index.ts');
  }

  return {
    ok: hasBarrel && strayFiles.length === 0,
    hasBarrel,
    missingRecommended,
    strayFiles,
  };
}
