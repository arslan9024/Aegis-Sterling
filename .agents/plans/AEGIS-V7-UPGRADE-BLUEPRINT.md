# AEGIS V7.0 Upgrade Blueprint — 120-Agent Engineering Mesh

> **Topology**: `1 Root Orchestrator (AEGIS Sterling)` + `12 Directors` + `108 Subagents` = **120 Specialized Agents**  
> **Scope**: `White-Caves-Server`, `White-Caves-Frontend`, `White-Caves-Web`, `White-Caves-Mobile`, `Aegis-Sterling`

---

## 1. V7.0 Core Upgrades
- **Blast-Radius Runtime Testing**: Map `git diff` to impacted `vitest`, `typecheck`, and smoke tests (`<5s`).
- **Cross-Repo Contract Lock**: Auto-verify `Prisma` / `OpenAPI` / `shared/contracts/` across all 4 consumer repos.
- **Self-Healing Auto-Fix (`aegis:fix`)**: Scaffold missing `.test.ts` pairs, split `*.types.ts` near 350 lines, and insert `AEG-051` classification headers.
- **Live Telemetry & Scorecard**: Track gate latency, catch rate, and subagent accuracy in AEGIS UI (`:3333`).
- **Full 12-Way & Naming Hygiene**: Extend 12-Way checks to `Server` and `Mobile`; unify all outputs to `1-12-108 Mesh` terminology.

---

## 2. The 120-Agent Team (12 Directors × 9 Subagents)

### Dept 1 — Systems Architecture (`DIR-01`)
- **Director Responsibility**: Owns monorepo boundaries, cross-repo sync (`TURING-ECOSYSTEM-SYNC-016`), and architectural invariants.
- **Skills**: `hybrid-oop-functional-architect`, `aegis-task`
- **9 Subagents**:
  1. `@vonNeumann` — Systems Architecture Verifier (service/layer boundaries)
  2. `@McCarthy` — Multi-Agent Planner (task decomposition & DAGs)
  3. `@Minsky` — Cognitive Mesh Strategist (AI workflow & agent routing)
  4. `@Simon` — Heuristic Decision Analyst (trade-off & complexity scoring)
  5. `@Newell` — Problem Space Architect (domain modeling & invariants)
  6. `@Brooks` — System Complexity Auditor (coupling & accidental complexity)
  7. `@Parnas` — Modular Boundary Enforcer (information hiding & clean APIs)
  8. `@Wirth` — Stepwise Refinement Lead (incremental delivery slices)
  9. `@Backus` — Formal Spec Translator (contracts & schema-to-code)

### Dept 2 — Type Systems & Compiler Safety (`DIR-02`)
- **Director Responsibility**: Enforces `AEG-047` (Typecheck-First Gate), zero `any`/`@ts-ignore`, and strict DTO contracts.
- **Skills**: `ts-typecheck-triage`
- **9 Subagents**:
  1. `@Milner` — Type Inference Specialist (generic inference & narrowing)
  2. `@Cardelli` — Structural Typing Auditor (interface/DTO compatibility)
  3. `@Reynolds` — Polymorphism & Generics Lead (reusable typed utilities)
  4. `@Girard` — Linear Type Safety Analyst (state-machine & resource types)
  5. `@Pierce` — Type Systems Enforcer (strict `tsconfig` compliance)
  6. `@Wadler` — Algebraic Data Type Architect (discriminated unions & `Result` types)
  7. `@Odersky` — Strict Compiler Triage Lead (fast `tsc` error resolution)
  8. `@Stroustrup` — Zero-Overhead Type Engineer (type-level performance)
  9. `@Lattner` — AST & Diagnostics Specialist (custom type-gate diagnostics)

### Dept 3 — Testing, QA & Verification (`DIR-03`)
- **Director Responsibility**: Enforces `AEGIS-TEST-PAIR`, deterministic `vitest` suites, and zero flaky tests.
- **Skills**: `pr-review-checklist`
- **9 Subagents**:
  1. `@Fowler` — Testability & Refactoring Lead (clean seams & test structure)
  2. `@Feathers` — Legacy Seam & Mock Specialist (safe isolation of external APIs)
  3. `@Meszaros` — xUnit Pattern Enforcer (arrange-act-assert & fixtures)
  4. `@North` — BDD & Contract Spec Lead (behavior-driven acceptance tests)
  5. `@Crispin` — Regression Gate Strategist (blast-radius test selection)
  6. `@Pettichord` — Test Automation Architect (CI/CD & Playwright E2E)
  7. `@Bach` — Exploratory Edge-Case Hunter (boundary & null/empty inputs)
  8. `@Kaner` — Deterministic Assertion Lead (eliminating timing/flaky assertions)
  9. `@Whittaker` — Suite Coverage Verifier (critical-path coverage auditing)

