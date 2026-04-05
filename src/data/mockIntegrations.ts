import type { Integration, KillHistoryEntry } from '../types/integration';

export const mockIntegrations: Integration[] = [
  {
    id: 'int-001',
    name: 'Legacy CRM Sync',
    service: 'Salesforce',
    icon: 'cloud',
    lastActive: new Date('2024-08-15'),
    connectedBy: 'John Smith',
    connectedByEmail: 'john.smith@company.com',
    connectedDate: new Date('2022-03-10'),
    employeeStatus: 'churned',
    dataScope: ['customer_data', 'financial_records', 'pii'],
    permissions: [
      { name: 'read_contacts', scope: 'read', risk: 'medium' },
      { name: 'write_opportunities', scope: 'write', risk: 'high' },
      { name: 'admin_access', scope: 'admin', risk: 'critical' },
    ],
    exposureScore: 94,
    metrics: {
      dataAccess: 95,
      integrationDepth: 85,
      dormancy: 98,
      employeeChurn: 100,
    },
    riskTier: 'critical',
    apiEndpoint: 'api.salesforce.com/v1/integration/legacy-crm',
    status: 'active',
  },
  {
    id: 'int-002',
    name: 'Marketing Analytics',
    service: 'HubSpot',
    icon: 'bar-chart-2',
    lastActive: new Date('2024-11-01'),
    connectedBy: 'Sarah Johnson',
    connectedByEmail: 'sarah.j@company.com',
    connectedDate: new Date('2023-06-20'),
    employeeStatus: 'active',
    dataScope: ['marketing_data', 'contact_lists'],
    permissions: [
      { name: 'read_analytics', scope: 'read', risk: 'low' },
      { name: 'read_contacts', scope: 'read', risk: 'medium' },
    ],
    exposureScore: 45,
    metrics: {
      dataAccess: 60,
      integrationDepth: 40,
      dormancy: 35,
      employeeChurn: 0,
    },
    riskTier: 'medium',
    apiEndpoint: 'api.hubspot.com/analytics/v3',
    status: 'active',
  },
  {
    id: 'int-003',
    name: 'Old Payment Gateway',
    service: 'Stripe',
    icon: 'credit-card',
    lastActive: new Date('2024-01-10'),
    connectedBy: 'Mike Chen',
    connectedByEmail: 'mike.chen@company.com',
    connectedDate: new Date('2021-11-05'),
    employeeStatus: 'churned',
    dataScope: ['payment_data', 'customer_pii', 'financial_records'],
    permissions: [
      { name: 'full_payment_access', scope: 'full', risk: 'critical' },
      { name: 'read_customers', scope: 'read', risk: 'high' },
      { name: 'write_refunds', scope: 'write', risk: 'critical' },
    ],
    exposureScore: 89,
    metrics: {
      dataAccess: 100,
      integrationDepth: 90,
      dormancy: 85,
      employeeChurn: 100,
    },
    riskTier: 'critical',
    apiEndpoint: 'api.stripe.com/v1/legacy-gateway',
    status: 'active',
  },
  {
    id: 'int-004',
    name: 'Support Ticket Import',
    service: 'Zendesk',
    icon: 'headphones',
    lastActive: new Date('2024-12-20'),
    connectedBy: 'Emily Davis',
    connectedByEmail: 'emily.d@company.com',
    connectedDate: new Date('2024-01-15'),
    employeeStatus: 'active',
    dataScope: ['support_tickets'],
    permissions: [
      { name: 'read_tickets', scope: 'read', risk: 'low' },
    ],
    exposureScore: 22,
    metrics: {
      dataAccess: 30,
      integrationDepth: 25,
      dormancy: 15,
      employeeChurn: 0,
    },
    riskTier: 'low',
    apiEndpoint: 'api.zendesk.com/v2/tickets/import',
    status: 'active',
  },
  {
    id: 'int-005',
    name: 'Deprecated Auth Provider',
    service: 'Okta',
    icon: 'shield',
    lastActive: new Date('2024-05-30'),
    connectedBy: 'Alex Thompson',
    connectedByEmail: 'alex.t@company.com',
    connectedDate: new Date('2022-08-12'),
    employeeStatus: 'churned',
    dataScope: ['user_identities', 'authentication_logs', 'group_memberships'],
    permissions: [
      { name: 'admin_users', scope: 'admin', risk: 'critical' },
      { name: 'read_groups', scope: 'read', risk: 'high' },
      { name: 'write_sessions', scope: 'write', risk: 'critical' },
    ],
    exposureScore: 97,
    metrics: {
      dataAccess: 100,
      integrationDepth: 95,
      dormancy: 90,
      employeeChurn: 100,
    },
    riskTier: 'critical',
    apiEndpoint: 'api.okta.com/v1/legacy-auth',
    status: 'active',
  },
  {
    id: 'int-006',
    name: 'CI/CD Pipeline Access',
    service: 'GitHub',
    icon: 'github',
    lastActive: new Date('2024-10-25'),
    connectedBy: 'David Wilson',
    connectedByEmail: 'david.w@company.com',
    connectedDate: new Date('2023-02-28'),
    employeeStatus: 'active',
    dataScope: ['repository_access', 'deployment_keys'],
    permissions: [
      { name: 'write_repos', scope: 'write', risk: 'high' },
      { name: 'read_secrets', scope: 'read', risk: 'critical' },
    ],
    exposureScore: 68,
    metrics: {
      dataAccess: 75,
      integrationDepth: 70,
      dormancy: 55,
      employeeChurn: 0,
    },
    riskTier: 'high',
    apiEndpoint: 'api.github.com/repos/company',
    status: 'active',
  },
  {
    id: 'int-007',
    name: 'Old Data Warehouse',
    service: 'Snowflake',
    icon: 'database',
    lastActive: new Date('2024-04-12'),
    connectedBy: 'Lisa Martinez',
    connectedByEmail: 'lisa.m@company.com',
    connectedDate: new Date('2022-01-20'),
    employeeStatus: 'churned',
    dataScope: ['analytics_data', 'customer_behavior', 'financial_analytics'],
    permissions: [
      { name: 'read_all_tables', scope: 'read', risk: 'high' },
      { name: 'write_analytics', scope: 'write', risk: 'medium' },
    ],
    exposureScore: 76,
    metrics: {
      dataAccess: 85,
      integrationDepth: 80,
      dormancy: 70,
      employeeChurn: 100,
    },
    riskTier: 'high',
    apiEndpoint: 'account.snowflakecomputing.com/api/v1',
    status: 'active',
  },
  {
    id: 'int-008',
    name: 'Communication Bridge',
    service: 'Slack',
    icon: 'message-square',
    lastActive: new Date('2025-01-02'),
    connectedBy: 'Chris Brown',
    connectedByEmail: 'chris.b@company.com',
    connectedDate: new Date('2024-05-10'),
    employeeStatus: 'active',
    dataScope: ['channel_messages', 'user_presence'],
    permissions: [
      { name: 'read_channels', scope: 'read', risk: 'medium' },
    ],
    exposureScore: 18,
    metrics: {
      dataAccess: 25,
      integrationDepth: 20,
      dormancy: 5,
      employeeChurn: 0,
    },
    riskTier: 'low',
    apiEndpoint: 'slack.com/api/conversations',
    status: 'active',
  },
];

export const mockKillHistory: KillHistoryEntry[] = [
  {
    id: 'kill-001',
    integrationId: 'int-old-001',
    integrationName: 'Legacy Mailchimp API',
    service: 'Mailchimp',
    killedAt: new Date('2025-02-15T14:32:00'),
    killedBy: 'admin@company.com',
    exposureReduced: 67,
  },
  {
    id: 'kill-002',
    integrationId: 'int-old-002',
    integrationName: 'Deprecated AWS Key',
    service: 'AWS',
    killedAt: new Date('2025-03-01T09:15:00'),
    killedBy: 'security@company.com',
    exposureReduced: 92,
  },
];

export const calculateExposureScore = (
  metrics: Integration['metrics']
): number => {
  const weighted =
    metrics.dataAccess * 0.35 +
    metrics.integrationDepth * 0.25 +
    metrics.dormancy * 0.25 +
    metrics.employeeChurn * 0.15;
  return Math.round(weighted);
};

export const getRiskTier = (score: number): Integration['riskTier'] => {
  if (score >= 80) return 'critical';
  if (score >= 60) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
};
