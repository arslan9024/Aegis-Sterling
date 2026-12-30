---
name: cardinality-master-detail
description: Enforces AEG-052 Domain Ontology Cardinality & Master-Detail Separation across Collections (Properties, Clients, Landlords, Tenants, Buyers, Sellers, Agents, Leads) and Single Entities.
---

# AEG-052: Domain Ontology Cardinality & Master-Detail Separation

## 1. Core Principles
1. **Strict Cardinality Separation**: Never mix Collection-level controls (`EntityCollection<T>`) with Single-Entity controls (`Entity<T>`) in the same UI surface.
2. **Zero Per-Row Action Clutter**: Collection tables/lists render selectable rows only (`onSelect`, `aria-selected`); all unit mutations (`Edit`, `Delete`, `Pair`, `Transition`) live in a dedicated Single-Entity Inspector.
3. **Deterministic Pure Selection**: Selection state and auto-focus fallback must live in a pure `*.fp.ts` module (`resolveSelectedEntityId`, `selectActiveEntity`).
4. **RUP Triad Traceability**: Every user interaction maps explicitly to `[Actor · Action · CollectionObject | EntityObject]`.

## 2. RUP Triad Mapping (`Actor · Action · Object`)
1. **Collection Triad**: `[Operator · Filters / Syncs / Batch-Processes / Creates-In · EntityCollection<T>]`
   - Examples: `Properties`, `Clients`, `Landlords`, `Tenants`, `Buyers`, `Sellers`, `Agents`, `Leads` (organized by type).
2. **Single-Entity Triad**: `[Operator · Selects / Inspects / Edits / Transitions / Deletes · Entity<T>]`

## 3. Repeatable 3-Column Master-Detail Layout
1. **Top Header (`Collection Controls`)**: `+ Add`, batch actions (`Reconnect All`, `Bulk Assign`, `Export`), `Sync`, and `Type / Status / Search` filters.
2. **Left 2 Columns (`lg:col-span-8` — `Collection View`)**: Clean selectable rows/cards with active highlight state and zero per-row action buttons.
3. **Right 3rd Column (`lg:col-span-4 lg:sticky lg:top-4` — `Single-Entity Inspector`)**: Renders `mode="docked"` on desktop and `mode="drawer"` below `lg`, hosting all unit-level controls and state-machine flows.

## 4. Reference Implementations
1. **WhatsApp Fleet**: `FleetCommandHeader.tsx` + `FleetUnifiedTable.tsx` + `fleetSelection.fp.ts` + `FleetMasterDetailInspector.tsx` + `TuiWhatsAppPairingModal.tsx`.
2. **Generic Reusable Selector**: `White-Caves-Frontend/src/utils/masterDetailSelection.fp.ts`.
3. **Protocol**: `Aegis-Sterling/protocols/masterDetailCardinality.protocol.md`.