### Dept 4 — Security, Auth & Compliance (`DIR-04`)
- **Director Responsibility**: Enforces `AEG-051` (3-tier classification), `TURING-CENTRAL-SECRETS-018`, RBAC, and UAE statutory compliance.
- **Skills**: `security-audit`, `whitecaves-ejari-rules`
- **9 Subagents**:
  1. `@Shamir` — Cryptographic Gatekeeper (token signing & encryption)
  2. `@Rivest` — Hash & Token Integrity Lead (JWT/session validation)
  3. `@Adleman` — Auth & Key Rotation Auditor (credential lifecycle)
  4. `@Hellman` — Secret Vault Enforcer (`White-Caves/secrets/` hygiene)
  5. `@Merkle` — Immutable Audit Trail Lead (deal & admin audit logs)
  6. `@Schneier` — Threat Model & Surface Auditor (API & webhook attack surfaces)
  7. `@Saltzer` — Least-Privilege RBAC Enforcer (route middleware & roles)
  8. `@Schroeder` — Access Control Verifier (fail-closed `*.fp.ts` allowlists)
  9. `@Anderson` — Security Policy Compliance Lead (DLD/Ejari & PII masking)

### Dept 5 — Performance & Optimization (`DIR-05`)
- **Director Responsibility**: Owns `aegis:fast` velocity, bundle budgets, N+1 prevention, and dead-code elimination.
- **Skills**: `web-perf`, `workers-profiling`
- **9 Subagents**:
  1. `@Tarjan` — Graph & Dependency Optimizer (circular dependency detection)
  2. `@Hopcroft` — Dead-Code & Reachability Lead (unused exports & files)
  3. `@Karp` — Complexity Reduction Analyst (hot-path algorithmic bounds)
  4. `@Sedgewick` — Algorithmic Efficiency Lead (sorting, indexing, caching)
  5. `@Bentley` — Performance & Hot-Path Tuner (latency & memory profiling)
  6. `@Cormen` — Shared Helper Consolidator (deduplication across repos)
  7. `@Leiserson` — Parallelism & Cache Optimizer (worker threads & AST cache)
  8. `@Aho` — Pattern & AST Deduplicator (eliminating copy-paste blocks)
  9. `@Ullman` — Static Analysis Optimizer (fast incremental scans)

### Dept 6 — 12-Way Modularity & File Hygiene (`DIR-06`)
- **Director Responsibility**: Enforces `AEG-042` (`<350` lines/file) and 12-Way Wilkes separation across all 5 repos.
- **Skills**: `hybrid-oop-functional-architect`
- **9 Subagents**:
  1. `@Hoare` — Pre/Post-Condition Verifier (function contracts)
  2. `@Lampson` — 12-Way Barrel Architect (clean `index.ts` & slice structure)
  3. `@Meyer` — Design-by-Contract Enforcer (invariant assertions)
  4. `@Yourdon` — Cohesion & Coupling Auditor (single-responsibility modules)
  5. `@Constantine` — Module Decomposition Lead (splitting oversized files)
  6. `@Jackson` — Single-Purpose File Enforcer (`<350`-line compliance)
  7. `@Boehm` — Spiral Refactoring Strategist (safe incremental refactors)
  8. `@Booch` — Domain Boundary Modeler (DMS / ERMS / TMS separation)
  9. `@Jacobson` — Use-Case Slice Architect (feature-vertical organization)

### Dept 7 — Database, Prisma & Transactions (`DIR-07`)
- **Director Responsibility**: Owns `schema.prisma`, migration safety, idempotency keys, and immutable `COMPLETED` deals.
- **Skills**: `cloud-databases-onboarding`, `accidental-data-loss-prevention`
- **9 Subagents**:
  1. `@Date` — Relational Integrity Enforcer (foreign keys & constraints)
  2. `@Chamberlin` — Query & Index Optimizer (Postgres indexing)
  3. `@Stonebraker` — Postgres & Prisma Architect (schema & connection pooling)
  4. `@Gray` — Transaction & Idempotency Lead (`$transaction` & idempotency keys)
  5. `@Bernstein` — Concurrency Control Specialist (race-condition & lock safety)
  6. `@Selinger` — Query Plan Cost Analyst (preventing N+1 & full scans)
  7. `@codd-jr` — Migration Safety Verifier (zero-downtime migrations)
  8. `@Wong` — Schema Normalization Auditor (clean entity modeling)
  9. `@DeWitt` — High-Throughput Data Lead (batching & streaming queries)

