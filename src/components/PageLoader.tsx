'use client';

import { useEffect, useState } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';

type PageLoaderProps = {
  onComplete: () => void;
};

/**
 * Luminous editorial entrance curtain: counts briskly from 01 to 07 over a
 * hairline plum progress rule, then sweeps upward to hand off to the hero.
 */
export default function PageLoader({ onComplete }: PageLoaderProps) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (reduced) {
      onComplete();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let exitTimer: number | undefined;
    const controls = animate(1, 7, {
      duration: 2.45,
      ease: [0.25, 0.9, 0.35, 1],
      onUpdate: (latest) => {
        const next = Math.min(7, Math.max(1, Math.round(latest)));
        setStep((prev) => (prev === next ? prev : next));
      },
      onComplete: () => {
        setStep(7);
        exitTimer = window.setTimeout(() => {
          document.body.style.overflow = previousOverflow;
          onComplete();
        }, 450);
      },
    });

    return () => {
      controls.stop();
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [reduced, onComplete]);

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
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.45, ease: [0.25, 0.9, 0.35, 1] }}
          />
        </div>

        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
          Seven months of us
        </p>
      </motion.div>
    </motion.div>
  );
}
