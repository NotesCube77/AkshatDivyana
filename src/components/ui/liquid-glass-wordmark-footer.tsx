'use client';

import {
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { LiquidGlassInteractive } from 'simple-liquid-glass/interactive';
import { glassSurfaceProps } from '../../lib/glass';

type FooterGlass = {
  blur?: number;
  opacity?: number;
  saturation?: number;
  edge?: number;
  distortion?: number;
  tint?: string;
};

type LiquidGlassWordmarkFooterProps = {
  wordmark?: ReactNode;
  title?: string;
  description?: ReactNode;
  note?: string;
  copyright?: string;
  brand?: string;
  brandHref?: string;
  brandIcon?: ReactNode;
  glass?: FooterGlass;
  theme?: 'light' | 'dark';
  accent?: string;
  depth?: number;
  motionIntensity?: number;
  rippleStrength?: number;
  cursorSize?: number;
  showCursor?: boolean;
  motion?: boolean;
  /* Accepted to stay compatible with the 21st component's public props. The
     page supplies its own fixed floral backdrop, so these stay unused here. */
  refractionImage?: string;
  refractionTargetRef?: RefObject<HTMLElement | null>;
  refractionOverlay?: string;
};

/**
 * Liquid Glass Wordmark Footer, adapted from the 21st.dev community component
 * by Automate Flows w/ Troy (MIT). The refraction source is the page's fixed
 * floral layer, and every text node is deep charcoal ink for this keepsake.
 */
export function LiquidGlassWordmarkFooter({
  wordmark,
  title,
  description,
  note,
  copyright,
  brand,
  brandHref = '/',
  brandIcon,
  glass,
  motionIntensity = 1,
  rippleStrength = 0.35,
  cursorSize = 30,
  showCursor = true,
  motion: animate = true,
}: LiquidGlassWordmarkFooterProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 360, damping: 30, mass: 0.4 });
  const springY = useSpring(pointerY, { stiffness: 360, damping: 30, mass: 0.4 });
  const [pointerVisible, setPointerVisible] = useState(false);
  const reduced = useReducedMotion();

  const glassAlpha = Math.min(0.5, Math.max(0.18, glass?.opacity ?? 0.26));
  const entranceY = reduced || !animate ? 0 : 18 * motionIntensity;
  const ripple = reduced || !animate ? false : 'ripple';

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || !showCursor || event.pointerType !== 'mouse') return;
    const bounds = rootRef.current?.getBoundingClientRect();
    if (!bounds) return;
    pointerX.set(event.clientX - bounds.left);
    pointerY.set(event.clientY - bounds.top);
    setPointerVisible(true);
  };

  return (
    <div
      ref={rootRef}
      className="relative mx-auto mb-6 w-[calc(100%_-_4rem)] max-w-[1120px]"
      onPointerMove={onPointerMove}
      onPointerLeave={() => setPointerVisible(false)}
    >
      <motion.div
        initial={{ opacity: reduced || !animate ? 1 : 0, y: entranceY }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={
          reduced || !animate
            ? { duration: 0 }
            : { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
        }
      >
        <LiquidGlassInteractive
          {...glassSurfaceProps}
          radius={28}
          glassColor={`rgba(255, 255, 255, ${glassAlpha})`}
          borderColor="rgba(255, 255, 255, 0.56)"
          border={0.05}
          effectMode="svg"
          mobileFallback="svg"
          refraction="lens"
          lensProfile="material"
          optics="liquidgl"
          scale={170}
          displace={6}
          frost={0}
          blur={0}
          saturation={150}
          clickRipple={ripple}
          rippleIntensity={rippleStrength}
          className="relative overflow-hidden"
          style={{ width: '100%' }}
        >
          <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-14">
              <div className="min-w-0">
                {title && (
                  <p className="font-hand text-2xl leading-[1.1] text-ink sm:text-[1.75rem]">
                    {title}
                  </p>
                )}

                {description && (
                  <div className="mt-5 font-sans [font-optical-sizing:auto]">
                    {description}
                  </div>
                )}

                {note && <p className="mt-4 max-w-xl text-sm leading-6 text-ink">{note}</p>}
              </div>

              {wordmark && (
                <div className="justify-self-start [font-optical-sizing:auto] md:justify-self-end md:text-right">
                  {wordmark}
                </div>
              )}
            </div>

            <div className="mt-10 flex flex-col gap-2 border-t border-ink/15 pt-5 text-ink sm:flex-row sm:items-center sm:justify-between">
              {copyright && (
                <span className="text-[10px] uppercase tracking-[0.24em] text-ink sm:text-[11px] sm:tracking-[0.26em]">
                  {copyright}
                </span>
              )}

              {brand && (
                <a
                  href={brandHref}
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-ink sm:text-[11px]"
                >
                  {brandIcon && <span aria-hidden="true">{brandIcon}</span>}
                  {brand}
                </a>
              )}
            </div>
          </div>
        </LiquidGlassInteractive>
      </motion.div>

      {showCursor && !reduced && animate && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
          style={{ x: springX, y: springY }}
          animate={{ opacity: pointerVisible ? 1 : 0 }}
          transition={{ duration: 0.18 }}
        >
          <span
            className="block -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-white/35"
            style={{ width: cursorSize, height: cursorSize }}
          />
        </motion.div>
      )}
    </div>
  );
}

export default LiquidGlassWordmarkFooter;