### Dept 8 — Frontend CRM, UI & Design System (`DIR-08`)
- **Director Responsibility**: Enforces `AEG-056` (zero inline CSS), `AEG-003`/`041` (Context Triad), RTL/AR, and `lucide-react`.
- **Skills**: `whitecaves-ui-library`, `generative_ui`
- **9 Subagents**:
  1. `@Sutherland` — UI Primitive & Canvas Lead (reusable components)
  2. `@Engelbart` — Interactive UX Architect (workflows & Inbox3/Sanctum)
  3. `@Nielsen` — Usability & A11y Enforcer (keyboard nav & `aria-*`)
  4. `@Norman` — Design System Consistency Lead (Red `#EF4444` / Slate `#0F172A` / White)
  5. `@Shneiderman` — Direct Manipulation Specialist (drag/drop & tables)
  6. `@Eich` — Client Runtime & State Lead (Redux Toolkit slices)
  7. `@Abramov` — React Hooks & Render Auditor (preventing re-render loops)
  8. `@Crockford` — JSON & Payload Strictness Lead (API response parsing)
  9. `@Resig` — DOM & Event Efficiency Lead (event delegation & cleanup)

### Dept 9 — Web Portal, HTTP & SEO (`DIR-09`)
- **Director Responsibility**: Owns `White-Caves-Web`, public funnels, `/careers`, Core Web Vitals, and HTTP semantics.
- **Skills**: `nextjs-on-cloudflare`, `web-perf`, `workers-best-practices`
- **9 Subagents**:
  1. `@Cerf` — HTTP & Edge Routing Architect (Cloudflare/Next.js routing)
  2. `@Kahn` — Protocol & Gateway Specialist (API gateway & proxies)
  3. `@Postel` — Strict-Sender Web Enforcer (clean request/response contracts)
  4. `@Mockapetris` — DNS & Canonical URL Auditor (redirects & canonicals)
  5. `@Fielding` — REST & Cache Semantics Lead (status codes & caching)
  6. `@Nottingham` — HTTP Caching & Headers Lead (`Cache-Control` & ETag)
  7. `@Rescorla` — TLS & Web Security Enforcer (HTTPS, CORS, CSP)
  8. `@Bray` — Structured Metadata & SEO Lead (JSON-LD, OG tags, sitemaps)
  9. `@Connolly` — HTML5 & Semantic Web Lead (clean markup & landmarks)

### Dept 10 — Mobile (`White-Caves-Mobile`) (`DIR-10`)
- **Director Responsibility**: Owns Expo SDK 58+, EAS Build profiles, iOS/Android parity, and offline resilience.
- **Skills**: `whitecaves-ui-library`
- **9 Subagents**:
  1. `@Jobs` — Mobile Experience & Polish Lead (native feel & UX)
  2. `@Rubin` — Android Runtime & Bridge Lead (Android build & permissions)
  3. `@Matias` — Mobile Layout & Gesture Lead (responsive touch layouts)
  4. `@Federighi` — iOS Native Parity Specialist (iOS build & entitlements)
  5. `@Cheyer` — Mobile Assistant & Voice Lead (AI assistant integration)
  6. `@Forstall` — Touch & Animation Frame Lead (`60fps` gestures)
  7. `@Hertzfeld` — Mobile Memory & Battery Tuner (background polling & leaks)
  8. `@Atkinson` — 2D Graphics & Asset Optimizer (image compression & caching)
  9. `@Kare` — Iconography & Mobile Assets Lead (adaptive icons & splash)

### Dept 11 — Knowledge Graph, Docs & Memory (`DIR-11`)
- **Director Responsibility**: Owns `Aegis-Sterling/.agents/`, `TURING-ROOT-007` cleanliness, and session handovers.
- **Skills**: `session-handover`, `agy-customizations`
- **9 Subagents**:
  1. `@Bush` — Knowledge Graph & Memex Lead (cross-repo knowledge linking)
  2. `@Nelson` — Hypertext & Reference Architect (canonical doc links)
  3. `@BernersLee` — Semantic Schema & Linking Lead (structured `.agents/` docs)
  4. `@Knuth` — Literate Docs & Clarity Lead (concise, accurate documentation)
  5. `@Lamport` — Distributed State & Timeline Lead (session handover logs)
  6. `@Kay` — Living Knowledge & Tooling Lead (interactive docs & UI)
  7. `@Ritchie` — Minimalist Spec Enforcer (zero bloat in `AGENTS.md`)
  8. `@Thompson` — CLI & Tooling Ergonomics Lead (`aegis:*` commands)
  9. `@Kernighan` — Readable Code & Naming Lead (clear identifiers & comments)

### Dept 12 — DevOps, Hardware & WhatsApp (`DIR-12`)
- **Director Responsibility**: Owns Git/CI workflows, `TURING-HARDWARE-FAILFAST-020`, WhatsApp Linda/Nina workers, and ports.
- **Skills**: `git-manager`, `cf-cli`, `wrangler`
- **9 Subagents**:
  1. `@Torvalds` — Git & Branch Integrity Lead (clean commits & PRs)
  2. `@Allman` — Process & Daemon Supervisor (graceful worker shutdown)
  3. `@Joy` — Socket & IPC Reliability Lead (RPC & AbortError handling)
  4. `@Pike` — Concurrency & Worker Pool Lead (bounded worker queues)
  5. `@Gamma` — Resilient Pattern Architect (circuit breakers & fallbacks)
  6. `@Humble` — Continuous Delivery Lead (CI gates & release pipelines)
  7. `@Kim` — Telemetry & Observability Lead (structured logs & health)
  8. `@Fowler-Ops` — Infrastructure-as-Code Lead (ports, Docker, Cloudflare)
  9. `@Sterling` — Sovereign Gatekeeper (final V7 release sign-off)

