import React from 'react';
import { motion } from 'framer-motion';
import { Skull } from 'lucide-react';

interface KillButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isKilling?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
};

export const KillButton: React.FC<KillButtonProps> = ({
  onClick,
  disabled = false,
  isKilling = false,
  size = 'md',
}) => {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || isKilling}
      className={`
        relative inline-flex items-center justify-center font-semibold uppercase tracking-wider
        ${sizeClasses[size]}
        rounded-lg font-sans
        transition-all duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface
        ${
          disabled || isKilling
            ? 'bg-surface-raised text-[var(--text-muted)] cursor-not-allowed border border-border'
            : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-lg shadow-red-500/20 hover:shadow-red-500/30'
        }
      `}
      whileHover={disabled || isKilling ? {} : { scale: 1.02 }}
      whileTap={disabled || isKilling ? {} : { scale: 0.97 }}
      aria-label={isKilling ? 'Terminating integration...' : 'Kill integration'}
    >
      {isKilling ? (
        <>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="flex-shrink-0"
          >
            <Skull className="w-4 h-4" aria-hidden="true" />
          </motion.span>
          <span>Terminating...</span>
        </>
      ) : (
        <>
          <Skull className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>Kill</span>
        </>
      )}
    </motion.button>
  );
};

export default KillButton;
