'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { LiquidGlassInteractive } from 'simple-liquid-glass/interactive';
import { months, type Month } from '../data/story';
import { glassSurfaceProps } from '../lib/glass';
import MemoryDialog from './MemoryDialog';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

/** The route is authored in a 2400-unit field, then scaled to the live track width. */
const PATH_WIDTH = 2400;
const TRACK_HEIGHT = 560;

const STOPS = [
  { x: 160, y: 280 },
  { x: 500, y: 150 },
  { x: 840, y: 420 },
  { x: 1180, y: 160 },
  { x: 1520, y: 400 },
  { x: 1860, y: 170 },
  { x: 2200, y: 350 },
] as const;

const SEGMENTS = [
  { c1: [280, 280], c2: [360, 150], end: [500, 150] },
  { c1: [640, 150], c2: [720, 420], end: [840, 420] },
  { c1: [960, 420], c2: [1040, 160], end: [1180, 160] },
  { c1: [1320, 160], c2: [1400, 400], end: [1520, 400] },
  { c1: [1640, 400], c2: [1720, 170], end: [1860, 170] },
  { c1: [2000, 170], c2: [2080, 350], end: [2200, 350] },
] as const;

const trackWidthFor = () => (window.innerWidth < 640 ? 1800 : PATH_WIDTH);

