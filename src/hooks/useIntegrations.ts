import { useState, useCallback, useMemo } from 'react';
import type { Integration, KillHistoryEntry, FilterState } from '../types/integration';
import { mockIntegrations, mockKillHistory } from '../data/mockIntegrations';

export interface UseIntegrationsReturn {
  integrations: Integration[];
  killHistory: KillHistoryEntry[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  killIntegration: (id: string) => void;
  bulkKill: (ids: string[]) => void;
  selectedIds: Set<string>;
  toggleSelection: (id: string) => void;
  selectAll: () => void;
  clearSelection: () => void;
  totalExposure: number;
  reducedExposure: number;
  filteredIntegrations: Integration[];
}

export const useIntegrations = (): UseIntegrationsReturn => {
  const [integrations, setIntegrations] = useState<Integration[]>(mockIntegrations);
  const [killHistory, setKillHistory] = useState<KillHistoryEntry[]>(mockKillHistory);
  const [filters, setFilters] = useState<FilterState>({
    riskTiers: [],
    searchQuery: '',
    status: 'active',
  });
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const filteredIntegrations = useMemo(() => {
    return integrations.filter((integration) => {
      if (filters.status !== 'all' && integration.status !== filters.status) {
        return false;
      }
      if (filters.riskTiers.length > 0 && !filters.riskTiers.includes(integration.riskTier)) {
        return false;
      }
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        return (
          integration.name.toLowerCase().includes(query) ||
          integration.service.toLowerCase().includes(query) ||
          integration.connectedBy.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [integrations, filters]);

  const totalExposure = useMemo(() => {
    return mockIntegrations.reduce((sum, int) => sum + int.exposureScore, 0);
  }, []);

  const reducedExposure = useMemo(() => {
    const killedIds = new Set(killHistory.map((k) => k.integrationId));
    return integrations
      .filter((int) => int.status === 'killed' || killedIds.has(int.id))
      .reduce((sum, int) => sum + int.exposureScore, 0);
  }, [integrations, killHistory]);

  const killIntegration = useCallback((id: string) => {
    setIntegrations((prev) =>
      prev.map((int) =>
        int.id === id
          ? { ...int, status: 'killed' as const, killedAt: new Date(), killedBy: 'current-user' }
          : int
      )
    );

    const integration = integrations.find((int) => int.id === id);
    if (integration) {
      const historyEntry: KillHistoryEntry = {
        id: `kill-${Date.now()}`,
        integrationId: id,
        integrationName: integration.name,
        service: integration.service,
        killedAt: new Date(),
        killedBy: 'current-user',
        exposureReduced: integration.exposureScore,
      };
      setKillHistory((prev) => [historyEntry, ...prev]);
    }

    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, [integrations]);

  const bulkKill = useCallback((ids: string[]) => {
    ids.forEach((id) => {
      killIntegration(id);
    });
  }, [killIntegration]);

  const toggleSelection = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    const activeIds = filteredIntegrations
      .filter((int) => int.status === 'active')
      .map((int) => int.id);
    setSelectedIds(new Set(activeIds));
  }, [filteredIntegrations]);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  return {
    integrations,
    killHistory,
    filters,
    setFilters,
    killIntegration,
    bulkKill,
    selectedIds,
    toggleSelection,
    selectAll,
    clearSelection,
    totalExposure,
    reducedExposure,
    filteredIntegrations,
  };
};
