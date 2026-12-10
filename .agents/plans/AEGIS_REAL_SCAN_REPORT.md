# AEGIS Real Codebase Scan Report
> Generated: 2026-12-10T11:38:12.214Z | Repos: White-Caves-Frontend, White-Caves-Server, White-Caves-Web, Aegis-Sterling | Files Scanned: 9623 | Findings: 134

## Summary by Rule
- **AEG-042**: 103
- **PHOENIX-TS-STRICT**: 4
- **AEGIS-TS-MIGRATION**: 27

## Top 30 Concrete Findings
| ID | Repo | Rule | Severity | File | Detail |
| :--- | :--- | :--- | :--- | :--- | :--- |
| SCAN-0001 | White-Caves-Frontend | AEG-042 | MEDIUM | `src/adapters/BasePortalAdapter.ts` | 351 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0002 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/LindaOutreachPlanner.ts` | 479 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0003 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/accounts/AccountBootstrapManager.ts` | 412 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0004 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/accounts/AccountConfigManager.ts` | 582 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0005 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/accounts/AccountHealthMonitor.ts` | 665 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0006 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/accounts/DynamicAccountManager.ts` | 382 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0007 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/accounts/HealthScorer.ts` | 622 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0008 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/analytics/AnalyticsDashboard.ts` | 438 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0009 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/analytics/AnalyticsManager.ts` | 541 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0010 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/analytics/OperationalAnalytics.ts` | 359 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0011 | White-Caves-Server | AEG-042 | HIGH | `server/services/whatsapp/linda-core/imported/src/analytics/PortfolioAnalyticsService.ts` | 939 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0012 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/analytics/ReportGenerator.ts` | 498 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0013 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/analytics/reports/ReportGenerator.ts` | 490 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0014 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/analytics/UptimeTracker.ts` | 445 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0015 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/campaigns/CampaignExecutor.ts` | 396 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0016 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/campaigns/CampaignRateLimiter.ts` | 355 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0017 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/campaigns/CampaignScheduler.ts` | 359 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0018 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/campaigns/CampaignService.ts` | 549 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0019 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/campaigns/CampaignWorkspace.ts` | 661 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0020 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/commands/AnalyticsCommands.ts` | 525 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0021 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/commands/CampaignCommands.ts` | 384 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0022 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/commands/InvoiceCommands.ts` | 491 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0023 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/commands/LindaConversationLearner.ts` | 485 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0024 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/connection/ClientHealthMonitor.ts` | 554 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0025 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/connection/ConnectionEnhancements.ts` | 365 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0026 | White-Caves-Server | AEG-042 | HIGH | `server/services/whatsapp/linda-core/imported/src/connection/ConnectionManager.ts` | 742 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0027 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/connection/ProtocolErrorRecoveryManager.ts` | 440 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0028 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/core/AdminConfigInterface.ts` | 447 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0029 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/core/CacheManager.ts` | 363 lines exceeds 350-line Single Purpose File ceiling. |
| SCAN-0030 | White-Caves-Server | AEG-042 | MEDIUM | `server/services/whatsapp/linda-core/imported/src/database/schemas/AnalyticsSchema.ts` | 370 lines exceeds 350-line Single Purpose File ceiling. |