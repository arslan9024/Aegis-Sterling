---
name: aegis-atomic-dedup
description: Decompose mixed modules into 12-Way single-responsibility slices, extract identical pure/style/contract symbols into shared/, and verify with AEGIS gates.
---

# AEGIS Atomic Decomposition & Deduplication Playbook

## 1. Boundary & Paradigm Audit (`AEG-063` / `AEG-092`)
1. Run `npm --prefix .. run aegis:gates` and `npm --prefix .. run aegis:limits`.
2. For every `*.fp.ts` / `*.fp.js` violation:
   - **OOP `class` / `Error` in `*.fp.*`**: Move `Error` subclasses to `*.types.ts` and stateful classes to `*.service.ts`.
   - **I/O (`node:fs`, `node:child_process`, `fetch`) in `*.fp.*`**: Extract I/O functions into `*.service.ts` (keeping pure transforms in `*.fp.ts`).
3. Replace `process.exit(code)` in services with `process.exitCode = code` or a callback (`AEG-092`).

## 2. Atomic 12-Way Folder & Barrel Pattern
- Organize each module folder into single-purpose 12-Way slices (`*.types.ts`, `*.constants.ts`, `*.data.ts`, `*.fp.ts`, `*.service.ts`, `hooks/`, `*.tsx`, `*.style.ts`, `*.test.ts`).
- Expose a clean `index.ts` barrel per module, keeping pure `*.fp.ts` exports separate from I/O `*.service.ts` exports so client/pure code never pulls in server I/O (`AEG-063`).

## 3. Deduplication & `shared/` Extraction
1. Query `runTuringIndex({ write: false }).ledger.duplicateHashes` for the highest-frequency identical symbol hashes.
2. Verify with `Get-FileHash` / `Select-String` that the duplicates are genuinely identical (skip hub/widget files that only share a few base tokens with custom accents).
3. Move the canonical implementation to `shared/` (e.g., `shared/contracts/` or `*.shared.style.ts`) and replace duplicates with 1-line re-exports.
4. Re-run `npm run typecheck`, `runTuringIndex({ write: true })`, `npm --prefix .. run aegis:health`, and `npm --prefix .. run aegis:gates`.
5. Commit and push to `main` (`TURING-SESSION-END-GWYNNE-023`).
