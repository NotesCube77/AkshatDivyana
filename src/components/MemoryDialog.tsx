'use client';

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { LiquidGlassInteractive } from 'simple-liquid-glass/interactive';
import { glassPanelProps } from '../lib/glass';
import type { Month } from '../data/story';

export default function MemoryDialog({
  month,
  onClose,
}: {
  month: Month;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const duration = reduced ? 0.01 : 0.42;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 sm:p-8">
      <motion.div
        className="absolute inset-0 bg-[#faf6f3]/85 backdrop-blur-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0.01 : 0.25 }}
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="memory-title"
        className="soft-shadow relative z-10 w-full max-w-4xl"
        initial={{ opacity: 0, y: reduced ? 0 : 34, scale: reduced ? 1 : 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: reduced ? 0 : 20, scale: reduced ? 1 : 0.98 }}
        transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
      >
        <LiquidGlassInteractive
          {...glassPanelProps}
          radius={16}
          glassColor="rgba(255, 255, 255, 0.34)"
          borderColor="rgba(255, 255, 255, 0.7)"
          className="max-h-[92svh] overflow-hidden"
          style={{ width: '100%' }}
        >
          <div className="flex max-h-[92svh] flex-col overflow-hidden sm:flex-row">
            <div className="relative flex min-h-[230px] flex-1 items-center justify-center overflow-hidden bg-white/20 p-6 sm:min-h-[460px] sm:p-8">
              {month.images.length > 0 ? (
                <div className={`grid h-full w-full gap-4 ${month.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {month.images.map((src, index) => (
                    <motion.div
                      key={src}
                      className="photo-frame aspect-[4/3] w-full"
                      initial={{ opacity: 0, rotate: reduced ? 0 : index % 2 ? 3 : -3 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      transition={{ delay: reduced ? 0 : 0.12 + index * 0.08, duration }}
                    >
                      <img src={src} alt={month.imageAlt} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="empty-memory h-full w-full p-6">
                  <div className="relative z-10">
                    <span className="font-display block text-5xl tracking-[-0.05em] text-paper/55">
                      {month.number}
                    </span>
                    <p className="mt-3 font-hand text-3xl leading-tight text-paper/75">
                      a little space for this memory
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.24em] text-muted">
                      photo to be added ·
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto p-7 sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <span className="font-hand text-3xl text-accent-ink">chapter {month.number}</span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close memory"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/70 bg-white/45 text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <X size={18} strokeWidth={1.6} />
                </button>
              </div>

              <h2 id="memory-title" className="font-display mt-8 text-3xl leading-[1.15] tracking-[-0.03em] text-paper sm:text-4xl">
                {month.title}
              </h2>
              <p className="mt-6 text-[15px] leading-[1.85] text-paper/80 sm:text-base">
                {month.body}
              </p>

              {month.photoNote && (
                <p className="mt-8 border-t border-paper/15 pt-5 font-hand text-2xl text-accent-ink">
                  {month.photoNote}
                  <ArrowUpRight className="ml-2 inline-block text-accent-ink" size={18} strokeWidth={1.4} />
                </p>
              )}

              <p className="mt-auto pt-8 text-[11px] uppercase tracking-[0.26em] text-muted">
                esc to close · keepsake no. {month.number}
              </p>
            </div>
          </div>
        </LiquidGlassInteractive>
      </motion.div>
    </div>
  );
}
