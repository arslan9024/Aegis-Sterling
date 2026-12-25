# Linda's WhatsApp Fleet — A-to-Z Audit & Stabilization Plan

Canonical copy for Linda's WhatsApp Fleet (`Aegis-Sterling/.agents/linda-whatsapp-fleet/`).

## Root Causes Summary
1. **Conflicting Session Roots**: `.linda-sessions` (`sessionPaths.service.ts`) vs `.wwebjs_auth` (`sessionPersistence.constants.ts`, `sessionPathCodec.fp.ts`, `sessionTeardown.service.ts`, `lindaWorkerAutoRestore.ts`).
2. **Incompatible SIM IDs**: `session-session-*` double-prefixing (`FleetAutoHealWatchdog.ts`, `sessionLockCleaner.service.ts`), `session-master` vs `session-sim-<N>`, and masked phone `***1234` stored as `sessionId` (`whatsappFleetPair.routes.ts:209`).
3. **Competing Orchestrators & Single-Strike Watchdog**: `FleetAutoHealWatchdog.tick()` bypasses `probeFleetWithMutex()` and kills `READY` SIMs on 1 failed probe; `lindaSessionWorker` runs a second watchdog; `fleetBootSemaphore` leaks `chrome.exe` on 60s timeout.
4. **4 Desynced State Stores**: JSON file, `LindaMultiSimPoolService.accounts`, `diskFleetRegistry` `Map`, and Prisma DB.
5. **Frontend Double-Polling & Multi-Socket**: `useWhatsAppPairing.ts` runs both 2s and 3s polling simultaneously, `useFleetRecoveryDiagnostics.ts` opens an unauthenticated `/socket.io` client, and switching QR/Code tabs can re-trigger `forceFreshPair`.

## 4-Phase Fix Plan
1. **Phase 1 (SSOT)**: Unify on `.linda-sessions`, one `sessionIdCodec.fp.ts`, and Prisma + `LindaMultiSimPoolService` (remove `diskFleetRegistry`).
2. **Phase 2 (Stop Killing Sessions)**: Disable duplicate worker watchdog, route `tick()` through `probeFleetWithMutex()`, kill timed-out `chrome.exe` in `fleetBootSemaphore`, remove module-import `setTimeout` in `whatsappFleetMaster.routes.ts`.
3. **Phase 3 (Routes)**: Add `authMiddleware` to `/api/whatsapp/sessions`, remove unmounted dead routes, only emit `READY` when `connectAccount` succeeds.
4. **Phase 4 (Frontend)**: Remove 3s polling from `useWhatsAppPairingSocket.ts`, use `onPairedRef` in socket deps, stop `forceFreshPair` on tab switch, fix `FleetCommandHeader.tsx` status badge.
