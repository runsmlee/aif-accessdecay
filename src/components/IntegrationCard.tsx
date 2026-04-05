import React from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Square, Clock, User, AlertTriangle } from 'lucide-react';
import type { Integration } from '../types/integration';
import { RiskBadge } from './RiskBadge';
import { KillButton } from './KillButton';

interface IntegrationCardProps {
  integration: Integration;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onKill: (id: string) => void;
  onClick: (id: string) => void;
  isKilling?: boolean;
  isFocused?: boolean;
}

const formatRelative = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
};

export const IntegrationCard: React.FC<IntegrationCardProps> = ({
  integration,
  isSelected,
  onSelect,
  onKill,
  onClick,
  isKilling = false,
  isFocused = false,
}) => {
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      onKill(integration.id);
    } else if (event.key === ' ' || event.key === 'Enter' && event.shiftKey) {
      event.preventDefault();
      onClick(integration.id);
    }
  };

  const isCritical = integration.riskTier === 'critical' && integration.status === 'active';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, x: -20 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      className={`
        relative group bg-surface border rounded-xl overflow-hidden transition-all duration-200
        ${isFocused
          ? 'border-primary ring-2 ring-primary/30 shadow-glow'
          : isCritical
            ? 'border-red-500/20 hover:border-red-500/40 shadow-surface'
            : 'border-border hover:border-border-hover shadow-surface'
        }
        ${integration.status === 'killed' ? 'opacity-40 grayscale-[30%]' : ''}
      `}
      role="article"
      aria-labelledby={`integration-${integration.id}-name`}
    >
      {/* Selection Checkbox */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSelect(integration.id);
        }}
        className="absolute top-3 left-3 p-1.5 rounded-lg hover:bg-surface-raised transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary z-10"
        aria-label={isSelected ? `Deselect ${integration.name}` : `Select ${integration.name}`}
        aria-pressed={isSelected}
      >
        {isSelected ? (
          <CheckSquare className="w-4 h-4 text-primary" />
        ) : (
          <Square className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-secondary)] transition-colors" />
        )}
      </button>

      {/* Main Content */}
      <div
        className="p-4 pl-12 cursor-pointer"
        onClick={() => onClick(integration.id)}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`View details for ${integration.name}`}
      >
        <div className="flex items-start justify-between gap-4">
          {/* Left Side */}
          <div className="flex-1 min-w-0">
            {/* Title Row */}
            <div className="flex items-center gap-2.5 mb-1">
              <h3
                id={`integration-${integration.id}-name`}
                className="text-sm font-semibold text-white truncate"
              >
                {integration.name}
              </h3>
              <RiskBadge tier={integration.riskTier} size="sm" />
              {integration.employeeStatus === 'churned' && (
                <span className="flex items-center gap-1 text-[11px] font-medium text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">
                  <AlertTriangle className="w-3 h-3" />
                  Churned
                </span>
              )}
            </div>

            <p className="text-xs text-[var(--text-secondary)] mb-3 font-mono">
              {integration.service}
            </p>

            {/* Metadata Row */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span className="font-mono">{formatRelative(integration.lastActive)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                <span className="font-mono">{integration.connectedBy}</span>
              </div>
            </div>

            {/* Data Scope Tags */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {integration.dataScope.slice(0, 3).map((scope) => (
                <span
                  key={scope}
                  className="px-2 py-0.5 bg-surface-raised border border-border rounded-md text-[11px] font-mono text-[var(--text-secondary)]"
                >
                  {scope}
                </span>
              ))}
              {integration.dataScope.length > 3 && (
                <span className="px-2 py-0.5 bg-surface-raised border border-border rounded-md text-[11px] font-mono text-[var(--text-muted)]">
                  +{integration.dataScope.length - 3} more
                </span>
              )}
            </div>
          </div>

          {/* Right Side - Score & Action */}
          <div className="flex flex-col items-end gap-3 flex-shrink-0">
            <div className="text-right">
              <div className={`text-2xl font-bold font-mono tabular-nums leading-none ${
                integration.exposureScore >= 80 ? 'text-red-400' :
                integration.exposureScore >= 60 ? 'text-orange-400' :
                integration.exposureScore >= 40 ? 'text-yellow-400' :
                'text-emerald-400'
              }`}>
                {integration.exposureScore}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-medium mt-1">
                Exposure
              </div>
            </div>

            {integration.status === 'active' && (
              <KillButton
                onClick={() => onKill(integration.id)}
                isKilling={isKilling}
                size="sm"
              />
            )}

            {integration.status === 'killed' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-lg">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Killed
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Critical Warning Strip */}
      {isCritical && (
        <div className="h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent" />
      )}
    </motion.div>
  );
};

export default IntegrationCard;