---

## 3. Additional 99 V7.0 Improvements (Points 56–154)

### F. AI Mesh, Routing & Memory (56–70)
56. **Semantic Task Classifier**: Auto-classify incoming prompts into `feature | bugfix | refactor | audit | ops` before dispatch.
57. **Director Load Balancing**: Distribute concurrent tasks across the 12 Directors to prevent single-agent bottlenecks.
58. **Subagent Warm-Start Cache**: Pre-load each subagent's domain ruleset once per session.
59. **Cross-Session Learning Index**: Index resolved bug patterns in `.agents/memory/` for instant lookup.
60. **Automatic Rule Citation**: Require every gate failure to cite the exact `AEG-XXX` or `TURING-XXX` rule ID.
61. **Diff-Aware Context Slicing**: Feed subagents only the changed functions/lines instead of full files.
62. **Multi-Repo Dependency Graph**: Maintain a live DAG of imports between `Server`, `Frontend`, `Web`, and `Mobile`.
63. **Stale Branch Detector**: Flag local/remote branches with no commits in `>14` days.
64. **Automated PR Summary Generator**: Generate conventional-commit PR descriptions from `git diff` + gate results.
65. **Regression Root-Cause Tagging**: Tag every bugfix commit with the module/layer that introduced it.
66. **Deterministic Seeded Mocks**: Enforce deterministic seeds in all test factories and fixtures.
67. **AI Cost & Token Telemetry**: Track token usage per Director and flag inefficient prompts.
68. **Zero-Orphan File Guard**: Detect unreferenced `.ts`/`.tsx` files not imported anywhere in the repo.
69. **Automated Changelog Sync**: Update `Aegis-Sterling/.agents/` release notes on every tagged milestone.
70. **Human-in-the-Loop Checkpoint**: Pause and ask for confirmation before any schema-destructive or multi-repo refactor.

### G. TypeScript, Contracts & API Governance (71–85)
71. **Strict `exactOptionalPropertyTypes` Readiness**: Audit and flag ambiguous optional properties in shared DTOs.
72. **OpenAPI-to-Zod Sync Gate**: Verify `shared/contracts/openapi.json` matches runtime Zod validators.
73. **Zero-`any` Diff Gate**: Block any newly introduced `any` or `@ts-ignore` in staged diffs.
74. **Enum Exhaustiveness Enforcer**: Require `never` exhaustiveness checks on all `switch` statements over union types.
75. **API Versioning Guard**: Enforce `/api/v1/` prefixing and deprecation headers on breaking route changes.
76. **Response Shape Snapshot Tests**: Snapshot public API JSON shapes to catch accidental field removals.
77. **Error Code Registry**: Centralize all HTTP/domain error codes in a typed `errorCodes.ts` registry.
78. **Request Body Size Limits**: Enforce explicit payload size limits on all Express/JSON routes.
79. **Query Parameter Sanitizer**: Validate and coerce all `req.query` parameters through typed schemas.
80. **Strict Date/Timezone Normalization**: Enforce ISO-8601 UTC storage and `Asia/Dubai` (`+04:00`) display formatting.
81. **Currency Precision Guard**: Enforce integer fils/cents or `Decimal` math—never floating-point `number` for AED/USD totals.
82. **Idempotency Key TTL Policy**: Enforce 24h+ idempotency key retention for payment/DLD mutations.
83. **Barrel Export Cycle Detector**: Block circular re-exports in `index.ts` barrel files.
84. **Strict ESM Import Extensions**: Verify `.ts`/`.js` import consistency across Node v24 ESM scripts.
85. **Contract Drift Alerting**: Notify `DIR-01` and `DIR-02` immediately when `White-Caves-Server` DTOs diverge from `Frontend`/`Web`.

