import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Link, Clock, UserX } from 'lucide-react';
import type { IntegrationMetrics } from '../types/integration';

interface ExposureBreakdownProps {
  metrics: IntegrationMetrics;
  exposureScore: number;
  isExpanded?: boolean;
  onToggle?: () => void;
}

interface MetricRowProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  description: string;
  colorClass: string;
  barColor: string;
}

const MetricRow: React.FC<MetricRowProps> = ({ icon, label, value, description, colorClass, barColor }) => {
  return (
    <div className="flex items-start gap-3">
      <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5 ${barColor}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm text-[var(--text-secondary)]">{label}</span>
          <span className={`text-sm font-bold font-mono tabular-nums ${colorClass}`}>{value}%</span>
        </div>
        <div className="h-1.5 bg-surface-raised rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${barColor}`}
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
          />
        </div>
        <p className="mt-1 text-xs text-[var(--text-muted)]">{description}</p>
      </div>
    </div>
  );
};

export const ExposureBreakdown: React.FC<ExposureBreakdownProps> = ({
  metrics,
  exposureScore,
  isExpanded = false,
  onToggle,
}) => {
  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-red-400';
    if (score >= 60) return 'text-orange-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-emerald-400';
  };

  return (
    <div className="bg-surface-raised border border-border rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-surface-overlay/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset rounded-xl"
        aria-expanded={isExpanded}
        aria-controls="exposure-breakdown-content"
      >
        <div className="flex items-center gap-3">
          <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-medium">
            Exposure Score
          </span>
          <span className={`text-2xl font-bold font-mono tabular-nums ${getScoreColor(exposureScore)}`}>
            {exposureScore}
          </span>
        </div>
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[var(--text-muted)]"
          aria-hidden="true"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            id="exposure-breakdown-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-border overflow-hidden"
          >
            <div className="p-4 space-y-5">
              <MetricRow
                icon={<Database className="w-4 h-4 text-red-400" />}
                label="Data Access"
                value={metrics.dataAccess}
                description="Scope and sensitivity of accessible data"
                colorClass="text-red-400"
                barColor="bg-red-500/20"
              />
              <MetricRow
                icon={<Link className="w-4 h-4 text-orange-400" />}
                label="Integration Depth"
                value={metrics.integrationDepth}
                description="Number of connected systems and APIs"
                colorClass="text-orange-400"
                barColor="bg-orange-500/20"
              />
              <MetricRow
                icon={<Clock className="w-4 h-4 text-yellow-400" />}
                label="Dormancy"
                value={metrics.dormancy}
                description="Time since last API activity detected"
                colorClass="text-yellow-400"
                barColor="bg-yellow-500/20"
              />
              <MetricRow
                icon={<UserX className="w-4 h-4 text-purple-400" />}
                label="Employee Churn"
                value={metrics.employeeChurn}
                description="Risk from departed employees with access"
                colorClass="text-purple-400"
                barColor="bg-purple-500/20"
              />

              <div className="pt-3 border-t border-border">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--text-muted)]">CALCULATION:</span>
                  <span className="text-[var(--text-tertiary)]">
                    (Data×0.35) + (Depth×0.25) + (Dormancy×0.25) + (Churn×0.15)
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExposureBreakdown;
