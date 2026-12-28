---
name: aegis-biz-dept-07-performance-marketing
description: SOPs, lead acquisition, CAC, LTV:CAC ratio, ROAS, and B2B/B2C/C2C funnel segmentation for Dept 07
---

# AEGIS Business Dept 07: Performance Marketing & Growth Engine

## 1. Department Overview & SLA Watchdog
- **Standard SLA:** 15-minute P0 watchdog response.
- **Latency Standard:** Sub-10ms in-memory cache lookup.
- **Statutory Rules:** Strict alignment with UAE DLD, RERA, and FTA tax standards.

## 2. Growth & Unit Economics Formulas (Olivia & Growth Supervisors)
1. **CAC (Customer Acquisition Cost):** `CAC = Total Sales & Marketing Spend / Number of New Closed Clients` (enforced by `DEPT-06` `strictRoasAndCacCircuitBreaker`).
2. **Customer Lifetime Value (LTV) & LTV:CAC:** `LTV = Avg Commission per Client × Repeat/Referral Deals × Gross Margin %`; target `LTV:CAC >= 3:1`.
3. **Business Model Funnel Segmentation:**
   - **B2C:** Direct luxury/off-plan/leasing buyers & tenants.
   - **B2B:** Institutional investors, family offices, corporate relocations, and developer master-allocations.
   - **C2C / B2B2C:** Co-brokerage syndication and owner-to-owner referral marketplaces.

## 3. Operational Procedures
- Run autonomous department engine: `node .agents/zoe-business-assistants/dept-07-performance-marketing/dept.engine.js`
- Execute continuous validation and pipeline synchronization.
- Maintain immutable audit trail of customer interactions and transactional records.
