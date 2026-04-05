import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Skull } from 'lucide-react';
import type { KillAnimationState } from '../hooks/useKillAnimation';

interface TerminationAnimationProps {
  animationState: KillAnimationState;
  killLines: string[];
  integrationName?: string;
}

export const TerminationAnimation: React.FC<TerminationAnimationProps> = ({
  animationState,
  killLines,
  integrationName,
}) => {
  return (
    <AnimatePresence>
      {animationState.isAnimating && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Termination in progress"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-2xl mx-4 bg-surface border border-red-500/30 rounded-2xl overflow-hidden shadow-2xl shadow-red-500/10"
          >
            {/* Header */}
            <div className="flex items-center gap-2.5 px-5 py-3 bg-red-500/5 border-b border-red-500/20">
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-7 h-7 rounded-lg bg-red-500/10 flex items-center justify-center"
              >
                <Skull className="w-4 h-4 text-red-500" aria-hidden="true" />
              </motion.div>
              <span className="text-sm text-red-400 font-semibold uppercase tracking-wider">
                Termination Sequence
              </span>
              {integrationName && (
                <span className="ml-auto text-xs font-mono text-red-300/60">
                  {integrationName}
                </span>
              )}
            </div>

            {/* Terminal Output */}
            <div className="p-5 bg-black/40 min-h-[200px] max-h-[300px] overflow-y-auto">
              <div className="flex items-center gap-2 mb-4 text-[var(--text-muted)]">
                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="text-xs font-mono">access-decay-terminal</span>
              </div>

              <div className="space-y-1.5 font-mono text-sm">
                {animationState.phase === 'warning' && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-yellow-400/80"
                  >
                    {'>'} WARNING: Initiating termination sequence...
                  </motion.p>
                )}

                {killLines.map((line, index) => (
                  <motion.p
                    key={`${line}-${index}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.15 }}
                    className={
                      line.includes('TERMINATED')
                        ? 'text-emerald-400 font-semibold'
                        : line.includes('ERROR')
                        ? 'text-red-400'
                        : 'text-emerald-300/70'
                    }
                  >
                    {line}
                  </motion.p>
                ))}

                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-emerald-400 ml-1 rounded-sm"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-surface-raised">
              <motion.div
                className="h-full bg-gradient-to-r from-red-500 to-red-400"
                initial={{ width: '0%' }}
                animate={{
                  width: animationState.phase === 'complete' ? '100%' : `${(killLines.length / 7) * 100}%`,
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TerminationAnimation;