const buildPath = (width: number) => {
  const scale = width / PATH_WIDTH;
  const sx = (x: number) => Number((x * scale).toFixed(2));

  return SEGMENTS.reduce(
    (d, segment) =>
      `${d} C ${sx(segment.c1[0])} ${segment.c1[1]}, ${sx(segment.c2[0])} ${segment.c2[1]}, ${sx(segment.end[0])} ${segment.end[1]}`,
    `M ${sx(STOPS[0].x)} ${STOPS[0].y}`,
  );
};

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const livePathRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();
  const [trackWidth, setTrackWidth] = useState(() =>
    typeof window === 'undefined' ? PATH_WIDTH : trackWidthFor(),
  );
  const [focusIndex, setFocusIndex] = useState(0);
  const [openMonth, setOpenMonth] = useState<Month | null>(null);

  useEffect(() => {
    const measure = () => setTrackWidth(trackWidthFor());
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useGSAP(
    () => {
      if (
        reduced ||
        !sectionRef.current ||
        !stageRef.current ||
        !trackRef.current ||
        !livePathRef.current
      ) {
        return;
      }

      const track = trackRef.current;
      const stage = stageRef.current;
      const livePath = livePathRef.current;

      /** The horizontal travel is exactly the overflow between the route and the viewport. */
      const travel = () =>
        Math.max(0, track.scrollWidth - stage.clientWidth);

      // Use real user units; a normalized pathLength of 1 is rounded to whole
      // CSS pixels by the browser and makes the reveal snap.
      const routeLength = livePath.getTotalLength();

      const render = (progress: number) => {
        gsap.set(track, { x: -travel() * progress });
        gsap.set(livePath, { strokeDashoffset: routeLength * (1 - progress) });

        const next = Math.min(
          months.length - 1,
          Math.round(progress * (months.length - 1)),
        );
        setFocusIndex((current) => (current === next ? current : next));
      };

      gsap.set(track, { x: 0 });
      gsap.set(livePath, {
        strokeDasharray: routeLength,
        strokeDashoffset: routeLength,
      });
      render(0);

      const driver = { progress: 0 };
      const timeline = gsap.timeline({
        paused: true,
        onUpdate: () => render(driver.progress),
      });
      timeline.to(driver, { progress: 1, duration: 1, ease: 'none' });

      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${Math.max(travel(), stage.clientHeight * 0.75)}`,
        pin: stage,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: true,
        animation: timeline,
        invalidateOnRefresh: true,
        onRefresh: (self) => render(self.progress),
      });

      return () => {
        trigger.kill();
        timeline.kill();
        gsap.set(track, { clearProps: 'x' });
        gsap.set(livePath, { clearProps: 'strokeDasharray,strokeDashoffset' });
      };
    },
    { scope: sectionRef, dependencies: [reduced, trackWidth] },
  );

  const closeMemory = useCallback(() => setOpenMonth(null), []);

  const path = useMemo(() => buildPath(trackWidth), [trackWidth]);
  const stopPositions = useMemo(() => {
    const scale = trackWidth / PATH_WIDTH;
    return STOPS.map((stop) => ({ x: stop.x * scale, y: stop.y }));
  }, [trackWidth]);

  return (
    <>
      <section
        id="journey"
        ref={sectionRef}
        className="relative"
        aria-label="Seven months of us"
      >
        {!reduced && months.map((month, index) => (
          <span
            key={month.number}
            aria-hidden="true"
            className={`pointer-events-none absolute right-6 font-hand text-2xl transition-colors duration-300 sm:right-20 ${
              focusIndex === index ? 'text-accent-ink' : 'text-paper/55'
            }`}
            style={{ top: `${8 + index * 15}%` }}
          >
            {month.number} — {month.short}
          </span>
        ))}

        <div
          ref={stageRef}
          className={
            reduced
              ? 'flex min-h-[80svh] flex-col'
              : 'relative flex h-[100svh] w-full flex-col overflow-hidden'
          }
        >
          <div className="relative z-20 flex items-start justify-between gap-4 px-6 pt-8 sm:px-12 lg:px-20">
            <div>
              <h2 className="font-display text-3xl leading-tight tracking-[-0.03em] text-paper sm:text-5xl">
                {'A few chapters '}
                <br />
                <span className="text-accent-ink">of us</span>
              </h2>
              <p className="mt-3 max-w-[36ch] text-sm text-muted">
                Seven little chapters, one long line. Keep scrolling — the months move sideways. Tap a pill to open that memory.
              </p>
            </div>
            <p className="font-hand shrink-0 text-3xl text-accent-ink sm:text-4xl">
              {String(focusIndex + 1).padStart(2, '0')} <span className="text-paper/50">/ 07</span>
            </p>
          </div>

          <div className={reduced ? 'relative flex-1 overflow-x-auto py-10' : 'relative flex flex-1 items-center'}>
            <div
              ref={trackRef}
              className="relative h-[560px] w-full shrink-0"
              style={{ width: trackWidth }}
            >
              <svg
                className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2"
                width={trackWidth}
                height={TRACK_HEIGHT}
                viewBox={`0 0 ${trackWidth} ${TRACK_HEIGHT}`}
                fill="none"
                aria-hidden="true"
              >
                {/* Always-visible route so the chapter nodes stay connected. */}
                <path
                  d={path}
                  stroke="rgba(125, 90, 120, 0.38)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  ref={livePathRef}
                  d={path}
                  stroke="#7d5a78"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={reduced ? undefined : 1}
                  strokeDashoffset={reduced ? 0 : 1}
                  style={{
                    opacity: 0.95,
                    filter: 'drop-shadow(0 0 10px rgba(125, 90, 120, 0.28))',
                  }}
                />
                {stopPositions.map((stop, index) => (
                  <circle
                    key={index}
                    cx={stop.x}
                    cy={stop.y}
                    r="5"
                    fill="#7d5a78"
                    opacity="0.85"
                  />
                ))}
              </svg>

              {months.map((month, index) => (
                <LiquidGlassInteractive
                  key={month.number}
                  {...glassSurfaceProps}
                  borderColor={
                    focusIndex === index
                      ? 'rgba(125, 90, 120, 0.88)'
                      : 'rgba(255, 255, 255, 0.78)'
                  }
                  className={`memory-pill ${focusIndex === index ? 'is-open' : ''}`}
                  style={{
                    position: 'absolute',
                    left: `${(stopPositions[index].x / trackWidth) * 100}%`,
                    top: `calc(50% + ${stopPositions[index].y - TRACK_HEIGHT / 2}px)`,
                    width: 'var(--pill-w)',
                    height: 'var(--pill-h)',
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenMonth(month)}
                    aria-label={`Open memory for ${month.title}`}
                    className="memory-pill-button"
                  >
                    <span className="pill-number">{month.number}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-tight text-ink">{month.short}</span>
                      <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-muted">
                        open memory
                      </span>
                    </span>
                    <ArrowUpRight className="pill-arrow shrink-0 text-muted" size={17} strokeWidth={1.5} />
                  </button>
                </LiquidGlassInteractive>
              ))}
            </div>
          </div>

          <div className="relative z-20 flex items-center justify-between gap-4 px-6 pb-8 sm:px-12 lg:px-20">
            <p className="font-hand text-2xl text-paper/70">we keep finding our way back ·</p>
            <p className="hidden text-[11px] uppercase tracking-[0.26em] text-muted sm:block">
              {reduced ? 'static path · reduced motion' : 'vertical scroll → horizontal journey'}
            </p>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {openMonth && <MemoryDialog month={openMonth} onClose={closeMemory} />}
      </AnimatePresence>
    </>
  );
}
