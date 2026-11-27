'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import { LiquidGlassInteractive } from 'simple-liquid-glass/interactive';
import { glassCardProps } from '../lib/glass';
import { months } from '../data/story';

const featured = [months[0], months[1], months[6]];

export default function Highlights() {
  const reduced = useReducedMotion();

  // Reveals stay legible if IntersectionObserver never fires (static capture, print).
  const reveal: Variants = {
    hidden: {
      opacity: 0.9,
      y: reduced ? 0 : 26,
      filter: reduced ? 'blur(0px)' : 'blur(5px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const grid: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduced ? 0 : 0.11, delayChildren: 0.08 },
    },
  };

  const card: Variants = {
    hidden: {
      opacity: 0.9,
      y: reduced ? 0 : 36,
      filter: reduced ? 'blur(0px)' : 'blur(8px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: reduced
        ? { duration: 0 }
        : { type: 'spring', stiffness: 92, damping: 21, mass: 0.9 },
    },
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-12 sm:py-36 lg:px-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-70px' }}
        variants={reveal}
        className="mb-12 flex flex-wrap items-end justify-between gap-6"
      >
        <h2 className="font-display max-w-[16ch] text-4xl leading-[1.05] tracking-[-0.03em] text-paper sm:text-5xl">
          The parts we keep coming back to
        </h2>
        <p className="font-hand text-3xl text-accent-ink">little things, big feelings</p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={grid}
        className="grid gap-5 lg:grid-cols-[1.35fr_1fr]"
      >
        <motion.article variants={card} className="group relative">
          <LiquidGlassInteractive
            {...glassCardProps}
            radius={16}
            className="soft-shadow h-full"
            style={{ width: '100%' }}
          >
            <div className="overflow-hidden rounded-2xl">
              <div className="photo-frame m-5 aspect-[16/10] rotate-[-1deg]">
                <img src="/memories/memory-1.jpeg" alt="One of our little memories from month 2" />
              </div>
              <div className="px-7 pb-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-ink">chapter 02</p>
                <h3 className="font-display mt-4 text-3xl tracking-[-0.03em] text-paper sm:text-4xl">
                  {featured[1].short}
                </h3>
                <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.8] text-paper/75">
                  {featured[1].body}
                </p>
                <p className="mt-6 font-hand text-2xl text-accent-ink transition-transform duration-300 group-hover:translate-x-1">
                  Month 2 — one of our little memories
                </p>
              </div>
            </div>
          </LiquidGlassInteractive>
        </motion.article>

        <div className="grid gap-5">
          {[featured[0], featured[2]].map((month) => (
            <motion.article key={month.number} variants={card} className="relative">
              <LiquidGlassInteractive
                {...glassCardProps}
                radius={16}
                className="h-full"
                style={{ width: '100%' }}
              >
                <div className="overflow-hidden rounded-2xl p-7 sm:p-9">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-5xl tracking-[-0.05em] text-paper/55">
                      {month.number}
                    </span>
                    <span className="font-hand text-2xl text-accent-ink">✦</span>
                  </div>
                  <h3 className="font-display mt-5 text-2xl tracking-[-0.03em] text-paper sm:text-3xl">
                    {month.short}
                  </h3>
                  <p className="mt-4 max-w-[46ch] text-sm leading-[1.8] text-paper/75 sm:text-[15px]">
                    {month.body}
                  </p>
                </div>
              </LiquidGlassInteractive>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
