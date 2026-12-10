# Linda Multi-SIM Session Stability & Logout Prevention Plan

Recorded from live fleet operations (`+971503869886` / `session-971503869886` logout incident).

## Root Causes of Forced Linked Device Logouts
1. **Concurrent Session Conflict (Most Common):** Two processes (e.g., main server + background worker/test) opening the same `session-*` auth directory simultaneously, causing WhatsApp to immediately invalidate the linked device.
2. **Anti-Abuse / Rate-Limit Trigger:** Rapid reconnect loops, repeated pairing attempts, or bursty sending on a warming-up SIM.
3. **Device / Inactivity Expiry:** Primary phone offline for >14 days or a session/fingerprint mismatch.

## Planned Improvements for Linda
- **Single-Writer Session Lock:** Enforce an exclusive lockfile/PID guard per `session-<digits>` directory so no two processes can open the same auth state simultaneously.
- **Fail-Fast Reconnect Backoff (`TURING-HARDWARE-FAILFAST-020`):** Detect `401` / `logged_out` immediately, stop reconnect loops, and surface `PAIRING_REQUIRED` in `TuiWhatsAppFleetCard` instead of retrying.
- **Warm-Up Cap & Pacing Enforcement:** Strictly enforce per-SIM hourly/daily caps (e.g., `hourlyCap: 18`, `dailyCap: 90` for Hunter SIM 02) and 55s+ dispatch pacing.
- **Heartbeat & Expiry Alerting:** Track `lastSeenAt` per SIM and alert before the 14-day primary-phone inactivity window.