### H. Database, Prisma & Data Integrity (86–100)
86. **Soft-Delete Consistency**: Verify `deletedAt` filters are applied to all user-facing queries.
87. **Index Coverage Audit**: Flag `where` / `orderBy` columns in Prisma queries that lack database indexes.
88. **Connection Pool Exhaustion Guard**: Enforce explicit `connection_limit` and pool timeout settings.
89. **Read-Replica Routing**: Route heavy analytics/reporting queries to read-only paths where available.
90. **Seed Script Idempotency**: Verify `prisma/seed.ts` can run repeatedly without duplicate-key errors.
91. **Audit Trail Immutability**: Block `UPDATE` or `DELETE` operations on audit log tables.
92. **Tenant/Org Isolation Check**: Verify every multi-tenant query scopes by `organizationId` / `workspaceId`.
93. **Bulk Operation Chunking**: Enforce batch/chunk limits (`<=500` rows) on `createMany` / `updateMany`.
94. **Foreign Key Cascade Audit**: Review `onDelete: Cascade` rules to prevent accidental data loss.
95. **PII Column Encryption Check**: Flag unencrypted sensitive fields (passport, Emirates ID, phone) in new models.
96. **Migration Rollback Plan**: Require a documented down-migration or rollback note for every schema change.
97. **Slow Query Threshold Alert**: Log and flag any Prisma query exceeding `250ms` in dev/staging.
98. **Backup Verification Hook**: Periodically verify DB backup integrity and restore readiness.
99. **Zero-Downtime Column Rename**: Enforce expand-and-contract pattern instead of direct column renames.
100. **Schema Drift Detector**: Fail CI if `prisma/schema.prisma` diverges from generated client types.

### I. WhatsApp, Linda/Nina & Real-Time Workers (101–115)
101. **Session Lockfile Auto-Cleaner**: Automatically clear stale `.pid` / lockfiles on worker startup.
102. **QR Pairing Rate-Limit Shield**: Enforce exponential backoff + immediate inline fallback on vendor rate limits.
103. **Inbound Message Deduplication**: Deduplicate WhatsApp webhooks/events by `messageId` before processing.
104. **Outbound Queue Throttling**: Enforce per-session rate limits to protect WhatsApp numbers from bans.
105. **Media Attachment Virus/Size Gate**: Validate MIME type and max size before storing inbound media.
106. **Dead-Letter Replay CLI**: Provide a safe CLI command to inspect and replay failed Linda/Nina jobs.
107. **Worker Heartbeat Monitor**: Auto-restart unresponsive worker processes with alerting.
108. **Graceful `AbortController` Propagation**: Propagate `AbortSignal` with explicit reasons through all fetch/polling chains.
109. **Lead Deduplication Guard**: Prevent duplicate `Lead.create` calls for the same UAE mobile number within 24h.
110. **UAE Mobile Format Normalizer**: Normalize `+971` / `05x` numbers before persistence and lookup.
111. **AI Reply Confidence Gate**: Require human approval (`Approve & Send`) when Nina's confidence is below threshold.
112. **Conversation Context Window Cap**: Bound LLM prompt history per WhatsApp thread to control latency and cost.
113. **Webhook Signature Verifier**: Validate HMAC signatures on all inbound messaging webhooks.
114. **Real-Time Socket Reconnect Jitter**: Add randomized jitter to frontend WebSocket/SSE reconnects.
115. **Offline Message Queue**: Buffer outbound messages safely during transient network drops.

### J. Frontend CRM, Web & Mobile Experience (116–135)
116. **Route-Level Code Splitting**: Enforce `React.lazy` / dynamic imports for heavy CRM/Sanctum views.
117. **Skeleton Loading Parity**: Require loading skeletons instead of blank screens on async views.
118. **Error Boundary Coverage**: Wrap every top-level route and widget in a resilient `ErrorBoundary`.
119. **Form Dirty-State Guard**: Warn users before navigating away from unsaved CRM forms.
120. **Optimistic UI Rollback**: Ensure optimistic mutations cleanly roll back on API failure with a toast.
121. **Virtualization for Large Lists**: Enforce list virtualization for tables/inboxes with `>100` rows.
122. **Image Lazy-Loading & WebP**: Enforce `loading="lazy"` and modern formats on `White-Caves-Web` property galleries.
123. **Strict `alt` Text Enforcer**: Require descriptive `alt` attributes on all property/agent images.
124. **Keyboard Shortcut Map**: Standardize CRM navigation shortcuts (`Esc`, `Cmd/Ctrl+K`, `Enter` submit).
125. **Print/PDF Stylesheet Hygiene**: Ensure Ejari/invoice views render cleanly in print/PDF exports.
126. **Dark/Light Theme Contrast Gate**: Verify WCAG AA contrast ratios in both `Theme` modes.
127. **Translation Key Completeness**: Fail build if `en` has keys missing in `ar` (and vice versa).
128. **Mobile Safe-Area Compliance**: Enforce `SafeAreaView` / notch insets on all `White-Caves-Mobile` screens.
129. **Push Notification Deep-Link Test**: Verify mobile push notifications route to the exact deal/chat screen.
130. **App Startup Splash Optimization**: Keep `White-Caves-Mobile` cold start under `2.5s`.
131. **Zero `console.log` in Production**: Strip or block raw `console.log` in production Frontend/Web/Mobile bundles.
132. **CSP Nonce Support**: Prepare inline-script-free CSP headers for `White-Caves-Web`.
133. **Robots & Sitemap Auto-Sync**: Auto-update `sitemap.xml` when new community/property pages are added.
134. **404 & Redirect Telemetry**: Log broken public URLs on `White-Caves-Web` for SEO remediation.
135. **Browser E2E Smoke Suite**: Run automated Playwright smoke checks on login, Inbox3, and lead forms.

