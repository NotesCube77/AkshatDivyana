'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'motion/react';
import { LiquidGlassInteractive } from 'simple-liquid-glass/interactive';
import { hero } from '../data/story';
import { glassSurfaceProps } from '../lib/glass';

function HeroLetter({
  char,
  index,
  progress,
  reduced,
}: {
  char: string;
  index: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  reduced: boolean | null;
}) {
  const drift = useTransform(
    progress,
    [0, 0.85],
    [0, reduced ? 0 : index % 2 === 0 ? 46 : -52],
  );
  const tilt = useTransform(
    progress,
    [0, 0.85],
    [0, reduced ? 0 : index % 3 === 0 ? 14 : -11],
  );

  const letter: Variants = {
    hidden: {
      opacity: 0,
      y: reduced ? 0 : 78,
      rotateX: reduced ? 0 : -72,
      filter: reduced ? 'blur(0px)' : 'blur(14px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: 'blur(0px)',
      transition: reduced
        ? { duration: 0 }
        : { type: 'spring', stiffness: 190, damping: 20, mass: 0.7 },
    },
  };

  return (
    <motion.span variants={letter} className="inline-block">
      <motion.span className="inline-block" style={{ y: drift, rotate: tilt }}>
        {char === ' ' ? (
          <span aria-hidden="true" className="inline-block w-[0.24em]" />
        ) : (
          char
        )}
      </motion.span>
    </motion.span>
  );
}

export default function Hero({ ready = true }: { ready?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const title = hero.title;

  const heroContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : 0.1,
        delayChildren: reduced ? 0 : 0.08,
      },
    },
  };

  const titleContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : 0.035,
        delayChildren: reduced ? 0 : 0.16,
      },
    },
  };

  const rise: Variants = {
    hidden: {
      opacity: 0,
      y: reduced ? 0 : 26,
      filter: reduced ? 'blur(0px)' : 'blur(6px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const fade: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.section
      ref={ref}
      variants={heroContainer}
      initial="hidden"
      animate={ready ? 'visible' : 'hidden'}
      className="relative flex min-h-[100svh] flex-col justify-between px-6 pb-8 pt-6 sm:px-12 lg:px-20"
    >
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <motion.p variants={rise} className="font-hand text-2xl text-accent-ink sm:text-[1.7rem]">
          for you, Divyana
        </motion.p>
      </header>

      <div className="relative z-10 mx-auto w-full max-w-6xl py-10 sm:py-12">
        <div className="min-w-0">
          <motion.p
            variants={rise}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-accent-ink"
          >
            {hero.date}
          </motion.p>

          <motion.h1
            variants={titleContainer}
            aria-label={title}
            className="font-display whitespace-nowrap text-[clamp(3.6rem,11vw,6.25rem)] leading-[0.94] tracking-[-0.045em] text-paper [perspective:800px]"
          >
            {title.split('').map((char, index) => (
              <HeroLetter
                key={`${char}-${index}`}
                char={char}
                index={index}
                progress={scrollYProgress}
                reduced={reduced}
              />
            ))}
          </motion.h1>

          <motion.p
            variants={rise}
            className="mt-6 max-w-[40ch] text-base leading-[1.75] text-ink/80 sm:text-lg"
          >
            {hero.line}
          </motion.p>

          <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-5">
            <LiquidGlassInteractive
              {...glassSurfaceProps}
              borderColor="rgba(125, 90, 120, 0.78)"
              glassColor="rgba(255, 255, 255, 0.38)"
              style={{ width: 272, height: 52 }}
            >
              <a
                href="#journey"
                className="flex h-full w-full items-center justify-center gap-2 rounded-full text-sm font-semibold text-ink transition-colors hover:text-accent-ink"
              >
                Begin the seven months <span aria-hidden="true">↓</span>
              </a>
            </LiquidGlassInteractive>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          variants={fade}
          aria-hidden="true"
          className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 border-y border-ink/12 py-3.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-ink/75"
        >
          {['seven months of us', 'every little moment', 'our story', 'still writing'].map(
            (item, idx, arr) => (
              <span key={item} className="flex items-center gap-7">
                {item}
                {idx < arr.length - 1 && <span className="text-accent-ink">✦</span>}
              </span>
            ),
          )}
        </motion.div>

        <motion.p
          variants={fade}
          className="mt-3 text-left text-[11px] font-medium uppercase tracking-[0.28em] text-ink/75 sm:text-right"
        >
          <span className="sm:hidden">scroll ↓</span>
          <span className="hidden sm:inline">scroll to walk the line ↓</span>
        </motion.p>
      </div>
    </motion.section>
  );
}
