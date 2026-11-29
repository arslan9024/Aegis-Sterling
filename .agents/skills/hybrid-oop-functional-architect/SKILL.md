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

- **Single-Purpose File Ceiling (`AEG-042`)**: Every non-test source file MUST stay strictly under `350` lines. Split oversized classes or function collections before they breach the ceiling.
- **12-Way Mary Allen Wilkes Architecture**: Organize modules into clean, single-purpose units across `laws/`, `rules/`, `protocols/`, `skills/`, `hooks/`, and `registry/` TypeScript modules.
- **Verification**: Run `npm --prefix .. run aegis:limits` (`check-12-way-and-file-limits.ts`) to verify `<350`-line compliance after refactoring.