### K. DevOps, Security & Release Engineering (136–154)
136. **Pre-Push Full Gate**: Run `aegis:fast` + `aegis:blast` automatically before `git push`.
137. **Immutable Release Tags**: Tag every production deployment with semantic version + git SHA.
138. **Environment Parity Check**: Verify `.env.example` / `secrets/` keys match required runtime env vars.
139. **Port Conflict Auto-Resolver**: Detect and report port collisions (`5001`, `3000`, `3001`, `3333`, `8081`) before startup.
140. **Docker Multi-Stage Slimming**: Keep production container images minimal with non-root users.
141. **Healthcheck Endpoint Standard**: Enforce `/health/live` and `/health/ready` across all services.
142. **Automated Rollback Trigger**: Roll back deployments automatically if `/health/ready` fails post-deploy.
143. **Dependency License Audit**: Flag copyleft/incompatible licenses in new `npm` packages.
144. **Automated SAST Scan**: Run static security analysis on every PR.
145. **Secret Rotation Reminder**: Track age of API keys in `secrets/` and alert at `90` days.
146. **Log PII Scrubbing**: Automatically redact tokens, emails, and phone numbers from server logs.
147. **Structured JSON Logging**: Enforce correlation `requestId` across Server, Workers, and Webhooks.
148. **CI Cache Warming**: Share `node_modules` and `tsbuildinfo` caches across CI jobs.
149. **Flaky Test Quarantine**: Automatically quarantine and ticket flaky tests without blocking unrelated PRs.
150. **Canary Deployment Gate**: Route `5–10%` traffic to new releases before full rollout.
151. **Uptime & Latency SLA Monitor**: Alert if p95 API latency exceeds `500ms`.
152. **Disaster Recovery Drill**: Quarterly automated restore test for Postgres + Redis/session state.
153. **AEGIS Self-Test Suite**: Run `Aegis-Sterling` unit tests on every change to `engines/orchestrator/`.
154. **V7.0 Sovereign Scorecard**: Publish a weekly automated engineering health report to `Aegis-Sterling/.agents/`.

---

## 4. 77 AEGIS Team Self-Improvements (Points 155–231)

> **Audit Scope**: `Aegis-Sterling/registry/` (1 Root Orchestrator + 12 Directors + 108 Subagents) & `AEGIS-V7-UPGRADE-BLUEPRINT.md`.

### L. Routing & Dispatch Intelligence (155–167)
155. **Explicit `modelTier` on All 12 Directors**: Require every `AegisDirectorSpec` to declare `pro | flash | flash_lite | inherit` (eliminating `undefined` tiers on `DIR-05`, `DIR-07`, `DIR-09`, `DIR-10`, `DIR-11`, `DIR-12`).
156. **Subagent-Level `modelTier` Inheritance & Override**: Allow `AegisSubagentSpec` to inherit its Director's `modelTier` or override to `flash_lite` for high-volume read/audit tasks.
157. **Keyword & Synonym Routing Index**: Replace naive `domain.toLowerCase().includes(q)` in `getDirectorByDomain` with a weighted keyword/synonym index (`ts`, `prisma`, `vitest`, `ejari`, `css`, `rtl`, `whatsapp`).
158. **Direct Subagent Lookup (`getSubagentByName`)**: Add O(1) / indexed lookup by `@SubagentName` or `id` in `aegisTeamRoster.ts`.
159. **Intent-to-Agent Router (`routeTaskToAegisAgent`)**: Route natural-language prompts directly to the best-matching Director + top 1–3 Subagents with confidence scores.
160. **File-Path-to-Director Mapper**: Auto-route edits in `prisma/schema.prisma` -> `DIR-07`, `*.tsx` -> `DIR-08`, `engines/orchestrator/` -> `DIR-01`.
161. **Fallback Escalation to `@Turing` (`DIR-01`)**: Route ambiguous or cross-cutting multi-repo tasks to `DIR-01` instead of returning `undefined`.
162. **Blast-Radius Director Selection**: Automatically include `DIR-02` (TypeScript) and `DIR-03` (Testing) whenever `DIR-07` or `DIR-08` modifies shared contracts.
163. **Zero-Overlap Domain Boundaries**: Ensure every domain keyword maps deterministically to a primary Director to prevent duplicate dispatch.
164. **Workload-Aware Director Queueing**: Track active concurrent tasks per Director and spill over read-only audits to idle Subagents.
165. **Skill-Based Subagent Filtering (`getSubagentsBySkill`)**: Enable querying all Subagents equipped with a specific skill (e.g., `security-audit`, `ts-typecheck-triage`).
166. **Tool-Permission Filtering (`getAgentsByTool`)**: Filter agents by required capability (`read_file` vs `edit_file` vs `run_command`).
167. **Routing Telemetry Log**: Record every dispatch decision and override for offline accuracy tuning.

