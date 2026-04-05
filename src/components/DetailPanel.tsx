import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Mail, Shield, Globe, Clock, AlertTriangle } from 'lucide-react';
import type { Integration } from '../types/integration';
import { RiskBadge } from './RiskBadge';
import { ExposureBreakdown } from './ExposureBreakdown';

interface DetailPanelProps {
  integration: Integration | null;
  onClose: () => void;
  onKill: (id: string) => void;
  isKilling?: boolean;
}

const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

const formatRelative = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
};

const MetaRow: React.FC<{ icon: React.ReactNode; label: string; children: React.ReactNode; danger?: boolean }> = ({
  icon, label, children, danger = false,
}) => (
  <div className="flex items-center gap-3 text-sm py-1.5">
    <div className="w-8 h-8 rounded-lg bg-surface-raised flex items-center justify-center flex-shrink-0">
      <span className="text-[var(--text-muted)]">{icon}</span>
    </div>
    <div className="flex-1 min-w-0">
      <span className="text-xs text-[var(--text-muted)]">{label}</span>
      <div className={`text-sm font-mono truncate ${danger ? 'text-red-400' : 'text-white'}`}>
        {children}
      </div>
    </div>
  </div>
);

export const DetailPanel: React.FC<DetailPanelProps> = ({
  integration,
  onClose,
  onKill,
  isKilling = false,
}) => {
  const [showBreakdown, setShowBreakdown] = React.useState(false);

  return (
    <AnimatePresence>
      {integration && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-surface border-l border-border z-50 overflow-y-auto shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-panel-title"
          >
            {/* Header */}
            <div className="sticky top-0 glass border-b border-border px-5 py-4 flex items-center justify-between z-10">
              <h2 id="detail-panel-title" className="text-sm font-semibold text-white uppercase tracking-wider">
                Integration Details
              </h2>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-raised transition-colors text-[var(--text-secondary)] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label="Close panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 space-y-6">
              {/* Service Info */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-raised border border-border flex items-center justify-center text-2xl flex-shrink-0">
                  🔌
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-white leading-tight">{integration.name}</h3>
                  <p className="text-sm text-[var(--text-secondary)] font-mono mt-0.5">{integration.service}</p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <RiskBadge tier={integration.riskTier} size="sm" />
                    {integration.employeeStatus === 'churned' && (
                      <span className="flex items-center gap-1 text-[11px] font-medium text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">
                        <AlertTriangle className="w-3 h-3" />
                        Churned User
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Exposure Breakdown */}
              <ExposureBreakdown
                metrics={integration.metrics}
                exposureScore={integration.exposureScore}
                isExpanded={showBreakdown}
                onToggle={() => setShowBreakdown(!showBreakdown)}
              />

              {/* Metadata */}
              <div className="space-y-1">
                <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">
                  Metadata
                </h4>

                <MetaRow
                  icon={<Clock className="w-4 h-4" />}
                  label="Last Active"
                  danger={false}
                >
                  {formatRelative(integration.lastActive)}{' '}
                  <span className="text-[var(--text-muted)]">({formatDate(integration.lastActive)})</span>
                </MetaRow>

                <MetaRow
                  icon={<User className="w-4 h-4" />}
                  label="Connected By"
                  danger={integration.employeeStatus === 'churned'}
                >
                  {integration.connectedBy}
                </MetaRow>

                <MetaRow
                  icon={<Mail className="w-4 h-4" />}
                  label="Email"
                >
                  <span className="text-xs">{integration.connectedByEmail}</span>
                </MetaRow>

                <MetaRow
                  icon={<Calendar className="w-4 h-4" />}
                  label="Connected"
                >
                  {formatDate(integration.connectedDate)}
                </MetaRow>

                <MetaRow
                  icon={<User className="w-4 h-4" />}
                  label="Employee Status"
                  danger={integration.employeeStatus === 'churned'}
                >
                  {integration.employeeStatus.toUpperCase()}
                </MetaRow>

                <MetaRow
                  icon={<Globe className="w-4 h-4" />}
                  label="API Endpoint"
                >
                  <span className="text-xs">{integration.apiEndpoint}</span>
                </MetaRow>
              </div>

              {/* Data Scope */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Data Scope
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {integration.dataScope.map((scope) => (
                    <span
                      key={scope}
                      className="px-2.5 py-1 bg-surface-raised border border-border rounded-lg text-xs font-mono text-[var(--text-secondary)]"
                    >
                      {scope}
                    </span>
                  ))}
                </div>
              </div>

              {/* Permissions */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  Permissions
                </h4>
                <div className="space-y-2">
                  {integration.permissions.map((permission) => (
                    <div
                      key={permission.name}
                      className="flex items-center justify-between p-3 bg-surface-raised border border-border rounded-lg"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Shield className="w-4 h-4 text-[var(--text-muted)] flex-shrink-0" />
                        <span className="text-sm font-mono text-white truncate">{permission.name}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
                            permission.scope === 'full'
                              ? 'bg-red-500/10 text-red-400'
                              : permission.scope === 'admin'
                              ? 'bg-orange-500/10 text-orange-400'
                              : permission.scope === 'write'
                              ? 'bg-yellow-500/10 text-yellow-400'
                              : 'bg-emerald-500/10 text-emerald-400'
                          }`}
                        >
                          {permission.scope}
                        </span>
                        <RiskBadge tier={permission.risk} size="sm" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kill Button */}
              {integration.status === 'active' && (
                <div className="pt-4 border-t border-border">
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => onKill(integration.id)}
                    disabled={isKilling}
                    className="w-full h-12 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-surface-raised disabled:to-surface-raised disabled:text-[var(--text-muted)] disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-lg shadow-red-500/20 hover:shadow-red-500/30 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    aria-label={`Kill ${integration.name} integration`}
                  >
                    {isKilling ? 'Terminating...' : 'Kill Integration'}
                  </motion.button>
                </div>
              )}

              {integration.status === 'killed' && (
                <div className="pt-4 border-t border-border">
                  <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-center">
                    <div className="flex items-center justify-center gap-2 text-emerald-400 font-semibold">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Integration Terminated
                    </div>
                    {integration.killedAt && (
                      <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                        {formatDate(integration.killedAt)}
                        {integration.killedBy && ` by ${integration.killedBy}`}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DetailPanel;
