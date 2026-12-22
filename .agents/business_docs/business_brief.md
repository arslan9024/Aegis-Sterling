# White Caves Real Estate LLC — Shared Ecosystem Business Brief

> **Canonical Location**: `Aegis-Sterling/.agents/business_docs/business_brief.md` (per `TURING-ROOT-007`)
> **Owner**: Arslan Malik (Founder & MD, White Caves Real Estate LLC)
> **Purpose**: Single shared business & operational brief connecting all White Caves repositories.

---

## 1. Executive Summary

White Caves Real Estate LLC is a Dubai-based real estate brokerage and property management enterprise operating on a unified, AI-orchestrated ecosystem. Every repository in the monorepo serves a distinct operational layer of the business while staying synchronized through shared contracts, centralized secrets, and a single database schema.

---

## 2. Connected Repositories & Canonical Ports

| Repository | Role | Canonical Port | Primary Responsibility |
| :--- | :--- | :--- | :--- |
| **`White-Caves-Server`** | Backend & API Core | `:5001` | Express/Node API, Prisma ORM (Schema SSOT), RBAC, DLD/Ejari statutory compliance, WhatsApp Gateway, payment/VAT/tax logic. |
| **`White-Caves-Frontend`** | Internal CRM (`AICC-Sanctum`) | `:3000` | Internal operations portal, DMS (12 Corporate Floors), ERMS (Actors & Properties), TMS (Tasks & Actions), and Zoe COO AI assistant suite. |
| **`White-Caves-Web`** | Public Web Portal | `:3001` | Public-facing SEO website, property listings, lead capture, and `/careers` openings synchronized with DMS. |
| **`White-Caves-Mobile`** | Mobile App | `:8081` | Field agent and client mobile experience connected to `White-Caves-Server`. |
| **`Aegis-Sterling`** | Sovereign Engineering Brain | `:3333` (Aegis UI) | Governance (`AEG-001`–`AEG-058`), static/security gates, 12-Way decomposition enforcement, and engineering subagent orchestration. |

---

## 3. Core Business Architecture

### 3.1 DMS / ERMS / TMS Separation
- **DMS (Department Management System)**: 12 Corporate Floors led by **AI Zoe (COO)** under the `1-12-108` Mesh Topology (`1 MD` → `12 Directors` → `108 Managers` → `1,296 Assistant Managers` → `11,664 Supervisors`), with manual CRUD for `TEAM_LEADER` and `EMPLOYEE`.
- **ERMS (Entity & Resource Management System)**: Actors (leads, clients, landlords, brokers) and Properties (units, buildings, contracts).
- **TMS (Task Management System)**: Labeled task collections and actions, each anchored to a single accountable AI Supervisor actor.

### 3.2 Dubai Statutory & Financial Compliance
- **DLD & Ejari**: Idempotency keys on all statutory submissions; `1500ms` timeout on external government APIs.
- **Tax & Reserves**: Automated calculation of UAE **5% VAT** and **9% Corporate Tax** reserves.
- **Deal Integrity**: `COMPLETED` deals are immutable; statutory gate completions award `+500 XP` (`60%` → `70%` split).

---

## 4. Cross-Repo Synchronization & SSOT Rules

1. **Database Schema SSOT**: `White-Caves-Server/prisma/schema.prisma`
2. **Shared Contracts & Ports**: `shared/contracts/` and `ports.manifest.json`
3. **Centralized Secrets**: `White-Caves/secrets/` (never scattered in app repos)
4. **Team Separation**:
   - **AEGIS Engineering Team** (`Aegis-Sterling/.agents/aegis-engineering/`): Software development, architecture, testing, and CI/CD (`clientContactAllowed: false`).
   - **Zoe's Business Team** (`Aegis-Sterling/.agents/zoe-business-assistants/`): Real estate business operations (`zoe-sanctum-dept-*`).
5. **Lockstep Updates (`TURING-ECOSYSTEM-SYNC-016`)**: Domain, hierarchy, or operational changes must be synchronized across `White-Caves-Server`, `White-Caves-Frontend`, `White-Caves-Web`, and `Aegis-Sterling` in the same wave.
