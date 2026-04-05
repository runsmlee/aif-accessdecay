import React, { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/Header';
import { KillList } from './components/KillList';
import { DetailPanel } from './components/DetailPanel';
import { TerminationAnimation } from './components/TerminationAnimation';
import { useIntegrations } from './hooks/useIntegrations';
import { useKillAnimation } from './hooks/useKillAnimation';
import type { Integration, RiskTier } from './types/integration';

const App: React.FC = () => {
  const {
    integrations,
    killHistory,
    filters,
    setFilters,
    killIntegration,
    selectedIds,
    toggleSelection,
    selectAll,
    clearSelection,
    totalExposure,
    reducedExposure,
    filteredIntegrations,
  } = useIntegrations();

  const { animationState, startAnimation, killLines } = useKillAnimation();

  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [killingIds, setKillingIds] = useState<Set<string>>(new Set());
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [showBulkConfirm, setShowBulkConfirm] = useState(false);

  const activeIntegrations = integrations.filter((i) => i.status === 'active');
  const killedCount = integrations.filter((i) => i.status === 'killed').length;

  const handleKill = useCallback(
    (id: string) => {
      setKillingIds((prev) => new Set(prev).add(id));
      startAnimation(id, () => {
        killIntegration(id);
        setKillingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
        if (selectedIntegration?.id === id) {
          setSelectedIntegration((prev) =>
            prev ? { ...prev, status: 'killed' } : null
          );
        }
      });
    },
    [integrations, killIntegration, selectedIntegration, startAnimation]
  );

  const handleBulkKill = useCallback(() => {
    selectedIds.forEach((id) => {
      handleKill(id);
    });
    setShowBulkConfirm(false);
    clearSelection();
  }, [selectedIds, handleKill, clearSelection]);

  const handleSelectIntegration = useCallback(
    (id: string) => {
      const integration = integrations.find((i) => i.id === id);
      setSelectedIntegration(integration || null);
    },
    [integrations]
  );

  const handleToggleFilter = useCallback(
    (tier: RiskTier) => {
      setFilters((prev) => {
        const tiers = prev.riskTiers.includes(tier)
          ? prev.riskTiers.filter((t) => t !== tier)
          : [...prev.riskTiers, tier];
        return { ...prev, riskTiers: tiers };
      });
    },
    [setFilters]
  );

  const handleExport = useCallback(() => {
    const report = {
      generatedAt: new Date().toISOString(),
      summary: {
        totalIntegrations: integrations.length,
        activeIntegrations: activeIntegrations.length,
        killedIntegrations: killedCount,
        totalExposure,
        reducedExposure,
      },
      killHistory: killHistory.map((k) => ({
        integration: k.integrationName,
        service: k.service,
        killedAt: k.killedAt,
        killedBy: k.killedBy,
        exposureReduced: k.exposureReduced,
      })),
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `access-decay-report-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [integrations, activeIntegrations, killedCount, totalExposure, reducedExposure, killHistory]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't handle if user is typing in an input
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      const activeIds = filteredIntegrations
        .filter((i) => i.status === 'active')
        .map((i) => i.id);

      switch (event.key) {
        case 'j':
          event.preventDefault();
          if (!focusedId && activeIds.length > 0) {
            setFocusedId(activeIds[0]);
          } else if (focusedId) {
            const currentIndex = activeIds.indexOf(focusedId);
            if (currentIndex < activeIds.length - 1) {
              setFocusedId(activeIds[currentIndex + 1]);
            }
          }
          break;
        case 'k':
          event.preventDefault();
          if (focusedId) {
            const currentIndex = activeIds.indexOf(focusedId);
            if (currentIndex > 0) {
              setFocusedId(activeIds[currentIndex - 1]);
            }
          }
          break;
        case 'Enter':
          if (focusedId && !event.shiftKey) {
            event.preventDefault();
            handleKill(focusedId);
          }
          break;
        case 'Escape':
          setFocusedId(null);
          setSelectedIntegration(null);
          clearSelection();
          break;
        case 'a':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            selectAll();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredIntegrations, focusedId, handleKill, selectAll, clearSelection]);

  return (
    <div className="min-h-screen bg-background text-white">
      <Header
        totalIntegrations={integrations.length}
        killedCount={killedCount}
        totalExposure={totalExposure}
        reducedExposure={reducedExposure}
        searchQuery={filters.searchQuery}
        onSearchChange={(query) => setFilters((prev) => ({ ...prev, searchQuery: query }))}
        activeFilters={filters.riskTiers}
        onToggleFilter={handleToggleFilter}
        onExport={handleExport}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Bulk Actions */}
        <AnimatePresence>
          {selectedIds.size > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mb-4 p-3 bg-primary/5 border border-primary/20 rounded-xl flex items-center justify-between"
            >
              <span className="text-sm text-[var(--text-secondary)]">
                <span className="font-semibold text-white">{selectedIds.size}</span>{' '}
                integration{selectedIds.size !== 1 ? 's' : ''} selected
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={clearSelection}
                  className="h-8 px-3 bg-surface-raised hover:bg-surface-overlay border border-border rounded-lg text-sm text-[var(--text-secondary)] hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowBulkConfirm(true)}
                  className="h-8 px-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-lg text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Kill All ({selectedIds.size})
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Kill List */}
        <KillList
          integrations={filteredIntegrations}
          selectedIds={selectedIds}
          onSelect={toggleSelection}
          onKill={handleKill}
          onClick={handleSelectIntegration}
          killingIds={killingIds}
          focusedId={focusedId}
        />

        {/* Empty State */}
        {filteredIntegrations.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-2xl bg-surface border border-border flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">All Clear</h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
              No integrations match your current filters. Try adjusting your search or filters.
            </p>
          </motion.div>
        )}

        {/* Keyboard Shortcuts Help */}
        <div className="mt-10 p-4 bg-surface/50 border border-border rounded-xl">
          <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">
            Keyboard Shortcuts
          </h4>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-key">j</kbd>
              <span>/</span>
              <kbd className="kbd-key">k</kbd>
              <span className="text-[var(--text-muted)]">Navigate</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-key">Enter</kbd>
              <span className="text-[var(--text-muted)]">Kill focused</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-key">Ctrl+A</kbd>
              <span className="text-[var(--text-muted)]">Select all</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-key">Esc</kbd>
              <span className="text-[var(--text-muted)]">Clear selection</span>
            </span>
          </div>
        </div>
      </main>

      {/* Detail Panel */}
      <DetailPanel
        integration={selectedIntegration}
        onClose={() => setSelectedIntegration(null)}
        onKill={handleKill}
        isKilling={selectedIntegration ? killingIds.has(selectedIntegration.id) : false}
      />

      {/* Termination Animation */}
      <TerminationAnimation
        animationState={animationState}
        killLines={killLines}
        integrationName={integrations.find((i) => i.id === animationState.targetId)?.name}
      />

      {/* Bulk Kill Confirmation */}
      <AnimatePresence>
        {showBulkConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-surface border border-red-500/30 rounded-2xl p-6 max-w-md mx-4 shadow-2xl shadow-red-500/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Confirm Bulk Termination
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    This action cannot be undone.
                  </p>
                </div>
              </div>
              <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
                You are about to kill{' '}
                <span className="font-semibold text-white">{selectedIds.size}</span>{' '}
                integration{selectedIds.size !== 1 ? 's' : ''}. All API credentials will be
                revoked immediately.
              </p>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => setShowBulkConfirm(false)}
                  className="h-10 px-4 bg-surface-raised hover:bg-surface-overlay border border-border rounded-lg text-sm text-[var(--text-secondary)] hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBulkKill}
                  className="h-10 px-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-lg text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Kill {selectedIds.size} Integration{selectedIds.size !== 1 ? 's' : ''}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
