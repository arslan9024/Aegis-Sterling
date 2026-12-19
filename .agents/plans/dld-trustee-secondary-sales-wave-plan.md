# White Caves — DLD Trustee Transfer & Secondary Sales Wave-by-Wave Plan

> **Governance Baseline**: `AEG-001`..`AEG-051`, `TURING-LAW-000`, `TURING-ECOSYSTEM-SYNC-016`, `TURING-SUPERVISOR-CHAIN-019`, `AEG-042` (`< 350` lines/non-test file, 12-Way Mary Allen Wilkes separation, zero hardcoded values), `AEG-043-P` (Public Privacy Law), `AEG-047` (Atomic Typecheck-First Gate & Modern CS Terminology), `AEG-051` (3-Tier Need-to-Know & Fail-Closed Allowlist + `X-Data-Classification`).
> **Target Trustee Office**: `info@sealra.com`
> **Plan Status**: Canonical Wave Record (R1 AC1, `TURING-ROOT-007`)

---

## 1. Codebase Audit & Gap Analysis

### 1.1 Existing Assets Audited
- **`White-Caves-Server`**:
  - `prisma/schema.prisma` (`DealPipeline`, `Organization` dual trade licenses `7010.01` / `7020.01`, `LifecycleStage` / `DealLifecycle`)
  - `shared/contracts/dealTypes.ts`, `shared/contracts/whiteCavesOntology.ts`, `shared/domain/whiteCavesSharedDagTree.ts`
  - `server/services/deals/dealLifecycle.fp.ts`, `saleLifecycle.fp.ts`, `leasingLifecycle.fp.ts`, `dealOrchestrator.service.ts`
  - `server/routes/secondary-sales.ts`, `server/controllers/secondarySalesController.ts`, `server/routes/secondary-sales.test.ts`
  - `server/services/dld/dldPdfOverlay.service.ts` (`pdf-lib`), `server/services/compliance/vatInvoice.fp.ts` (5% UAE FTA VAT), `server/services/finance/dealCashPayroll.fp.ts`, `server/services/emailService.ts`
  - `server/services/ontology/ontologyRegistry.fp.ts`, `ontologyDepartments.data.ts`, `projectors/rupActionRealization.fp.ts`, `server/services/captain/captainPolicy.fp.ts`, `captainFiveKey.fp.ts`, `server/services/org/orgHierarchy.fp.ts`
- **`White-Caves-Frontend`**:
  - `src/pages/secondary-sales-agent/SalesPipelinePage.tsx`, `src/domains/rbac/supervisorRouting.fp.ts`
  - `shared/domain/whiteCavesObjectTree.data.ts`, `shared/domain/whiteCavesSharedDagTree.ts`
  - `src/portals/md/aicc/sanctum-data/lockedDepartments.ts`, `departments/dept-05.data.ts`, `departments/dept-06.data.ts`
- **`Aegis-Sterling` & `White-Caves-Web`**:
  - `Aegis-Sterling/.agents/aegis.agent.json`, `engines/orchestrator/check-12-way-and-file-limits.ts`
  - `White-Caves-Web/src/data/corporate.data.ts`, `src/data/corporateCareers.data.ts`

### 1.2 Identified Gaps & Upgrade Recommendations

