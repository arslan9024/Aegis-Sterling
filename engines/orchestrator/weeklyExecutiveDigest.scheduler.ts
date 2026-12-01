/**
 * Weekly Executive Digest Scheduler for Founder & MD Arslan Malik (Fix 100)
 */
export interface WeeklyDigestMetrics {
  weekEndingIso: string;
  activeListings: number;
  ejariRegistered: number;
  grossCommissionAed: number;
  trakheesiAlertsCount: number;
}

export class WeeklyExecutiveDigestScheduler {
  formatDigest(metrics: WeeklyDigestMetrics): string {
    return [
      `AEGIS V6.0 Weekly Executive Digest (${metrics.weekEndingIso})`,
      `• Active Listings: ${metrics.activeListings}`,
      `• Ejari Registered: ${metrics.ejariRegistered}`,
      `• Gross Commission: AED ${metrics.grossCommissionAed.toLocaleString('en-US')}`,
      `• Trakheesi Alerts: ${metrics.trakheesiAlertsCount}`,
    ].join('\n');
  }
}