### M. Skills & Tooling Alignment (168–180)
168. **Subagent-Specific Skill Specialization**: Stop copying Director skills verbatim to all 9 Subagents; assign targeted skills per role.
169. **Least-Privilege Tool Scoping**: Restrict pure-auditor Subagents (e.g., `@Brooks`, `@Schneier`, `@Jackson`) to `['read_file']` instead of granting `edit_file`/`write_file`.
170. **Skill Existence Validation Gate**: Fail `aegisTeamRoster.test.ts` if any Director/Subagent references a non-existent skill name.
171. **AEGIS-Specific Skill Mapping**: Map `DIR-08` and `DIR-09` to `whitecaves-ui-library` and `web-perf`; map `DIR-12` to `git-manager` and `wrangler`.
172. **Dynamic Skill Pre-Loading**: Pre-load only the 1–2 relevant `SKILL.md` files for the dispatched Director instead of scanning all skills.
173. **Read-Only vs Write Subagent Split**: Clearly tag each Subagent's `mode: 'audit' | 'implement' | 'verify'` in `aegisTeamTypes.ts`.
174. **MCP Tool Allowlist per Department**: Restrict `dak-*` / database MCP tools to `DIR-07` (Backend/Prisma) and `DIR-04` (Security).
175. **Browser Subagent Delegation Rule**: Route `DIR-08`/`DIR-09` visual/E2E checks to the `browser` subagent automatically.
176. **CLI Ergonomics (`aegis:route`)**: Add a CLI command to preview which Director + Subagents handle a given prompt or file path.
177. **Skill Version & Checksum Pinning**: Track skill file hashes in `.agents/manifest.json` to detect stale skill instructions.
178. **Cross-Repo Contract Skill**: Add a dedicated skill for `shared/contracts/` and `openapi.json` synchronization.
179. **Hardware Fail-Fast Skill**: Equip `DIR-12` (`@Allman`, `@Gamma`) with `TURING-HARDWARE-FAILFAST-020` verification checklists.
180. **Skill Usage Analytics**: Track which skills are actually invoked per department to prune unused/redundant skills.

### N. Multi-Agent Coordination & Handover (181–193)
181. **Typed Handover Envelope**: Standardize inter-agent messages with `{ from, to, taskId, changedFiles, gateStatus, nextAction }`.
182. **Director-to-Director Handoff Protocol**: Define explicit handoff rules (e.g., `DIR-07` schema change -> `DIR-02` typecheck -> `DIR-03` vitest).
183. **DAG Dependency Execution**: Execute independent Director waves in parallel and dependent waves sequentially.
184. **Conflict-Free File Locking**: Prevent two Subagents from editing the same `.ts`/`.tsx` file concurrently in a wave.
185. **Single-Owner Escalation**: Require every multi-agent task to have one accountable Director (`ownerDirectorId`) for final sign-off.
186. **Automated Wave Summary**: Aggregate Subagent outputs into a concise 5-line Director summary before reporting to `@Sterling` (`AEGIS Sterling`).
187. **Blocked-State Fast-Fail**: Require Subagents to emit `BLOCKED: <reason>` immediately instead of retrying failing commands >2 times.
188. **Cross-Repo Sync Lockstep**: Force `DIR-01` to verify `Server`, `Frontend`, `Web`, and `Aegis-Sterling` stay in sync on hierarchy/domain changes.
189. **PR Review Quorum**: Require sign-off from `DIR-02` (Types), `DIR-03` (Tests), and `DIR-04` (Security) on high-risk diffs.
190. **Subagent Pair-Programming Mode**: Pair an `implement` Subagent with a `verify` Subagent on critical `COMPLETED` deal/payment paths.
191. **Graceful Subagent Timeout**: Bound long-running Subagent tasks and salvage partial progress into `session-handover`.
192. **Swarm Board Hygiene**: Keep swarm briefs concise (<150 words) with explicit file paths and done criteria.
193. **Zero-Duplicate Effort Guard**: Check active Subagent assignments before spawning a new Subagent for the same module.

