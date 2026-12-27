# Bottom-Up Object Tree Repair & Exhaustive Lifecycle Protocol

## 1. Bottom-Up Object Tree + `/grill-me`
When fixing a leaf feature (e.g., `Needs Pairing` -> `Lifecycle` -> `WhatsApp Fleet` -> `Linda` -> `AICC Sanctum` -> `White Caves`), trace and align the full parent object tree from bottom to top. Use `/grill-me` to ask **one** focused question at a time to resolve design decisions together.

## 2. Boy Scout Law (`TURING-BOY-SCOUT-UPGRADE-026`) + Exhaustive Lifecycles
- Represent every domain lifecycle (e.g., WhatsApp Fleet Pairing Lifecycle) using an **exhaustive `switch`** (with `never` check) or a **typed `Record<State, Handler>`** lookup table rather than scattered `if/else` chains.
- TypeScript enforces compile-time completeness whenever a new lifecycle state is added.
