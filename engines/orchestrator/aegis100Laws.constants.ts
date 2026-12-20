export type LawScope = 'ALL' | 'FP_ONLY' | 'TSX_ONLY' | 'NON_TEST';

export interface AegisExpansionLaw {
  readonly id: string;
  readonly pillar: string;
  readonly title: string;
  readonly scope: LawScope;
  readonly pattern: RegExp;
  readonly requireAbsenceOf?: RegExp;
}

export const AEGIS_36_EXPANSION_LAWS: readonly AegisExpansionLaw[] = [
  // Pillar 1: Security & Zero-Trust (AEG-065..070)
  { id: 'AEG-065', pillar: 'Security', title: 'No eval() or new Function()', scope: 'ALL', pattern: /\b(?:eval\s*\(|new\s+Function\s*\()/ },
  { id: 'AEG-066', pillar: 'Security', title: 'No dangerouslySetInnerHTML', scope: 'TSX_ONLY', pattern: /dangerouslySetInnerHTML/ },
  { id: 'AEG-067', pillar: 'Security', title: 'No hardcoded secret/API keys', scope: 'ALL', pattern: /(?:sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|BEGIN PRIVATE KEY)/ },
  { id: 'AEG-068', pillar: 'Security', title: 'No raw unsafe SQL interpolation', scope: 'ALL', pattern: /\$queryRawUnsafe|\$executeRawUnsafe/ },
  { id: 'AEG-069', pillar: 'Security', title: 'No TLS rejectUnauthorized: false', scope: 'ALL', pattern: /rejectUnauthorized\s*:\s*false/ },
  { id: 'AEG-070', pillar: 'Security', title: 'No insecure http:// external URLs', scope: 'ALL', pattern: /http:\/\/(?!localhost|127\.0\.0\.1|www\.w3\.org)/ },

  // Pillar 2: Type Safety & Determinism (AEG-071..076)
  { id: 'AEG-071', pillar: 'TypeSafety', title: 'No loose Function/Object wrapper types', scope: 'ALL', pattern: /:\s*(?:Function|Object)\s*[;,)=|&]/ },
  { id: 'AEG-072', pillar: 'TypeSafety', title: 'No chained non-null assertions (!.!.)', scope: 'ALL', pattern: /!\.[A-Za-z0-9_]+!\./ },
  { id: 'AEG-073', pillar: 'TypeSafety', title: 'No var declarations (use const/let)', scope: 'ALL', pattern: /(?:^|\n)\s*var\s+[A-Za-z_]/ },
  { id: 'AEG-074', pillar: 'TypeSafety', title: 'No loose == or != (except null)', scope: 'ALL', pattern: /[^=!<>](?:==|!=)\s*(?!null\b|undefined\b)['"`0-9A-Za-z_]/ },
  { id: 'AEG-075', pillar: 'TypeSafety', title: 'No non-deterministic new Date() in *.fp.ts', scope: 'FP_ONLY', pattern: /\bnew\s+Date\s*\(\s*\)/ },
  { id: 'AEG-076', pillar: 'TypeSafety', title: 'No Math.random() in pure *.fp.ts', scope: 'FP_ONLY', pattern: /\bMath\.random\s*\(/ },

  // Pillar 3: React, UI & Brand Compliance (AEG-077..082)
  { id: 'AEG-077', pillar: 'UI', title: 'No browser alert/confirm/prompt', scope: 'TSX_ONLY', pattern: /(?:window\.|(?<![.\w]))(?:alert|confirm|prompt)\s*\(/ },
  { id: 'AEG-078', pillar: 'UI', title: 'No inline style={{}} in TSX views', scope: 'TSX_ONLY', pattern: /\bstyle=\{\{/ },
  { id: 'AEG-079', pillar: 'UI', title: 'No <style> tags inside TSX', scope: 'TSX_ONLY', pattern: /<style[\s>]/ },
  { id: 'AEG-080', pillar: 'UI', title: 'No document.write or innerHTML =', scope: 'TSX_ONLY', pattern: /\b(?:document\.write|\.innerHTML\s*=)/ },
  { id: 'AEG-081', pillar: 'UI', title: 'No window.location.href = hard reloads', scope: 'TSX_ONLY', pattern: /window\.location\.href\s*=/ },
  { id: 'AEG-082', pillar: 'UI', title: 'No <img> without alt attribute', scope: 'TSX_ONLY', pattern: /<img(?![^>]*\balt=)[^>]*>/ },

  // Pillar 4: Async, Reliability & Performance (AEG-083..088)
  { id: 'AEG-083', pillar: 'Reliability', title: 'setInterval requires clearInterval', scope: 'ALL', pattern: /\bsetInterval\s*\(/, requireAbsenceOf: /\bclearInterval\s*\(/ },
  { id: 'AEG-084', pillar: 'Reliability', title: 'addEventListener requires removeEventListener', scope: 'TSX_ONLY', pattern: /\.addEventListener\s*\(/, requireAbsenceOf: /\.removeEventListener\s*\(/ },
  { id: 'AEG-085', pillar: 'Reliability', title: 'JSON.parse requires try/catch guard', scope: 'ALL', pattern: /\bJSON\.parse\s*\(/, requireAbsenceOf: /\btry\s*\{/ },
  { id: 'AEG-086', pillar: 'Reliability', title: 'No blocking execSync/spawnSync in services', scope: 'ALL', pattern: /\b(?:execSync|spawnSync)\s*\(/ },
  { id: 'AEG-087', pillar: 'Reliability', title: 'No unbounded while (true) loops', scope: 'ALL', pattern: /\bwhile\s*\(\s*true\s*\)/ },
  { id: 'AEG-088', pillar: 'Reliability', title: 'No debugger statements', scope: 'ALL', pattern: /(?:^|\s)debugger\s*;/ },

  // Pillar 5: Clean Code & Maintainability (AEG-089..094)
  { id: 'AEG-089', pillar: 'CleanCode', title: 'No console.debug/trace/dir noise', scope: 'ALL', pattern: /\bconsole\.(?:debug|trace|dir)\s*\(/ },
  { id: 'AEG-090', pillar: 'CleanCode', title: 'No export default in pure *.fp.ts', scope: 'FP_ONLY', pattern: /\bexport\s+default\b/ },
  { id: 'AEG-091', pillar: 'CleanCode', title: 'No CommonJS require() in ESM modules', scope: 'ALL', pattern: /\brequire\s*\(\s*['"]/ },
  { id: 'AEG-092', pillar: 'CleanCode', title: 'No process.exit() in app services/views', scope: 'ALL', pattern: /\bprocess\.exit\s*\(/ },
  { id: 'AEG-093', pillar: 'CleanCode', title: 'No setTimeout(..., 0) race hacks', scope: 'ALL', pattern: /setTimeout\s*\([^,]+,\s*0\s*\)/ },
  { id: 'AEG-094', pillar: 'CleanCode', title: 'No commented-out import/export code', scope: 'ALL', pattern: /\/\/\s*(?:import|export)\s+/ },

  // Pillar 6: Governance & Monorepo Hygiene (AEG-095..100)
  { id: 'AEG-095', pillar: 'Governance', title: 'No Replit artifacts or @replit imports', scope: 'ALL', pattern: /@replit\/|replit\.app|REPL_ID/ },
  { id: 'AEG-096', pillar: 'Governance', title: 'No deprecated mythology naming (AEG-047)', scope: 'ALL', pattern: /\b(?:Bhakti|Brahma|Mahesh|Vishnu|Shiva|Krishna|Ouroboros)\b/ },
  { id: 'AEG-097', pillar: 'Governance', title: 'No relative node_modules imports', scope: 'ALL', pattern: /from\s+['"][^'"]*node_modules/ },
  { id: 'AEG-098', pillar: 'Governance', title: 'No hardcoded localhost in TSX views', scope: 'TSX_ONLY', pattern: /https?:\/\/localhost/ },
  { id: 'AEG-099', pillar: 'Governance', title: 'No unticketed FIXME/HACK comments', scope: 'ALL', pattern: /\/\/\s*(?:FIXME|HACK)(?![^\n]*(?:AEG-|TASK-|#\d+))/ },
  { id: 'AEG-100', pillar: 'Governance', title: 'No empty exported interfaces/classes', scope: 'ALL', pattern: /export\s+class\s+[A-Za-z0-9_]+\s*\{\s*\}/ },
];

export const LEGACY_INLINE_STYLE_EXEMPT: ReadonlySet<string> = new Set([
  'NotificationsDropdown.tsx',
  'SocketHealthBadge.tsx',
  'TopNavbar.tsx',
]);

