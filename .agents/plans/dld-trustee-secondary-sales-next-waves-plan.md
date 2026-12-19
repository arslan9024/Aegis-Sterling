# White Caves — DLD Trustee Transfer & Secondary Sales: Next Waves Plan (Waves 6–9)

> **Governance Baseline**: `AEG-001`..`AEG-051`, `TURING-LAW-000`, `TURING-ROOT-007`, `TURING-ECOSYSTEM-SYNC-016`, `TURING-CENTRAL-SECRETS-018`, `TURING-SUPERVISOR-CHAIN-019`, `AEG-042` (`< 350` lines/non-test file, 12-Way separation, zero hardcoded values), `AEG-047`, `AEG-051`.
> **Prior Completed Waves (1–5)**: Recorded in `Aegis-Sterling/.agents/plans/dld-trustee-secondary-sales-wave-plan.md`.
> **Status**: Ready for Execution in Next Session.

---

## 1. Current Baseline (Completed in Waves 1–5)

- **Ontology & Business Activity Split**: Buying & Selling split into `OFF_PLAN_PRIMARY` (Claire Sinclair · `SUP-OP-06`, Developer SPA & Oqood) and `SECONDARY_RESALE` (Victoria Sterling · `SUP-SM-06`, DLD Registration Trustee transfer) across `White-Caves-Server`, `White-Caves-Frontend`, `White-Caves-Web`, and `Aegis-Sterling`.
- **8-Stage Pipeline & 1–9 DLD Trustee Gate**: Mirrored `shared/contracts/secondarySales.{types,constants}.ts` and `shared/domain/secondarySalesGate.fp.ts` enforcing PDF-only + `%PDF-` magic-byte checks, Dubai REST Contract F activation, merged Passport+EID PDFs (items 4, 5, 8), E.164 + email (item 6), conditional POA (7, 8) and Valuation Report (9), Stage 6/8 appointment locks, Stage 7 5% VAT clearance, and `OFF_PLAN_PRIMARY` bypass.
- **Backend & Persistence**: `SecondarySaleDeal` Prisma model, `KycPdfMergerService` (`pdf-lib`), `SecondarySaleRepository`, `SecondarySalesOrchestratorService` (idempotent `info@sealra.com` dispatch claim & `409 IMMUTABLE_COMPLETED_DEAL`), and `/api/secondary-sales/deals/*` with `X-Data-Classification: INTERNAL`.
- **Frontend**: 12-Way `<350`-line UI in `White-Caves-Frontend/src/pages/secondary-sales-agent/` (`SalesPipelinePage.tsx`, `SalesPipelineHeader.tsx`, `SecondarySalesBoard.tsx`, `TrusteeChecklistPanel.tsx`, `secondarySales.service.ts`, `SecondarySalesPipeline.css`).

---

## 2. Next Waves Roadmap (Waves 6–9)

### Wave 6 — Database Migration, Object Storage & Document Vault Wiring
**Goal**: Move `SecondarySaleDeal` and uploaded/merged PDFs from schema/in-memory stubs to production-ready Postgres + persistent object storage.

1. **Prisma Migration & Seed**:
   - Generate and apply the Prisma migration for `SecondarySaleDeal` in `White-Caves-Server/prisma/`.
   - Add deterministic dev/staging seed records covering both `OFF_PLAN_PRIMARY` (Claire Sinclair) and `SECONDARY_RESALE` (Victoria Sterling) deals at Stages 4, 5, 6, and 7.
2. **Persistent PDF Storage & Signed Access**:
   - Wire `KycPdfMergerService` and checklist upload handlers to store merged KYC PDFs and mandatory/conditional documents (Items 1–9) in the configured object storage bucket (secrets strictly in `White-Caves/secrets/` per `TURING-CENTRAL-SECRETS-018`).
   - Enforce `AEG-051` (`CONFIDENTIAL` / `INTERNAL`) classification headers and short-lived signed download URLs for KYC documents; mask `mobileE164` and passport/EID metadata in public/audit logs (`AEG-043-P`).
3. **Verification**:
   - Run `prisma validate`, targeted repository/storage integration tests, `typecheck`, and `check:limits`.

---

### Wave 7 — Live Integrations (Zoho 5% VAT Clearance, `info@sealra.com` Email Dispatch & Dubai REST Hook)
**Goal**: Replace stubbed/dry-run external handoffs with production-safe, idempotent integrations.

1. **Stage 7 — Zoho Books 5% UAE FTA VAT & Commission Clearance**:
   - Connect `secondarySalesFinance.fp.ts` to the live Zoho Books / Finance invoice clearance service (5% UAE VAT + 9% corporate tax reserve tracking).
   - Add an idempotent webhook/polling sync endpoint so Stage 7 (`FINANCE_VAT_AND_COMMISSION_CLEARANCE`) automatically unlocks once Finance marks VAT & commission cleared.
