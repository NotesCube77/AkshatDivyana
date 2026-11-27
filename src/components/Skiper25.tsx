'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { LiquidGlassInteractive } from 'simple-liquid-glass/interactive';
import { glassSurfaceProps } from '../lib/glass';
import { song } from '../data/story';
import { MusicToggleButton } from './ui/skiper-ui/skiper25';

const PLAYER_ID = 'skiper25-youtube-player';
const VIDEO_ID = song.videoId;
const YOUTUBE_ORIGIN = 'https://www.youtube.com';

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  getPlayerState?: () => number;
  destroy?: () => void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement | string,
    options: {
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number }) => void;
      };
    },
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

type Skiper25Props = {
  footerRef?: RefObject<HTMLElement | null>;
};

/**
 * The skiper25 waveform button sits in a clear refractive droplet above the
 * footer. It drives the original opt-in YouTube source; no sound starts until
 * the visitor presses it. As the footer arrives, a scroll-linked spring tucks
 * the droplet into the glass edge so the two read as one surface.
 */
const Skiper25 = ({ footerRef }: Skiper25Props) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const pendingPlayRef = useRef(false);
  const wantPlayingRef = useRef(false);
  const reduced = useReducedMotion();

  const mergeX = useMotionValue(0);
  const mergeY = useMotionValue(0);
  const mergeScale = useMotionValue(1);
  const labelOpacity = useMotionValue(1);
  const mergeSpring = reduced
    ? { stiffness: 1000, damping: 100, mass: 0.01 }
    : { stiffness: 260, damping: 30, mass: 0.55 };
  const x = useSpring(mergeX, mergeSpring);
  const y = useSpring(mergeY, mergeSpring);
  const scale = useSpring(mergeScale, mergeSpring);
  const labelFade = useSpring(labelOpacity, mergeSpring);

  const postCommand = useCallback((func: 'playVideo' | 'pauseVideo') => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: [] }),
      YOUTUBE_ORIGIN,
    );
  }, []);

  useEffect(() => {
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || ytPlayerRef.current || !iframeRef.current || !window.YT?.Player) {
        return;
      }

      ytPlayerRef.current = new window.YT.Player(iframeRef.current, {
        events: {
          onReady: ({ target }) => {
            if (cancelled) return;
            ytPlayerRef.current = target;
            setPlayerReady(true);
            if (pendingPlayRef.current && wantPlayingRef.current) {
              pendingPlayRef.current = false;
              target.playVideo();
            } else if (!wantPlayingRef.current) {
              target.pauseVideo();
            }
          },
          onStateChange: ({ data }) => {
            if (cancelled) return;
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (data === 1) {
              if (!wantPlayingRef.current) {
                ytPlayerRef.current?.pauseVideo();
                setIsPlaying(false);
              } else {
                setIsPlaying(true);
              }
            } else if (data === 2 || data === 0) {
              setIsPlaying(false);
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      ytPlayerRef.current?.pauseVideo?.();
      postCommand('pauseVideo');
      ytPlayerRef.current?.destroy?.();
      ytPlayerRef.current = null;
    };
  }, [postCommand]);

  const togglePlay = () => {
    if (isPlaying || wantPlayingRef.current) {
      wantPlayingRef.current = false;
      pendingPlayRef.current = false;
      setIsPlaying(false);
      ytPlayerRef.current?.pauseVideo?.();
      postCommand('pauseVideo');
      return;
    }

    wantPlayingRef.current = true;
    setIsPlaying(true);

    if (playerReady && ytPlayerRef.current?.playVideo) {
      pendingPlayRef.current = false;
      ytPlayerRef.current.playVideo();
    } else {
      pendingPlayRef.current = true;
      postCommand('playVideo');
    }
  };

  useEffect(() => {
    if (!footerRef || reduced) return;

    let frame = 0;
    const update = () => {
      const footer = footerRef.current;
      if (!footer) return;

      const card = footer.querySelector('[data-liquid-glass]') as HTMLElement | null;
      const footerRect = footer.getBoundingClientRect();
      const cardRect = (card ?? footer).getBoundingClientRect();
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const start = vh * 0.88;
      const end = vh * 0.56;
      const progress = Math.min(
        1,
        Math.max(0, (start - footerRect.top) / Math.max(1, start - end)),
      );

      mergeX.set((cardRect.right - 18 - vw / 2) * progress);
      mergeY.set((cardRect.top + 28 - (vh - 52)) * progress);
      mergeScale.set(1 - 0.08 * progress);
      labelOpacity.set(Math.max(0, 1 - progress * 1.35));
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [footerRef, labelOpacity, mergeScale, mergeX, mergeY, reduced]);

  const entrance = reduced
    ? { duration: 0 }
    : ({ type: 'spring', stiffness: 260, damping: 26 } as const);
  const lineSpring = reduced
    ? { duration: 0 }
    : ({ type: 'spring', stiffness: 280, damping: 28 } as const);

  const originParam =
    typeof window !== 'undefined' ? `&origin=${encodeURIComponent(window.location.origin)}` : '';

  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center justify-center">
      <iframe
        id={PLAYER_ID}
        ref={iframeRef}
        title={song.title}
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute h-px w-px opacity-0"
        src={`${YOUTUBE_ORIGIN}/embed/${VIDEO_ID}?enablejsapi=1&playsinline=1&loop=1&playlist=${VIDEO_ID}&rel=0${originParam}`}
        allow="autoplay; encrypted-media"
      />

      <motion.div
        className="relative"
        initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 12, scale: reduced ? 1 : 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={entrance}
      >
        <motion.div layout={reduced ? false : 'position'} className="relative">
          <motion.div className="relative" style={{ x, y, scale }}>
            <motion.div
              aria-hidden="true"
              style={{ opacity: labelFade }}
              className="pointer-events-none absolute -top-9 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/70 bg-white/55 px-2.5 py-0.5 text-[11px] font-medium tracking-[0.08em] text-ink"
            >
              <motion.span
                className="block h-px origin-left bg-ink/70"
                animate={{ width: isPlaying ? 18 : 8 }}
                transition={lineSpring}
              />
              <span>{isPlaying ? song.shortTitle : 'music'}</span>
            </motion.div>

            <LiquidGlassInteractive
              {...glassSurfaceProps}
              className="floating-glass"
              onClick={togglePlay}
              glassColor="rgba(255, 255, 255, 0.34)"
              clickRipple="drop"
              rippleIntensity={0.45}
              style={{ width: 56, height: 56 }}
            >
              <MusicToggleButton
                isPlaying={isPlaying}
                onToggle={togglePlay}
                title={song.shortTitle}
                reduced={Boolean(reduced)}
              />
            </LiquidGlassInteractive>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export { Skiper25 };
