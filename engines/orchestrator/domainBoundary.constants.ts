export type DomainTrack = 'TRACK_1_AEGIS_ENGINEERING' | 'TRACK_2_ZOE_BUSINESS_OPS';

export interface DomainBoundaryContract {
  readonly track: DomainTrack;
  readonly allowedScope: readonly string[];
  readonly forbiddenDriftScope: readonly string[];
}

export interface MemberRupTriadAudit {
  readonly memberId: string;
  readonly name: string;
  readonly track: DomainTrack;
  readonly actorNodeId: string;
  readonly actionCode: string;
  readonly objectType: string;
  readonly domainDriftDetected: boolean;
}

export const STRICT_DOMAIN_CONTRACTS: Readonly<Record<DomainTrack, DomainBoundaryContract>> = {
  TRACK_1_AEGIS_ENGINEERING: {
    track: 'TRACK_1_AEGIS_ENGINEERING',
    allowedScope: [
      'AST_CODE_GENERATION',
      'TYPECHECK_AND_LINT_GATES',
      'PRISMA_SCHEMA_AND_CONTRACTS',
      'PLAYWRIGHT_AND_VITEST_VERIFICATION',
      'SECURITY_PRIVACY_AEG_043P_AUDIT',
      'CI_CD_AND_INFRA_SUPERVISION',
    ],
    forbiddenDriftScope: [
      'TENANT_OR_LANDLORD_OUTREACH',
      'PROPERTY_LISTING_SYNDICATION',
      'WHATSAPP_LEAD_CAMPAIGNS',
      'DLD_CONTRACT_EXECUTION',
      'REAL_ESTATE_SALES_OR_LEASING',
    ],
  },
  TRACK_2_ZOE_BUSINESS_OPS: {
    track: 'TRACK_2_ZOE_BUSINESS_OPS',
    allowedScope: [
      'LEASING_AND_PROPERTY_MANAGEMENT',
      'OFF_PLAN_AND_SECONDARY_SALES',
      'INVENTORY_VERIFICATION_AND_DEWA_KYC',
      'WHATSAPP_CAMPAIGNS_AND_LEAD_NURTURING',
      'DLD_FORM_A_B_I_AND_TENANCY_OPS',
      'PDC_CHEQUE_AND_ZOHOBOOKS_LEDGER',
    ],
    forbiddenDriftScope: [
      'MODIFYING_TYPESCRIPT_SOURCE_CODE',
      'ALTERING_PRISMA_MIGRATIONS',
      'BYPASSING_AEGIS_GOVERNANCE_GATES',
      'EDITING_CI_CD_OR_PORTS_MANIFEST',
    ],
  },
};
