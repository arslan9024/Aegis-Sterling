# AEGIS Protocol: Master-Detail & Strict Cardinality Separation (`AEG-052`)

> **Canonical Reference**: Derived from WhatsApp Fleet 3-Column Master-Detail (`AEG-042`, `AEG-046`, `AEG-052`, `TURING-SEQUENCE-INDEX-025`).

## 1. Core Principle
1. **Strict Cardinality Separation (`AEG-052`)**: Never mix collection-level actions (`EntityCollection<T>`) with unit-level actions (`Entity<T>`) in the same UI surface.
2. **Zero Repeated Per-Row Action Buttons**: Collection rows/cards are purely selectable (`onSelect(id)` + `aria-selected`). Eliminating per-row `Edit`/`Delete`/`Pair` buttons removes visual clutter and prevents accidental clicks.
3. **Predictable Master-Detail State**: Isolate selection and auto-focus logic in a pure `*.fp.ts` selector so it is deterministic, unit-testable, and reusable across desktop docked views and mobile drawers.

## 2. Ontology & RUP Triad Mapping (`Actor · Action · Object`)
1. **Collection Object (`EntityCollection<T>`)**: `readonly T[]` or `ReadonlyMap<ID, T>`.
   - *Triad*: `Actor · Filters / Syncs / Batch-Processes / Creates-In · EntityCollection<T>`.
2. **Single Entity Object (`Entity<T>`)**: One domain record identified by its canonical ID.
   - *Triad*: `Actor · Selects · Entity<T>` (pure `*.fp.ts` state transition).
   - *Triad*: `Actor · Inspects / Edits / Transitions / Deletes · Entity<T>` (unit action in Col 3).

## 3. Repeatable 3-Column Layout Blueprint
1. **Top Header (`Collection Controls`)**: Hosts only collection-wide actions (`+ Add`, `Batch Action`, `Sync`, `Search`, `Filters`) and aggregate telemetry.
2. **Left 2 Columns (`lg:col-span-8` — `Collection View`)**: Renders the filtered/sorted `EntityCollection<T>` as selectable rows or cards with an active highlight state and zero per-row action buttons.
3. **Right 3rd Column (`lg:col-span-4 lg:sticky lg:top-4` — `Single Item Inspector`)**: Renders `mode="docked"` on desktop (and `mode="drawer"` below `lg`) hosting all unit-level controls and processing flows for the selected `Entity<T>`.

## 4. Implementation Checklist (On Repeat)
1. **Pure Selector (`*Selection.fp.ts` + `*.fp.test.ts`)**: Implement `resolveSelectedId(items, currentId)` (preserving valid selection, auto-focusing priority attention items, falling back to first item) and `selectActiveEntity(items, currentId)`.
2. **Header Controls**: Consolidate `+ Add`, batch actions, sync, and filters into the top header.
3. **Selectable Collection**: Strip per-row action buttons; wire `onSelect` and `aria-selected`.
4. **Docked/Drawer Inspector**: Support `mode?: 'docked' | 'drawer'` in the detail/processing component and mount it in Col 3 (desktop) + mobile drawer fallback.
5. **Verify**: Run `npm run typecheck`, `npm run check:limits` (`< 350` lines per file), and unit tests.
