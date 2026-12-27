# Event-Driven Staggered Auto-Recovery Philosophy

> **Canonical Pattern**: Zero-polling, event-driven, sequential (1-at-a-time) recovery with a bounded circuit breaker.

## Core Principles

1. **Event-Driven Trigger (Zero Polling)**
   - Never use `setInterval` loops to poll external sessions, hardware, or headless browsers.
   - Trigger recovery **only** on discrete lifecycle events:
     - `SERVER_BOOT` (once per already-paired session)
     - `DISCONNECTED` / `LOCK_CONFLICT` fault events

2. **Sequential / Staggered Execution (Concurrency = 1)**
   - Recover or boot heavy resources (e.g., Chromium/WhatsApp Web instances) **one at a time** with a `1500ms` stagger (`STAGGER_DELAY_MS`) to prevent CPU/RAM spikes and OOM crashes.

3. **Bounded Exponential Backoff + Circuit Breaker**
   - Cap auto-recovery at `2` attempts (`MAX_AUTO_RECOVERY_ATTEMPTS = 2`) with exponential backoff (`3000ms * 2^attempt`).
   - Once exhausted, open the circuit breaker (`circuitOpen: true`) and stop retrying automatically so failed sessions never loop in the background.

## Reference Implementation
- `White-Caves-Server/server/services/whatsapp/recovery/fleetAutoRecovery.types.ts`
- `White-Caves-Server/server/services/whatsapp/recovery/fleetAutoRecovery.constants.ts`
- `White-Caves-Server/server/services/whatsapp/recovery/fleetAutoRecovery.fp.ts`
- `White-Caves-Server/server/services/whatsapp/recovery/fleetAutoRecovery.service.ts`
