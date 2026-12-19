# White Caves — Business Activity #1: Buying & Selling Ontology (AEGIS V6.0)

## 1. Tracks
- **Off-Plan Sales (`BUY_SELL_OFF_PLAN`)**: RERA Escrow Account -> EOI Booking -> SPA -> 4% Oqood Registration -> Developer Commission + 5% VAT.
- **Secondary Sales (`BUY_SELL_SECONDARY`)**: Form A & Form B -> Form F (MOU) + 10% Deposit -> Developer NOC -> DLD Trustee Transfer (4% DLD + Trustee Fee) -> 2% Commission + 5% VAT.

## 2. Synchronized Cross-Repo Surface (`TURING-ECOSYSTEM-SYNC-016`)
- **`White-Caves-Server`**: `server/services/sales/salesPipelineOrchestrator.fp.ts` (+ types, constants, Vitest suite).
- **`White-Caves-Frontend`**: `src/modules/sales/` (`salesPipeline.types.ts`, `salesPipeline.data.ts`, `SalesTransferGateCard.tsx`).
