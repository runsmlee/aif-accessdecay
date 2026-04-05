import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import type { Integration } from '../types/integration';
import { IntegrationCard } from './IntegrationCard';

interface KillListProps {
  integrations: Integration[];
  selectedIds: Set<string>;
  onSelect: (id: string) => void;
  onKill: (id: string) => void;
  onClick: (id: string) => void;
  killingIds: Set<string>;
  focusedId: string | null;
}

export const KillList: React.FC<KillListProps> = ({
  integrations,
  selectedIds,
  onSelect,
  onKill,
  onClick,
  killingIds,
  focusedId,
}) => {
  // Sort by exposure score (highest first)
  const sortedIntegrations = [...integrations].sort((a, b) => {
    if (a.status === 'killed' && b.status !== 'killed') return 1;
    if (a.status !== 'killed' && b.status === 'killed') return -1;
    return b.exposureScore - a.exposureScore;
  });

  if (integrations.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5">
          <ShieldCheck className="w-8 h-8 text-emerald-400" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">All Clear</h3>
        <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
          No integrations match your current filters. Adjust your filters or add integrations to
          start monitoring.
        </p>
      </motion.div>
    );
  }

  return (
    <div
      className="space-y-3"
      role="list"
      aria-label="Integration kill list"
    >
      <AnimatePresence mode="popLayout">
        {sortedIntegrations.map((integration, index) => (
          <motion.div
            key={integration.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, delay: index * 0.03 }}
            role="listitem"
          >
            <IntegrationCard
              integration={integration}
              isSelected={selectedIds.has(integration.id)}
              onSelect={onSelect}
              onKill={onKill}
              onClick={onClick}
              isKilling={killingIds.has(integration.id)}
              isFocused={focusedId === integration.id}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default KillList;
