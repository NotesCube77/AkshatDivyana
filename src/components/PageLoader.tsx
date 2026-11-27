'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type PageLoaderProps = {
  progress: number;
  isReady: boolean;
  onComplete: () => void;
};

/**
 * The entrance curtain tracks decoded page assets and web fonts before handing
 * the visitor to the already-mounted page.
 */
export default function PageLoader({ progress, isReady, onComplete }: PageLoaderProps) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (reduced) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [reduced]);

  useEffect(() => {
    const next = isReady ? 7 : Math.min(6, Math.max(1, Math.ceil(progress * 6)));
    setStep(next);
    if (!isReady) return;

    const exitTimer = window.setTimeout(onComplete, 250);
    return () => window.clearTimeout(exitTimer);
  }, [isReady, onComplete, progress]);

  if (reduced) return null;

  const formatted = String(step).padStart(2, '0');

  return (
    <motion.div
      key="page-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading seven months with Divyana"
      initial={{ y: 0 }}
      exit={{
        y: '-100%',
        pointerEvents: 'none',
        transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#faf7f5] px-6 text-ink"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 44%, rgba(125, 90, 120, 0.08), transparent 62%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full max-w-[260px] flex-col items-center text-center"
      >
        <p className="font-hand text-2xl text-accent-ink">for you, Divyana</p>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-display text-[clamp(4.25rem,12vw,5.75rem)] leading-[0.86] tracking-[-0.04em] text-ink tabular-nums">
            {formatted}
          </span>
          <span className="font-hand text-2xl text-accent-ink/70">/ 07</span>
        </div>

        <div
          aria-hidden="true"
          className="mt-7 h-px w-full overflow-hidden rounded-full bg-ink/12"
        >
          <motion.div
            className="h-full w-full origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isReady ? 1 : progress }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          />
        </div>

        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
          Seven months of us
        </p>
      </motion.div>
    </motion.div>
  );
}