2. **Stage 6 — Live Trustee Appointment Email Dispatch (`info@sealra.com`)**:
   - Wire `SecondarySalesOrchestratorService` to `server/services/emailService.ts` to send the `TrusteeDispatchPacket` with attached PDFs (Title Deed, NOC, Activated Contract F, Merged Seller/Buyer KYC, and conditional POA/Valuation PDFs).
   - Persist delivery status, message ID, and retry-safe idempotency key on `SecondarySaleDeal` so duplicate clicks never double-email `info@sealra.com`.
3. **Item #3 — Dubai REST Contract F Activation Verification**:
   - Add a `1500ms`-timeout external verification adapter for Dubai REST Contract F status with fail-closed fallback and manual supervisor override audit trail.
4. **Verification**:
   - Mocked HTTP/SMTP integration tests verifying idempotency, timeout fail-closed behavior, and Stage 6/7/8 transitions.

---

### Wave 8 — Off-Plan Primary (`OFF_PLAN_PRIMARY`) Dedicated Pipeline & Claire Sinclair Workspace
**Goal**: Bring the first-hand developer sales track to full feature parity with Secondary Resale.

1. **Shared Contracts & Pure FP Gate**:
   - Add mirrored `shared/contracts/offPlanSales.{types,constants}.ts` and `shared/domain/offPlanSalesGate.fp.ts` covering Off-Plan stages: `LEAD_QUALIFIED` → `EOI_BOOKING_PAID` → `DEVELOPER_SPA_SIGNED` → `OQOOD_4PCT_DLD_REGISTERED` → `ESCROW_MILESTONES_ACTIVE` → `HANDOVER_TITLE_DEED_ISSUED`.
2. **Backend & Frontend**:
   - Wire `/api/off-plan-sales/deals/*` under **Claire Sinclair (`SUP-OP-06`)** with `UC-602` ontology alignment and `X-Data-Classification: INTERNAL`.
   - Build `<350`-line 12-Way React components for Claire Sinclair's Off-Plan pipeline with SPA/Oqood checklist and escrow milestone progress.
3. **Ecosystem Sync (`TURING-ECOSYSTEM-SYNC-016`)**:
   - Update DMS open positions, TMS labeled task collections, and `White-Caves-Web` public Off-Plan / Secondary pages as needed.

---

### Wave 9 — Pre-Existing Baseline Hygiene & Cross-Repo Release Commit
**Goal**: Clear pre-existing monorepo warnings/failures discovered during Wave 5 and land all work cleanly on `main`.

1. **Pre-Existing Baseline Fixes**:
   - `White-Caves-Server`: Install/configure `@typescript-eslint/parser` in `eslint.config.mjs` and add a `lint` script to `package.json`.
   - `White-Caves-Server`: Investigate and fix the 4 pre-existing unrelated failing tests (`contractParity.test.ts`, `scheduler.test.ts`, `reporting.test.ts`, `chromiumLockHygiene.test.ts`).
   - `White-Caves-Frontend`: Resolve the legacy Redux/Provider test stall in `test:forks`.
   - `Aegis-Sterling`: Fix the pre-existing TypeScript error in `src/rules/masterRules.fp.ts` (`'AEG-051'` `'SECURITY'` pillar union).
   - `White-Caves-Web`: Fix the 1 pre-existing ESLint warning in `src/app/rent/[slug]/page.tsx`.
2. **Final Verification & Git Release**:
   - Run `typecheck`, `lint`, `check:limits`, `aegis:gates`, and full test suites across all 4 repos.
   - Commit and push changes across `White-Caves-Server`, `White-Caves-Frontend`, `White-Caves-Web`, and `Aegis-Sterling` using conventional commits.

---

## 3. Ready-to-Use Next-Session Handoff Prompt

Copy and paste this in your next chat session tomorrow:

> Read `Aegis-Sterling/.agents/plans/dld-trustee-secondary-sales-next-waves-plan.md` and `Aegis-Sterling/.agents/plans/dld-trustee-secondary-sales-wave-plan.md`. First verify `git status` across `White-Caves-Server`, `White-Caves-Frontend`, `White-Caves-Web`, and `Aegis-Sterling`, then execute Waves 6–9 step by step (or start with Wave 6 if we want to review between waves). Enforce `AEG-042` (`<350` lines, 12-Way separation), `AEG-047` (typecheck-first), `AEG-051` (`X-Data-Classification` + allowlist DTOs), and `TURING-ECOSYSTEM-SYNC-016`.
