import { useState, useCallback, useRef, useEffect } from 'react';

export interface KillAnimationState {
  isAnimating: boolean;
  targetId: string | null;
  phase: 'idle' | 'warning' | 'terminate' | 'cleanup' | 'complete';
}

export interface UseKillAnimationReturn {
  animationState: KillAnimationState;
  startAnimation: (id: string, onComplete: () => void) => void;
  killLines: string[];
}

const TERMINAL_LINES = [
  '> INITIATING TERMINATION SEQUENCE...',
  '> REVOKING API CREDENTIALS...',
  '> INVALIDATING ACCESS TOKENS...',
  '> PURGING CACHED PERMISSIONS...',
  '> NOTIFYING SERVICE PROVIDER...',
  '> AUDIT LOG UPDATED',
  '> INTEGRATION TERMINATED',
];

export const useKillAnimation = (): UseKillAnimationReturn => {
  const [animationState, setAnimationState] = useState<KillAnimationState>({
    isAnimating: false,
    targetId: null,
    phase: 'idle',
  });
  const [killLines, setKillLines] = useState<string[]>([]);
  const onCompleteRef = useRef<(() => void) | null>(null);
  const timeoutRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAllTimeouts = useCallback(() => {
    timeoutRefs.current.forEach(clearTimeout);
    timeoutRefs.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimeouts();
    };
  }, [clearAllTimeouts]);

  const startAnimation = useCallback((id: string, onComplete: () => void) => {
    onCompleteRef.current = onComplete;
    setKillLines([]);
    setAnimationState({
      isAnimating: true,
      targetId: id,
      phase: 'warning',
    });

    const warningTimeout = setTimeout(() => {
      setAnimationState((prev) => ({ ...prev, phase: 'terminate' }));

      TERMINAL_LINES.forEach((line, index) => {
        const lineTimeout = setTimeout(() => {
          setKillLines((prev) => [...prev, line]);

          if (index === TERMINAL_LINES.length - 1) {
            const cleanupTimeout = setTimeout(() => {
              setAnimationState((prev) => ({ ...prev, phase: 'cleanup' }));

              const completeTimeout = setTimeout(() => {
                setAnimationState({
                  isAnimating: false,
                  targetId: null,
                  phase: 'complete',
                });
                setKillLines([]);
                if (onCompleteRef.current) {
                  onCompleteRef.current();
                }
              }, 500);
              timeoutRefs.current.push(completeTimeout);
            }, 300);
            timeoutRefs.current.push(cleanupTimeout);
          }
        }, (index + 1) * 200);
        timeoutRefs.current.push(lineTimeout);
      });
    }, 500);
    timeoutRefs.current.push(warningTimeout);
  }, []);

  return {
    animationState,
    startAnimation,
    killLines,
  };
};
