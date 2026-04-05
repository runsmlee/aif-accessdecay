import React from 'react';
import type { RiskTier } from '../types/integration';

interface RiskBadgeProps {
  tier: RiskTier;
  size?: 'sm' | 'md' | 'lg';
}

const tierConfig: Record<RiskTier, { label: string; bgClass: string; textClass: string; dotClass: string }> = {
  critical: {
    label: 'Critical',
    bgClass: 'bg-red-500/10 border border-red-500/20',
    textClass: 'text-red-400',
    dotClass: 'bg-red-500',
  },
  high: {
    label: 'High',
    bgClass: 'bg-orange-500/10 border border-orange-500/20',
    textClass: 'text-orange-400',
    dotClass: 'bg-orange-500',
  },
  medium: {
    label: 'Medium',
    bgClass: 'bg-yellow-500/10 border border-yellow-500/20',
    textClass: 'text-yellow-400',
    dotClass: 'bg-yellow-500',
  },
  low: {
    label: 'Low',
    bgClass: 'bg-emerald-500/10 border border-emerald-500/20',
    textClass: 'text-emerald-400',
    dotClass: 'bg-emerald-500',
  },
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-[10px] gap-1',
  md: 'px-2.5 py-1 text-xs gap-1.5',
  lg: 'px-3 py-1.5 text-sm gap-1.5',
};

export const RiskBadge: React.FC<RiskBadgeProps> = ({ tier, size = 'md' }) => {
  const config = tierConfig[tier];

  return (
    <span
      className={`inline-flex items-center font-semibold uppercase tracking-wider rounded-md ${config.bgClass} ${config.textClass} ${sizeClasses[size]}`}
      role="status"
      aria-label={`Risk level: ${tier}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass} ${tier === 'critical' ? 'animate-pulse' : ''}`} aria-hidden="true" />
      {config.label}
    </span>
  );
};

export default RiskBadge;
