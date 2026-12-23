---
name: aegis-biz-dept-10-rera-compliance
description: SOPs, DLD/RERA compliance, Trakheesi approvals, AML/KYC screening, and legal filing for Dept 10
---

# AEGIS Business Dept 10: Legal, RERA & Regulatory Affairs

## 1. Department Overview & SLA Watchdog
- **Standard SLA:** 15-minute P0 watchdog response.
- **Latency Standard:** Sub-10ms in-memory cache lookup.
- **Statutory Rules:** Strict alignment with UAE DLD, RERA, and FTA tax standards.

## 2. Operational Procedures
- Run autonomous department engine: `node .agents/zoe-business-assistants/dept-10-rera-compliance/dept.engine.js`
- Execute continuous validation and pipeline synchronization.
- Maintain immutable audit trail of customer interactions and transactional records.

## 3. Floor 10 EBITDA Enforcement Engine (Zoe Delegation Playbook)
- **Canonical Implementation**:
  - Contracts: `White-Caves-Server/shared/contracts/ebitda.types.ts`
  - Pure FP Math: `White-Caves-Server/server/services/compliance/ebitdaCalculator.fp.ts`
  - OOP Ledger Service: `White-Caves-Server/server/services/compliance/ebitdaLedger.service.ts`
  - RBAC Route: `GET /api/finance/ebitda` (`White-Caves-Server/server/routes/finance/ebitda.routes.ts`)
  - Executive UI: `White-Caves-Frontend/src/features/finance/components/Floor10EbitdaCard.tsx`
- **Statutory & Tax Rules**:
  - Exclude 5% FTA pass-through VAT from gross commission revenue before computing EBITDA.
  - Compute 9% UAE Corporate Tax provision only above the AED 375,000 threshold.
  - Enforce exact Top-Down (`GrossCommissionExclVAT - DirectAgentSplits - OperatingExpenses`) = Bottom-Up (`NetIncome + Interest + Taxes + Depreciation + Amortization`) reconciliation.
  - Flag margin guardrails: `HEALTHY >= 30%`, `WARNING 15%–29.99%` (Floor 10), `CRITICAL < 15%` (Floor 10 + Floor 12 Executive escalation).
  - Mask agent/landlord PII in executive rollups (`AEG-043-P`).
