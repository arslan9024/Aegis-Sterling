# Bottom-Up Object Tree Repair & Exhaustive Lifecycle Protocol

## 1. Bottom-Up Object Tree + `/grill-me`
When fixing a leaf feature (e.g., `Needs Pairing` -> `Lifecycle` -> `WhatsApp Fleet` -> `Linda` -> `AICC Sanctum` -> `White Caves`), trace and align the full parent object tree from bottom to top. Use `/grill-me` to ask **one** focused question at a time to resolve design decisions together.

## 2. Canonical `1-12-108` + COO Seat Formula & Dot-Notation
- `1` MD + `1` COO (`AI Zoe`) + `12` Directors + `108` Managers + `1,296` Assistant Managers = **`1,418`** seats above the Supervisor tier.
- Supervisors start at seat **`1419+`**.
- Example (Linda & WhatsApp Fleet):
  - `1` = White Caves (Root)
  - `1.1` = `aicc-sanctum` (`1.2` = `white-caves-hq`)
  - `1.1.8` = `DEPT-08` (Media, Public Relations & Communications)
  - `1.1.8.1` = `DIV-08-1` (Division 1)
  - `1.1.8.1.1` = `UNIT-08-1-01` (Unit 1)
  - `1.1.8.1.1.1419` = **Linda** (First Supervisor, seat `1419`)
  - `1.1.8.1.1.1419.1` = **WhatsApp Fleet**
    - `1.1.8.1.1.1419.1.1` = Pair (`pairSim`)
    - `1.1.8.1.1.1419.1.2` = Connect / Reconnect (`connectAccount`)
    - `1.1.8.1.1.1419.1.3` = Recover (`recoverSim` / `FleetAutoRecoveryService`)
    - `1.1.8.1.1.1419.1.4` = Reject / Disconnect (`reject` / `disconnectAccount`)
    - `1.1.8.1.1.1419.1.5` = Health / Telemetry (`getFleetHealth`)

## 3. Ownership
- **`@Fowler`** (AEGIS Engineering): Calculates, refactors, and enforces the ontology tree data structure and `sequenceIndex` rules.
- **`AI Zoe (COO)`**: Holds the canonical White Caves operational tree asset.

## 4. Boy Scout Law (`TURING-BOY-SCOUT-UPGRADE-026`) + Exhaustive Lifecycles
- **Top-of-File Ontology Header**: Every touched file must include `sequenceIndex` (with 12-way layer suffix `.1`–`.12`: `.1` `types`, `.2` `constants`, `.3` `data`, `.4` `fp`/`service`, `.5` `hooks`, `.6` `view`, `.7` `styles`, `.8` `laws`, `.9` `rules`, `.10` `protocols`, `.11` `skills`, `.12` `registry`/`tests`), `Actor · Object · Action`, and the count of objects & actions in that file.
- **Exhaustive Lifecycles**: Represent every domain lifecycle (e.g., WhatsApp Fleet Pairing Lifecycle) using an **exhaustive `switch`** (with `never` check) or a **typed `Record<State, Handler>`** lookup table rather than scattered `if/else` chains.
- TypeScript enforces compile-time completeness whenever a new lifecycle state is added.
