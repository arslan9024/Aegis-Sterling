# Zoe Sanctum SSOT & Canonical Floor Mapping

- **Canonical SSOT**: `White-Caves-Frontend/src/portals/md/aicc/roster/sanctumRoster.names.json` (`1` COO + `12` Directors + `108` Managers = `121` entries).
- **Canonical Mapping**: `Aegis-Sterling/.agents/zoe-business-assistants/zoeSanctumMapping.constants.mjs` maps `DEPT-01`..`DEPT-12` 1:1 to functional slugs (`dept-01-luxury-sales` .. `dept-12-market-intelligence`) and skills (`zoe-sanctum-dept-01-luxury-sales` .. `zoe-sanctum-dept-12-market-intelligence`).
- **Synchronizer**: `node Aegis-Sterling/.agents/zoe-business-assistants/syncZoeSanctumRoster.mjs` generates/updates all `12` Directors (`zoe-dir-XX.director.json`), `108` Managers (`zoe-mgr-XX-YY.manager.json`), and `1,296` Assistant Managers (`amgr/zoe-amgr-XX-YY-ZZ.amgr.json`, 12 per Manager).
- **Invariants (`AEG-042` & `AEG-058`)**: 100% female business assistants (`team: "ZOE_AICC_SANCTUM"`, `aegisDevSubagentPool: false`), `ontology: { object, actor, action }`, zero hardcoded values in logic, and `< 350` lines per file.
