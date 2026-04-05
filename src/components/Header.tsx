import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, TrendingDown, Skull, Download, Search, X } from 'lucide-react';
import type { RiskTier } from '../types/integration';

interface HeaderProps {
  totalIntegrations: number;
  killedCount: number;
  totalExposure: number;
  reducedExposure: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilters: RiskTier[];
  onToggleFilter: (tier: RiskTier) => void;
  onExport: () => void;
}

const tierConfig: Record<RiskTier, { label: string; activeBg: string; activeText: string; dotColor: string }> = {
  critical: {
    label: 'Critical',
    activeBg: 'bg-red-500/10',
    activeText: 'text-red-400',
    dotColor: 'bg-red-500',
  },
  high: {
    label: 'High',
    activeBg: 'bg-orange-500/10',
    activeText: 'text-orange-400',
    dotColor: 'bg-orange-500',
  },
  medium: {
    label: 'Medium',
    activeBg: 'bg-yellow-500/10',
    activeText: 'text-yellow-400',
    dotColor: 'bg-yellow-500',
  },
  low: {
    label: 'Low',
    activeBg: 'bg-green-500/10',
    activeText: 'text-green-400',
    dotColor: 'bg-green-500',
  },
};

export const Header: React.FC<HeaderProps> = ({
  totalIntegrations,
  killedCount,
  totalExposure,
  reducedExposure,
  searchQuery,
  onSearchChange,
  activeFilters,
  onToggleFilter,
  onExport,
}) => {
  const remainingExposure = totalExposure - reducedExposure;
  const reductionPercent = totalExposure > 0 ? Math.round((reducedExposure / totalExposure) * 100) : 0;

  return (
    <header className="sticky top-0 z-30 glass border-b border-border">
      {/* Top Bar */}
      <div className="px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-glow"
          >
            <Skull className="w-5 h-5 text-white" />
          </motion.div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight leading-tight">
              AccessDecay
            </h1>
            <p className="text-xs text-[var(--text-tertiary)] leading-tight">
              Kill dormant integrations before attackers find them
            </p>
          </div>
        </div>

        {/* Search & Export */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] pointer-events-none" />
            <input
              type="text"
              placeholder="Search integrations..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full sm:w-72 h-10 pl-10 pr-10 bg-surface border border-border rounded-lg text-sm text-white placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all font-sans"
              aria-label="Search integrations"
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-[var(--text-muted)] hover:text-white rounded-full hover:bg-surface-raised transition-colors"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onExport}
            className="h-10 w-10 flex items-center justify-center bg-surface border border-border rounded-lg hover:bg-surface-raised hover:border-border-hover transition-all text-[var(--text-secondary)] hover:text-white"
            aria-label="Export kill report"
            title="Export report"
          >
            <Download className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="px-4 sm:px-6 lg:px-8 py-2.5 border-t border-border bg-surface/30">
        <div className="flex flex-wrap items-center gap-6 sm:gap-8">
          {/* Attack Surface */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-medium">
                Attack Surface
              </span>
              <div className="flex items-center gap-2">
                <motion.span
                  key={remainingExposure}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="text-lg font-bold text-white font-mono tabular-nums leading-tight"
                >
                  {remainingExposure}
                </motion.span>
                {reducedExposure > 0 && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-0.5 text-emerald-400 text-xs font-semibold font-mono"
                  >
                    <TrendingDown className="w-3 h-3" />
                    -{reductionPercent}%
                  </motion.span>
                )}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-8 bg-border" />

          {/* Integrations Count */}
          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-medium">
              Active
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-white font-mono tabular-nums leading-tight">
                {totalIntegrations - killedCount}
              </span>
              <span className="text-xs text-[var(--text-muted)] font-mono">
                / {totalIntegrations}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-8 bg-border" />

          {/* Killed Count */}
          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-medium flex items-center gap-1.5">
              <Skull className="w-3 h-3 text-emerald-500" />
              Killed
            </span>
            <motion.span
              key={killedCount}
              initial={{ scale: 1.15, color: '#10B981' }}
              animate={{ scale: 1, color: '#F1F5F9' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="text-lg font-bold text-white font-mono tabular-nums leading-tight"
            >
              {killedCount}
            </motion.span>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="px-4 sm:px-6 lg:px-8 py-2.5 border-t border-border">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-0.5">
          <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-medium flex-shrink-0 mr-1">
            Risk
          </span>
          {(Object.keys(tierConfig) as RiskTier[]).map((tier) => {
            const config = tierConfig[tier];
            const isActive = activeFilters.length === 0 || activeFilters.includes(tier);
            return (
              <motion.button
                key={tier}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onToggleFilter(tier)}
                className={`
                  relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
                  ${
                    isActive
                      ? `${config.activeBg} ${config.activeText}`
                      : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-surface-raised'
                  }
                `}
                aria-pressed={isActive}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? config.dotColor : 'bg-[var(--text-muted)]'} transition-colors`} />
                {config.label}
              </motion.button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

export default Header;
