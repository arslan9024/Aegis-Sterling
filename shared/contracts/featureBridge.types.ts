export type FeatureTicketStatus = 'QUEUED' | 'IN_PROGRESS' | 'SHIPPED';

export interface ZoeFeatureTicket {
  readonly id: string;
  readonly submittedByZoeId: string;
  readonly departmentCode: string;
  readonly bottleneckSummary: string;
  readonly revenueImpactAed: number;
  readonly targetAegisDirectorId: string;
  readonly status: FeatureTicketStatus;
  readonly createdAt: string;
}

export interface SubmitFeatureTicketInput {
  readonly submittedByZoeId: string;
  readonly departmentCode: string;
  readonly bottleneckSummary: string;
  readonly revenueImpactAed: number;
}