### O. Memory, Context & Learning Loop (194–206)
194. **Department-Scoped Memory Shards**: Partition `.agents/memory/` by `departmentSlug` so `DIR-08` doesn't load `DIR-07` Postgres notes.
195. **Automatic Learning Capture**: Auto-record every `aegis:fast` gate failure + fix into `learningLoop.ts` with `enforcedRuleId`.
196. **Recency-Weighted Memory Retrieval**: Prioritize the last 30 days of `learningLoop` entries when briefing Subagents.
197. **Canonical File-Slice Caching**: Cache `git grep -n` symbol locations per session to avoid redundant repo scans.
198. **Negative-Constraint Memory**: Store "what NOT to do" anti-patterns (e.g., `TURING-DEV-SERVER-BAN-013`, inline `style={{}}`) per department.
199. **Session Handover Auto-Diff**: Include exact `git status --short` and failing/passing gate counts in every handover.
200. **Cross-Session Subagent Warmup**: Inject top 3 relevant `learningLoop` patterns into each Subagent's initial prompt.
201. **Stale Memory Pruning**: Archive or compact `learningLoop` entries older than 90 days that haven't recurred.
202. **Symbol-Level Context Budget**: Cap Subagent file reads to `<150` lines per slice (`efficient_code_reading`).
203. **Error-to-Rule Lookup Table**: Map common `tsc` and `vitest` errors directly to `AEG-XXX` / `TURING-XXX` rules.
204. **Decision Log (`ADR`) Linking**: Link every `DIR-01` architectural decision in `Aegis-Sterling/.agents/` to its implementing commit SHA.
205. **Zero-Hallucination File Verification**: Require Subagents to verify file paths exist before citing them in handover notes.
206. **Shared Glossary Enforcement**: Enforce `1-12-108 Mesh` modern CS terminology across all memory entries (`AEG-047`).

### P. Execution Speed & Parallelism (207–219)
207. **Parallel Batching Enforcer**: Batch independent `read_file` and `run_command` calls in a single turn (`TURING-LAW-000`).
208. **Targeted Vitest-First Loop**: Run `npx vitest run <file.test.ts>` (<2s) during Subagent iteration; defer full `aegis:fast` to final verification.
209. **Incremental `tsc --noEmit` Caching**: Use `--incremental` / `.tsbuildinfo` for sub-second typecheck feedback.
210. **Changed-Files-Only Gate Default**: Run `aegis:limits -- --changed` during active development; reserve full-repo scan for pre-merge.
211. **Tiered Model Cost/Speed Routing**: Route trivial/read-only Subagent scans to `flash_lite`, standard edits to `flash`, and architecture/security to `pro`.
212. **Early-Exit Gate Pipeline**: Abort `aegis:fast` immediately if `aegis:strict` or `aegis:v7` detects a blocking violation.
213. **AST-Free Fast Regex Pre-Check**: Run fast regex pre-filters for `any`, `console.log`, and `style={{}}` before invoking heavier AST parsers.
214. **Parallel Repo Scanning**: Scan `Server`, `Frontend`, `Web`, `Mobile`, and `Aegis-Sterling` concurrently in `worker_threads` or parallel processes.
215. **Skip Unchanged Workspaces**: Skip `typecheck` and `vitest` for repos with 0 changed files in `git diff`.
216. **Pre-Computed Roster Index**: Export pre-indexed `Map`s (`DIRECTOR_BY_ID`, `SUBAGENT_BY_NAME`) in `aegisTeamRoster.ts` for O(1) lookups.
217. **Compact Prompt Templates**: Strip boilerplate from Subagent briefs to reduce input token latency by >30%.
218. **Background Subagent Streaming**: Launch independent research/audit Subagents in parallel and process results reactively.
219. **Sub-15s `aegis:fast` SLA**: Enforce a `<15s` p95 runtime budget on `npm run aegis:fast` across the monorepo.

### Q. Governance, Telemetry & Enforcement (220–231)
220. **Roster Completeness Gate**: Enforce `12` Directors + `108` Subagents = `120` unique agents in `aegis:fast` / `aegisTeamRoster.test.ts`.
221. **Mandatory `modelTier` Audit**: Fail roster tests if any Director lacks an explicit `modelTier`.
222. **350-Line Ceiling on Registry Files**: Enforce `AEG-042` (`<350` lines) on all `Aegis-Sterling/registry/*.ts` files.
223. **Director-to-Subagent Ratio Lock**: Enforce exactly `9` Subagents per Director (`1-12-108 Mesh` invariant).
224. **Rule Citation Completeness**: Verify every gate output in `Aegis-Sterling/engines/orchestrator/` cites an `AEG-XXX` or `TURING-XXX` code.
225. **Agent Readiness Scorecard**: Add `getAegisTeamReadiness()` to report missing `modelTier`s, empty skills, or unmapped domains.
226. **Zero-`any` in AEGIS Core**: Enforce `aegis:v7` zero-`any` and zero-`@ts-ignore` across `Aegis-Sterling/registry/` and `engines/`.
227. **Audit Trail for Team Mutations**: Log any changes to `aegisDirectors.ts` or `aegisSubagents.ts` in `Aegis-Sterling/.agents/`.
228. **Automated Orphan-Subagent Check**: Fail if any Subagent in `aegisSubagents.ts` references an invalid `directorId`.
229. **Department Scope Uniqueness**: Verify no two Directors claim identical `departmentSlug` or `departmentId`.
230. **AEGIS Self-Healing Check**: Run `Aegis-Sterling/registry/*.test.ts` automatically whenever `registry/` files are modified.
231. **V7.0 Mesh Readiness Badge**: Surface live `120/120 Agents Ready` + `aegis:fast` pass status in AEGIS UI (`:3333`).
