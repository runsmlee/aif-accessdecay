export type RiskTier = 'critical' | 'high' | 'medium' | 'low';

export interface Permission {
  name: string;
  scope: 'read' | 'write' | 'admin' | 'full';
  risk: RiskTier;
}

export interface IntegrationMetrics {
  dataAccess: number;
  integrationDepth: number;
  dormancy: number;
  employeeChurn: number;
}

export interface Integration {
  id: string;
  name: string;
  service: string;
  icon: string;
  lastActive: Date;
  connectedBy: string;
  connectedByEmail: string;
  connectedDate: Date;
  employeeStatus: 'active' | 'churned' | 'unknown';
  dataScope: string[];
  permissions: Permission[];
  exposureScore: number;
  metrics: IntegrationMetrics;
  riskTier: RiskTier;
  apiEndpoint: string;
  status: 'active' | 'killed' | 'pending';
  killedAt?: Date;
  killedBy?: string;
}

export interface KillHistoryEntry {
  id: string;
  integrationId: string;
  integrationName: string;
  service: string;
  killedAt: Date;
  killedBy: string;
  exposureReduced: number;
}

export interface FilterState {
  riskTiers: RiskTier[];
  searchQuery: string;
  status: 'active' | 'killed' | 'all';
}
