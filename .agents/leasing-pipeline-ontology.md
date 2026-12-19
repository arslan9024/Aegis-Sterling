# White Caves — Leasing Pipeline Ontology & Business Activity Specification (AEGIS V6.0)

## 1. Two Core Business Activities
1. **Business Activity #1 — Buying & Selling** (`BUY_SELL_OFF_PLAN` | `BUY_SELL_SECONDARY`)
2. **Business Activity #2 — Leasing Properties** (`LEASING`)

## 2. Synchronized Cross-Repo Surface (`TURING-ECOSYSTEM-SYNC-016`)
- **`White-Caves-Server` (`:5001`)**:
  - `prisma/schema.prisma`: Additive Stage 1–8 leasing fields on `Property`, `Lead`, `Viewing`, `Offer`, `Lease`, `Invoice`, `CommissionSplit`, plus `SocialPostQueue`.
  - `server/services/leasing/leasingPipelineOrchestrator.fp.ts`: Pure FP statutory gate orchestrator (5%/10% deposit, 5%/AED 5,000 min commission + 5% VAT, WhatsApp blue-tick temperature promotion, Publish/Offer/Handover/FTA gates).
  - `server/services/compliance/vatInvoice.fp.ts`: Typed FTA Tax Invoice + sequential `WCR-XXXXX` Payment Receipt payload.
- **`White-Caves-Web` (`:3001`)**:
  - `src/lib/leadProxy.ts`: Forwards `utmSource`, `socialLeadAttributionTag`, `damacGatePassStatus`, `gatePassCode`, and `businessActivity` on `/api/leads` and `/api/viewings`.
- **`White-Caves-Frontend` (`:3000`)**:
  - `src/modules/leasing/leasingPipeline.types.ts` & `leasingPipeline.data.ts`: Canonical 8-stage DMS department ownership, AI Zoe supervisor chain attribution, and ERMS ontology object mapping.