| Area | Current State | Gap vs. Requirements (R2–R5) | Recommended Upgrade |
| :--- | :--- | :--- | :--- |
| **Business Activity Split (R2)** | Single `"Real Estate Buying & Selling Brokerage"` activity; generic `SUP-SL` routing in `captainFiveKey.fp.ts`; single `SalesDeal` node in `whiteCavesObjectTree.data.ts`. | Buying & Selling is not explicitly split into `OFF_PLAN_PRIMARY` (Developer SPA & Oqood, **Claire Sinclair**) vs. `SECONDARY_RESALE` (DLD Registration Trustee transfer, **Victoria Sterling**) across ontology, shared contracts, and routing. | Introduce canonical `SalesBusinessActivity` (`OFF_PLAN_PRIMARY \| SECONDARY_RESALE`), register Claire Sinclair (`SUP-OP-06`) & Victoria Sterling (`SUP-SM-06`) & DLD Trustee Office (`info@sealra.com`) across Ontology, Server, Frontend, Web & AEGIS, and add `resolveSalesActivityRouting`. |
| **Department Floor Numbering Parity (R2)** | `orgHierarchy.fp.ts` & `lockedDepartments.ts` lock `DEPT-05` (`Sales, Services & Operations`), whereas `whiteCavesSharedDagTree.ts` & `supervisorRouting.fp.ts` assign Floor 6 (`SUP-OP-06`, `SUP-SM-06`, `SUP-LS-06`). `ontologyDepartments.data.ts` had legacy labels. | Existing 13,081-seat & 86,988-task tests assert `LOCKED_12_DEPARTMENTS` invariants. | Preserve `LOCKED_12_DEPARTMENTS` codes (`DEPT-05`..`DEPT-12`) untouched; reconcile `ontologyDepartments.data.ts` & `whiteCavesSharedDagTree.ts` metadata and bind Floor 6 Sales Operations (`Claire Sinclair` `SUP-OP-06`, `Victoria Sterling` `SUP-SM-06`, `Daisy` `SUP-LS-06`) via `FLOOR_6_SUPERVISORS`. |
| **8-Stage Secondary Sales Pipeline (R3)** | `saleLifecycle.fp.ts` has 6 stages without `OFF_PLAN_PRIMARY` / `SECONDARY_RESALE` branching; `secondarySalesController.ts` accepts 5 legacy strings. | Missing canonical 8-stage pipeline (`LEAD_QUALIFIED` through `DLD_TRUSTEE_TRANSFER_COMPLETED`), Stage 6 Trustee gate, Stage 7 5% VAT & commission clearance, and Stage 8 immutable completion lock. | Implement pure FP 8-stage state machine (`secondarySalesPipeline.fp.ts`) + OOP orchestrator while preserving backward compatibility for legacy `SaleDeal` and `/api/secondary-sales` routes. |
| **1–9 DLD Trustee Gate (R3)** | `secondarySalesController.ts` contains a stub comment skipping DB validation; zero checklist checks exist. | Missing 9-item DLD Trustee Transfer gate (PDF-only, Dubai REST Contract F activation, merged Passport+EID single PDF for Seller/Buyer/POA Holder, strict E.164+email, conditional POA & Valuation, appointment date lock, `OFF_PLAN_PRIMARY` bypass). | Implement deterministic shared SSOT pure FP gate (`shared/domain/secondarySalesGate.fp.ts`) mirrored identically between Server & Frontend. |
| **Persistence, KYC Merger, VAT & Dispatch (R4)** | `pdf-lib`, `vatInvoice.fp.ts`, and `emailService.ts` exist separately but are not wired to `/api/secondary-sales`. | No `SecondarySaleDeal` Prisma model, no Passport+EID KYC PDF merger, no `/schedule-trustee` endpoint, no Stage 7 VAT wiring, no `info@sealra.com` dispatch packet, and no `X-Data-Classification` / allowlist DTOs on secondary sales routes. | Add `SecondarySaleDeal` Prisma model, `kycPdfMerger.service.ts` (`pdf-lib`), `trusteeDispatchPacket.fp.ts`, Stage 7 VAT/commission clearance, and `/api/secondary-sales/deals/*` with `X-Data-Classification: INTERNAL` & fail-closed DTO projection. |
| **Frontend UI & Styling Hygiene (R5)** | `SalesPipelinePage.tsx` renders 5 legacy columns with inline `style={{}}` (`react/forbid-dom-props` warnings), no 8-stage board, no 1–9 checklist, and no scheduling lock. | Missing 8-stage board, Floor 6 supervisor banner, interactive 1–9 checklist (`PASSED`/`FAILED`/`SKIPPED_OPTIONAL`), KYC PDF merge uploader, and appointment lock/unlock. | Sync shared contracts (`dealTypes.ts`, `salesActivity.*`, `secondarySales.*`), decompose UI into `<350`-line 12-Way files using `tokens.css`, `lucide-react`, and `<AlertBanner />` / toast status with zero inline `style={{}}`. |

---

## 2. Ontology & Department/Supervisor Alignment Map

