---
name: aegis-biz-dept-03-commercial-investment
description: SOPs, commercial yields, NOI, Cap Rate, IRR, Equity Funds, Corporate/Asset Valuation, Investor Royalties, and LTV underwriting for Dept 03
---

# AEGIS Business Dept 03: Commercial Acquisitions & Capital Markets

## 1. Department Overview & SLA Watchdog
- **Standard SLA:** 15-minute P0 watchdog response.
- **Latency Standard:** Sub-10ms in-memory cache lookup.
- **Statutory Rules:** Strict alignment with UAE DLD, RERA, and FTA tax standards.

## 2. Investment, Fund & Valuation Formulas (Maya, Ghada, Rania)
1. **Equity Funds & Capital Calls:** Structure LP/GP real estate syndications, track committed vs. called capital, and manage distribution waterfalls.
2. **Investor Royalties & Preferred Return:** `Royalty / Pref Payout = Invested Capital × Preferred Rate` prior to GP promote split.
3. **Corporate & Asset Valuation:** Property CMA/Comparable valuation + Corporate Valuation (`DCF` and `EV/EBITDA` multiples).
4. **NOI & Cap Rate:** `NOI = Gross Rental Income - Operating Expenses (excl. Debt Service)`; `Cap Rate = NOI / Property Value`.
5. **Gross & Net Rental Yield:** `Gross Yield = Annual Rent / Purchase Price`; `Net Yield = NOI / Total Acquisition Cost (incl. 4% DLD + Fees)`.
6. **IRR & LTV:** Internal Rate of Return (`IRR`) on multi-year hold; `Loan-to-Value (LTV) = Mortgage Principal / Appraised Property Value`.

## 3. Operational Procedures
- Run autonomous department engine: `node .agents/zoe-business-assistants/dept-03-commercial-investment/dept.engine.js`
- Execute continuous validation and pipeline synchronization.
- Maintain immutable audit trail of customer interactions and transactional records.
