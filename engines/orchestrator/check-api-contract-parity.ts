import fs from 'node:fs';
import path from 'node:path';
import {
  AEGIS_ROOT,
  GOVERNED_FRONTEND_DIRS,
  MONOREPO_ROOT,
  collectSourceFiles,
  isTestFile,
} from './gateTargets.constants.ts';

const OPENAPI_PATH = path.join(AEGIS_ROOT, 'shared', 'contracts', 'openapi.json');
const API_CALL_RE = /['"`](\/api\/[a-zA-Z0-9/_:-]+)['"`]/g;

if (!fs.existsSync(OPENAPI_PATH)) {
  console.error('[AEG-060 API Contract Parity] FAIL: Missing shared/contracts/openapi.json');
  process.exit(1);
}

const openapi = JSON.parse(fs.readFileSync(OPENAPI_PATH, 'utf8')) as {
  paths?: Record<string, unknown>;
};
const registeredPaths = new Set(Object.keys(openapi.paths ?? {}));
const files = collectSourceFiles(GOVERNED_FRONTEND_DIRS).filter(f => !isTestFile(f));
const violations: string[] = [];
let endpointsChecked = 0;

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  for (const match of content.matchAll(API_CALL_RE)) {
    const endpoint = match[1];
    endpointsChecked++;
    if (!registeredPaths.has(endpoint) && !registeredPaths.has(endpoint.replace(/^\/api/, ''))) {
      violations.push(`${path.relative(MONOREPO_ROOT, file)}: unregistered endpoint "${endpoint}"`);
    }
  }
}

if (violations.length > 0) {
  console.error('[AEG-060 API Contract Parity] FAIL: Frontend calls unregistered API endpoints:');
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `[AEG-060 API Contract Parity] PASS: openapi.json valid (${registeredPaths.size} paths) · ${endpointsChecked} governed frontend API calls verified.`,
);