| Activity Code | Canonical Label | Registration Track | Floor & Dept | Supervisor | Actor ID | Trustee Gate |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `LEASING` | Residential & Commercial Leasing | `EJARI_TENANCY` | Floor 6 · `DEPT-05` (`MGR-05-2`) | Daisy (`SUP-LS-06`) | `EMP-DAISY` | Bypassed (`false`) |
| `OFF_PLAN_PRIMARY` | Buying & Selling — Off-Plan Primary | `DEVELOPER_SPA_OQOOD` | Floor 6 · `DEPT-05` (`MGR-05-1`) | Claire Sinclair (`SUP-OP-06`) | `EMP-CLAIRE` | Bypassed (`false`) |
| `SECONDARY_RESALE` | Buying & Selling — Secondary Resale | `DLD_TRUSTEE_TRANSFER` | Floor 6 · `DEPT-05` (`MGR-05-3`) | Victoria Sterling (`SUP-SM-06`) | `EMP-VICTORIA` | Enforced (`true`) |

- **RUP Use Cases**:
  - `UC-601`: Execute Residential Lease (`EMP_ZOE_LEASE` -> `REG_DEALS`, `PKG_DEPT_06`)
  - `UC-602`: Execute Off-Plan Primary Developer SPA & Oqood (`EMP-CLAIRE` -> `OBJ_ACTIVITY_OFF_PLAN_PRIMARY`, `PKG_DEPT_05`)
  - `UC-603`: Execute Secondary Resale DLD Trustee Transfer (`EMP-VICTORIA` -> `OBJ_ACTIVITY_SECONDARY_RESALE`, `PKG_DEPT_05`)
- **External Stakeholder Actor**: `STK_DLD_TRUSTEE_SEALRA` (`DLD Registration Trustee Office (info@sealra.com)`, `actorType: 'EXTERNAL_TRUSTEE'`).

---

## 3. Wave-by-Wave Implementation Roadmap

1. **Wave 1 (M1 — Contracts, Ontology & Department/Supervisor Alignment)**:
   - Shared `salesActivity.types.ts`, `salesActivity.constants.ts`, extended `dealTypes.ts`, `whiteCavesOntology.ts` (`EXTERNAL_TRUSTEE`), `whiteCavesSharedDagTree.ts`, `whiteCavesSalesObjectTree.data.ts`.
   - Split `ontologyRegistry.data.ts` + `ontologyRegistry.fp.ts`, reconcile `ontologyDepartments.data.ts`, add `UC-602`/`UC-603` in `rupActionRealization.fp.ts`, add `resolveSalesActivityRouting` in `captainFiveKey.fp.ts`.
   - Align `supervisorRouting.fp.ts`, `White-Caves-Web` (`corporate.data.ts`, `corporateCareers.data.ts`), and `Aegis-Sterling` (`aegis.agent.json` + this plan).
2. **Wave 2 (M2 — 8-Stage Pipeline, 1–9 Trustee Gate, KYC PDF Merger & Finance/Dispatch Domain)**:
   - Shared `secondarySales.types.ts`, `secondarySales.constants.ts`, `secondarySalesGate.fp.ts`.
   - Server `secondarySalesPipeline.fp.ts`, `secondarySalesFinance.fp.ts`, `trusteeDispatchPacket.fp.ts`, `kycPdfMerger.fp.ts`, `kycPdfMerger.service.ts` (`pdf-lib`), plus unit tests.
3. **Wave 3 (M3 — Prisma Persistence, Orchestrator & Scheduling API)**:
   - `SecondarySaleDeal` Prisma model, `SecondarySaleRepository`, `SecondarySalesOrchestratorService`, `/api/secondary-sales/deals/*` endpoints with `X-Data-Classification: INTERNAL`, anti-spoofing upload checks, atomic Stage 6/8 transitions, and Supertest integration tests.
4. **Wave 4 (M4 — Frontend 8-Stage Pipeline & Interactive 1–9 Checklist UI)**:
   - Decomposed `<350`-line 12-Way UI (`SalesPipelinePage.tsx`, `SalesPipelineHeader.tsx`, `SecondarySalesBoard.tsx`, `TrusteeChecklistPanel.tsx`, `secondarySales.service.ts`, `SecondarySalesPipeline.css`) and React Testing Library tests.
5. **Wave 5 (M5 — Cross-Repo Verification & AEGIS Quality Gates)**:
   - Full `typecheck`, `lint`, `check:limits` (`< 350` lines), `aegis:gates`, and Vitest suites across all four repositories.
