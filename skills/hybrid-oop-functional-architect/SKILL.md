---
name: hybrid-oop-functional-architect
description: 'Guides hybrid Object-Oriented and Functional Programming architecture across the White Caves ecosystem under AEG-042 (<350 lines/file) and 12-Way Wilkes separation'
---

# Hybrid OOP & Functional Architect

Use this skill when designing, refactoring, or reviewing modules across `White-Caves-Server`, `White-Caves-Frontend`, `White-Caves-Web`, and `Aegis-Sterling` to decide between Object-Oriented Programming (OOP) and Functional Programming (FP).

## 1. When to Use Object-Oriented Programming (OOP)

Use **classes, inheritance, and encapsulated instance state** only when a component manages **long-lived state, lifecycle, or polymorphic agent behavior**:

- **Root Singleton (`WhiteCavesHQ`)**: The single authoritative ecosystem root (`WhiteCavesHQ.getInstance()`) that owns global lifecycle, system registry, and cross-module coordination.
- **Sovereign Command Center (`AICCSanctum`)**: The COO-level (`AI Zoe`) orchestration singleton/hub coordinating the 12 Corporate Floors, DMS/ERMS/TMS, and `TURING-SUPERVISOR-CHAIN-019` delegation.
- **Generic System Base (`BaseSystem<T>`)**: Abstract base class for stateful subsystems, providing typed state snapshots (`T`), lifecycle hooks (`init`, `healthCheck`, `shutdown`), and standardized telemetry.
- **Stateful AI Agents**: Agents extending `BaseAIAgent` (e.g., `LindaWhatsAppAgent`, `DaisyLeasingAgent`) that hold conversation context, memory, tool bindings, or persona state.
- **Core Engines & Managers**: Stateful runtime orchestrators (`NinaEngine`, `WhatsAppEngine`), rate-limiters, session managers, and telemetry managers.
- **Supervisor Chain Actors (`TURING-SUPERVISOR-CHAIN-019`)**: Specific accountable AI Supervisor actors (`SQD-XX-Y-ZZ-W` / `SUP-XX-Y-ZZ-W`) when modeled as stateful runtime actors with delegated authority.

## 2. When to Use Functional Programming (FP)

Use **pure functions, immutable data, and composition** for all stateless business logic, transformations, and UI:

- **Canonical `formulas/` Modules**: All pure domain math and compliance rules MUST live in dedicated, side-effect-free `formulas/` modules:
  - `formulas/bhakti.formulas.ts`: Bhakti `1-12-108` repeating fractal seat math (`13,081` cap), weighted rollups (`30%` own + `70%` subtree), and tier/rank calculations.
  - `formulas/dubaiRealEstate.formulas.ts`: Commission splits, UAE 5% VAT + 9% corporate tax reserves, DLD/Ejari fee calculations, and `+500 XP` statutory gate rewards.
  - `formulas/privacy.formulas.ts`: PII redaction, role-based field masking, and consent/retention checks.
- **Statutory & Schema Validators**: Ejari, DLD, and VAT validators, idempotency key builders, and request/payload sanitizers.
- **Express Route Handlers**: Thin, stateless HTTP handlers delegating to pure domain functions or injected services.
- **Frontend UI & State**: React components (4-Way Component Standard: `View.tsx`, `Logic.logic.ts`, `Style.style.ts`, `Data.data.ts`), custom hooks, Redux Toolkit slices/reducers/selectors, and `SanctumHQContract.ts` typed mirrors.

## 3. Structural Guardrails (`AEG-042` & 12-Way Wilkes)

- **Single-Purpose File Ceiling (`AEG-042`)**: Every non-test source file (`.ts`, `.tsx`, `.js`, `.jsx`, `.css`, `.scss`) MUST stay strictly under `350` lines, and whenever you touch any file, dissect and decompose it into the smallest cohesive single-purpose files possible.
- **12-Way Mary Allen Wilkes Architecture**: Organize modules into clean, single-purpose units inside feature folders across:
  1. `types` (`*.types.ts`, `interfaces/`, `dto/`)
  2. `constants` (`*.constants.ts`, `enums/`)
  3. `data` (`*.data.ts`, `fixtures/`, `schemas/`)
  4. `logic` — strictly separated: pure FP (`*.fp.ts`, `mappers/`, `validators/`) vs OOP (`*.service.ts`, `*.controller.ts`)
  5. `hooks` (`use*.ts`, `hooks/`)
  6. `view` (`*.tsx` — presentation only, no business logic or hardcoded data)
  7. `styles` (`*.css`, `*.scss` — split per component/section, zero monolithic stylesheets)
  8. `laws/` (statutory & domain invariants)
  9. `rules/` (enforcement & validation rules)
  10. `protocols/` (inter-module / system protocols)
  11. `skills/` (reusable agent/system capabilities)
  12. `registry/` & `tests/` (`*.registry.ts`, `*.test.ts`, `*.spec.ts`)
- **Touch-to-Decompose Rule**: Whenever touching an existing file for a feature or bugfix, if it mixes responsibilities (e.g., UI + logic + data, or a large CSS/server/UI file), dissect it into its 12-Way slices in the same wave.
- **Verification**: Run `npm --prefix .. run aegis:limits` (`check-12-way-and-file-limits.ts`) to verify `<350`-line compliance after refactoring.
