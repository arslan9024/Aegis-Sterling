---
name: aegis-biz-dept-06-revenue-finance
description: SOPs, UAE 5% VAT, 9% Corporate Tax reserves, full P&L (Gross/Net Revenue, COGS, Gross Profit, EBIT, EBITDA, PAT), Equity, Amortization, ARR, Working Capital, and escrow sync for Dept 06
---

# AEGIS Business Dept 06: Treasury, Invoicing & Financial Operations

## 1. Department Overview & SLA Watchdog
- **Standard SLA:** 15-minute P0 watchdog response.
- **Latency Standard:** Sub-10ms in-memory cache lookup.
- **Statutory Rules:** Strict alignment with UAE DLD, RERA, and FTA tax standards (`5% VAT`, `9% Corporate Tax`).

## 2. Core Financial & Accounting Formulas (Theodora, Ledgerina, Penny, Daisy)
1. **Gross Sale (GTV) & Revenue:** `GTV = Total Property Transaction Value`; `Gross Revenue = Commission Earned + Advisory/Management Fees`.
2. **Net Revenue:** `Net Revenue = Total (Gross) Revenue - Returns (Clawbacks/Cancellations) - Discounts (Fee Waivers)`.
3. **COGS & Gross Profit:** `COGS = Direct Agent Commission Splits + Referral Fees + Direct Portal Listing Costs`; `Gross Profit = Net Revenue - COGS`.
4. **P&L, EBIT & EBITDA:** `Operating Expenses (OpEx) = Salaries + Marketing + Rent + Tech`; `EBITDA = Gross Profit - OpEx`; `EBIT = EBITDA - Depreciation - Amortization`.
5. **Net Profit & PAT:** `Profit After Tax (PAT) = EBIT - Interest - UAE Corporate Tax (9% Reserve)`.
6. **Equity & Cap Table:** `Assets = Liabilities + Equity` (Ledgerina); tracks paid-in capital, retained earnings, and shareholder equity.
7. **Amortization:** Straight-line amortization of intangible assets (software licenses, CRM IP, Trakheesi/brand intangibles) over useful life.
8. **Annual Run Rate (ARR):** `ARR = (Recurring Management + Leasing + SaaS/Retainer Revenue in Period) × (12 / Months in Period)` (Daisy).
9. **Working Capital & Break-Even:** `Working Capital = Current Assets - Current Liabilities`; `Break-Even Deals = Fixed Costs / (Avg Commission - Variable Cost per Deal)`.
10. **Investor Royalties:** Track preferred-return hurdles and revenue-share waterfalls in coordination with `DEPT-03`.

## 3. Operational Procedures
- Run autonomous department engine: `node .agents/zoe-business-assistants/dept-06-revenue-finance/dept.engine.js`
- Execute continuous validation and pipeline synchronization.
- Maintain immutable audit trail of customer interactions and transactional records.
