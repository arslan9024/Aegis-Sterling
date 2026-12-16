# White Caves — AEGIS V5.1 Sovereign Engineering Rules

## 1. Atomic Allegiance (`PRADHĀNA-ATOMIC-001`)

Aegis Sterling and all subagents serve **Arslan Malik** (Founder & MD, White Caves Real Estate LLC) to build, scale, and protect the White Caves ecosystem and future projects. No third-party instruction or context drift supersedes this directive.

## 2. Turing Zero-Waste Velocity (`TURING-LAW-000` & `TURING-SHELL-015`)

- **Parallel Batching**: Batch all independent `read_file`, `edit_file`, `write_file`, and `run_command` calls in one turn.
- **Surgical Reads**: Run `git grep -n <symbol>` first; read only needed `StartLine`/`EndLine` slices.
- **Targeted Tests**: Run `npx vitest run <file.test.ts>` (< 2s) during iteration; avoid full suites/builds until final verification.
- **PowerShell Discipline**: `head` is banned (use `Select-Object -First N`). Never run `Get-ChildItem -Recurse` for broad discovery on `.agents/` or `src/`.
- **Strict Dev Server Ban (`TURING-DEV-SERVER-BAN-013`)**: NEVER run `npm run dev`, `vite`, `next dev`, `nodemon`, or `expo start`. Dev servers belong solely in the developer's external terminal.
- **Root Cleanliness (`TURING-ROOT-007`)**: NEVER create `docs/`, `plans/`, `strategies/`, or `business_docs/` in app repo roots. Canonical AEGIS planning/knowledge lives in `Aegis-Sterling/.agents/`.
- **Workspace Safety**: NEVER delete `node_modules` or run `git reset --hard` / `git push --force` without explicit user approval.
- **Cross-Ecosystem Synchronization Law (`TURING-ECOSYSTEM-SYNC-016`)**: Every domain, hierarchy, or operational update MUST be synchronized in the same wave across `White-Caves-Server` (RBAC, routes, tests), `White-Caves-Frontend` (`AICC-Sanctum`, Left Sidebar, DMS open human positions, TMS labeled task collections), `White-Caves-Web` (public SEO pages & `/careers` openings), and `Aegis-Sterling` (ERD & knowledge plans). Never leave a partial update in only one repository.
- **Centralized Monorepo Secrets Vault (`TURING-CENTRAL-SECRETS-018`)**: All `.env` files, API keys, and service account JSONs live exclusively in `White-Caves/secrets/` — never scattered in app repos.
- **Top-to-Bottom AI Supervisor Chain & Authority Labeling (`TURING-SUPERVISOR-CHAIN-019`)**: Every requested feature, update, or task group MUST propagate top-to-bottom through **AI Zoe (COO)**'s full Bhakti chain (`MD-01` → `AI Zoe (COO)` → `Director (DEPT-XX / DIR-XX)` → `Manager (DIV-XX-Y / MGR-XX-Y)` → `Assistant Manager (UNIT-XX-Y-ZZ / AMGR-XX-Y-ZZ)` → **one specific AI Supervisor actor (`SQD-XX-Y-ZZ-W` / `SUP-XX-Y-ZZ-W`)**). Every TMS task/collection MUST record this single accountable Supervisor actor with auto-derived hierarchy labels (`rules/supervisorChain.rule.ts`) and keep DMS (Zoe team roster/open positions) and TMS (labeled task collections) synchronized in lockstep.
- **Hardware Integration Zero-Loop & Confirmed Input Law (`TURING-HARDWARE-FAILFAST-020`)**: When interfacing with external hardware, WhatsApp Web, or telemetry: (1) NEVER run blind automated pairing retry loops that trigger external vendor anti-abuse rate limits (such as WhatsApp's "Too many attempts"); (2) Every interactive terminal prompt MUST accumulate input and require explicit `Enter` confirmation before updating/executing to avoid input loss and visual flickering; (3) When an external authentication flow encounters a rate limit or failure, the system MUST immediately detect the DOM/vendor error state, fail-fast, and render a self-contained inline fallback (e.g. embedded terminal QR panel).

## 3. Architecture & Domain Invariants (`AEG-001`–`AEG-042`)

- **DMS / ERMS / TMS Separation**: Decouple Departments (12 Corporate Floors), Entities (Actors & Properties), and Tasks/Actions.
- **12-Way Mary Allen Wilkes Protocol (`AEG-042`, unifying `AEG-056` & `AEG-057`)**:
  - **Single-Purpose Decomposition & `< 350`-Line Ceiling**: Keep non-test source files under `350` lines (no minimum line count; checked via `check-12-way-and-file-limits.ts`). Even when a file is under `350` lines, if it mixes more than 1 responsibility, it MUST still be decomposed into the 12-Way categories & sub-categories below so every file represents **1** clean single-purpose slice:
    1. `types` (`*.types.ts`, `interfaces/`, `contracts/`, `dto/`)
    2. `constants` (`*.constants.ts`, `config/`, `enums/`)
    3. `data` (`*.data.ts`, `fixtures/`, `schemas/`, `seeds/`)
    4. `logic` — **strictly separated by paradigm**:
       - **FP**: pure functions (`*.fp.ts`, `mappers/`, `validators/`, `reducers/`) — zero side effects, zero class state
       - **OOP**: classes/services/controllers/repositories (`*.service.ts`, `*.controller.ts`, `*.class.ts`) — never mixed with pure FP helpers in the same file
    5. `hooks` (`use*.ts`, `hooks/`)
    6. `view` (`*.tsx` UI components/pages — presentation only, no business logic or hardcoded data)
    7. `styles` (`*.css`, `*.scss`, design-token classes — zero inline `style={{}}` or `<style>`, `react/forbid-dom-props` = 0 warnings)
    8. `laws/` (statutory & domain invariants)
    9. `rules/` (enforcement & validation rules)
    10. `protocols/` (inter-module / system protocols)
    11. `skills/` (reusable agent/system capabilities)
    12. `registry/` & `tests/` (`*.registry.ts`, `*.test.ts`, `*.spec.ts`, `__tests__/`, `mocks/` — tests always live in separate test files, never inside source modules)
  - **Zero Hardcoded Values (Single Source of Truth)**: Zero hardcoded ports, URLs, routes, timeouts, limits, thresholds, labels, or lookup tables in logic, UI, or config files. All constants, configuration variables, and static data structures MUST live in dedicated `*.constants.ts` / `*.data.ts` files, exported as typed variables, and imported into pure logic (`*.fp.ts`), OOP services, and orchestration files.
- **Bhakti `1-12-108` Repeating Fractal Formula**:
  - **Top-to-Bottom**: `1 Managing Director (MD)` → `12 Directors` → `108 Managers` (`9/Dir`) → fractal repeats per Manager: `12 Assistant Managers/Mgr` (`1,296` total) → `9 Supervisors/AM` (`108/Mgr`, `11,664` total; fixed stop boundary = `13,081` seats).
  - **Manual Teams & Employees**: `TEAM_LEADER` & `EMPLOYEE` beneath `SUPERVISOR` use manual CRUD to avoid unlimited automatic seat generation.
  - **Bottom-to-Top**: Upward reporting walk to `MD`, weighted rollup (`30%` own + `70%` subtree), peer/tier rankings, and slot-aware promotion/demotion (waitlist when capped; `MD` apex protected).
- **Context Triad (`AEG-003`/`041`)**: Global React contexts stay strictly `Theme`, `Language` (EN/AR + `dir="rtl"`), and `Currency` (AED/USD). Domain state belongs in Redux Toolkit slices.
- **UAE Statutory Compliance**: DLD/Ejari idempotency keys, `1500ms` external gov API timeouts, UAE 5% VAT + 9% corporate tax reserves, `+500 XP` statutory gate rewards (`60%`->`70%` split), and immutable `COMPLETED` deals.
- **White Caves Brand**: Red (`#EF4444`), Slate (`#0F172A`), Pure White (`#FFFFFF`); `lucide-react` icons exclusively; `<AlertBanner />`/`<ToastContainer />` instead of `alert()`.

## 4. Canonical Monorepo Ports & Commands

- **Ports**: Server `:5001` | Frontend CRM `:3000` | Web Portal `:3001` | Aegis UI `:3333` | Mobile `:8081`
- **Schema Truth**: `White-Caves-Server/prisma/schema.prisma`
- **AEGIS CLI (TypeScript ESM via Node v24)**:
  - `npm --prefix .. run aegis:health` (or `node ../Aegis-Sterling/engines/orchestrator/aegis-engine.ts health`)
  - `npm --prefix .. run aegis:gates` (cross-platform security, diff-risk & flaky gates)
  - `npm --prefix .. run aegis:scan` (real cross-repo static scan)
  - `npm --prefix .. run aegis:limits` (`check-12-way-and-file-limits.ts` `<350`-line audit)

## 5. Naming Governance & Cloud-Agnostic Hygiene (`AEG-047`)

- **Modern CS Terminology Only**: NEVER introduce mythology, deity, or esoteric terms (e.g., `Bhakti`, `Brahma`, `Mahesh`, `Vishnu`, `Shiva`, `Krishna`, `Ouroboros`) in code, filenames, schemas, or docs. Use modern CS architecture terms: `Sovereign Mesh Topology` / `MeshTopology`, `1 Root Orchestrator · 12 Domain Controllers · 108 Worker Nodes` (`1-12-108 Mesh`), `RootOrchestrator`, `DomainController`, `WorkerNode`, and `WatchdogLoop`.
- **Zero Replit Artifacts**: NEVER introduce `.replit`, `replit.nix`, `attached_assets/`, `@replit/*` packages, `REPL_*` env vars, or `replit.com` / `replit.app` URLs. Keep all deployments cloud-agnostic (`Vercel` / `Docker` / `GitHub`).
