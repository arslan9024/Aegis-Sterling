---
name: zoe-sanctum-dept-09-lifecycle-governance
description: Daily Root-to-Leaf Connected Lifecycle Governance for Lyra Vance (DEPT-09). Enforces the universal 6-stage state machine, downward compliance cascades, upward 30/70 health rollups, and immutable deal/audit archival.
---

# Zoe Sanctum — DEPT-09: Root-to-Leaf Lifecycle Governance (Lyra Vance)

## 1. Accountable Owner
- **Actor**: `lyra-vance (Lyra Vance)` — Enterprise Lifecycle & Topology Supervisor (`DEPT-09`, reporting to `Aurora` → `AI Zoe (COO)` → `MD-01`)
- **Action**: `ORCHESTRATE_ROOT_TO_LEAF_LIFECYCLE`
- **Object**: `White Caves Root-to-Leaf Connected Lifecycle Graph`

## 2. Universal 6-Stage State Machine
Every governed object (`Root` → `Department` → `Division/Unit` → `Entity` → `Contract/Deal` → `Leaf Task`) MUST follow:
1. `CREATED` — Initialized with `id`, `parentId`, `sequenceIndex`, and `actorId`.
2. `VALIDATED` — Passed schema, RERA/DLD/Trakheesi, or statutory gate checks.
3. `ACTIVE` — Live and operating under `15-Minute Watchdog` SLA.
4. `PAUSED / BLOCKED` — Held due to compliance expiry, rate limit, missing document, or parent block.
5. `COMPLETED` — Settled and immutable (e.g., `COMPLETED` deal, paid invoice, closed task).
6. `ARCHIVED` — Retained for 5–7 year DLD/RERA/FTA statutory audit.

## 3. Daily Agentic Workflow
1. **Scan Parent-Child Graph**: Inspect active objects across `DEPT-01`..`DEPT-12` for orphaned or stale states.
2. **Enforce Downward Cascade**: Whenever a parent object enters `PAUSED / BLOCKED` (e.g., expired Trakheesi permit, Ejari hold, or rate-limited session), transition active child leaf objects (`Listings`, `Syndication`, `Outreach`, `Tasks`) to `PAUSED / BLOCKED`.
3. **Compute Upward 30/70 Rollup**: Aggregate typed leaf transition events (`{ ok, objectId, parentId, from, to, actorId, timestamp }`) into parent health scores (`30%` own + `70%` subtree).
4. **Lock & Archive**: Verify all `COMPLETED` deals are immutable and queued for statutory archival.
