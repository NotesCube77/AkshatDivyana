'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LiquidGlassInteractive } from 'simple-liquid-glass/interactive';
import type { Swiper as SwiperInstance } from 'swiper/types';
import { Skiper48 } from './ui/skiper-ui/skiper48';
import { glassPanelProps } from '../lib/glass';
import { archiveCaption } from '../data/story';

const images = [
  {
    src: '/memories/memory-1.jpeg',
    alt: 'One of our little memories from month 2',
    title: 'month two — one little memory',
  },
  {
    src: '/memories/memory-2.jpeg',
    alt: 'The three photos we saved from month 6 — first',
    title: 'month six — the first',
  },
  {
    src: '/memories/memory-3.jpeg',
    alt: 'The three photos we saved from month 6 — second',
    title: 'month six — the second',
  },
  {
    src: '/memories/memory-4.jpeg',
    alt: 'The three photos we saved from month 6 — third',
    title: 'month six — the third',
  },
];

export default function MemoryCarousel() {
  const reduced = useReducedMotion();
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative overflow-hidden px-6 py-24 sm:px-12 sm:py-32 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0.9, y: reduced ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <h2 className="font-display text-4xl tracking-[-0.03em] text-paper sm:text-5xl">
              The little archive
            </h2>
            <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.8] text-muted">
              Every photo we saved from these seven months, kept together.
            </p>
            <p className="mt-4 font-hand text-2xl leading-tight text-accent-ink sm:text-3xl">
              {archiveCaption}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              onClick={() => swiper?.slidePrev()}
              aria-label="Previous photo"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/45 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronLeft size={19} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => swiper?.slideNext()}
              aria-label="Next photo"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/45 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronRight size={19} strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.9, y: reduced ? 0 : 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <LiquidGlassInteractive
            {...glassPanelProps}
            radius={28}
            className="soft-shadow"
            style={{ width: '100%' }}
          >
            <div className="px-4 pb-8 pt-9 sm:px-8 sm:pb-10 sm:pt-11">
              <Skiper48
                images={images}
                autoplay={false}
                loop={true}
                showPagination={true}
                reduced={Boolean(reduced)}
                onSwiper={setSwiper}
                onSlideChange={setActiveIndex}
              />
              <p className="mt-1 text-center font-hand text-xl text-accent-ink sm:text-2xl">
                {images[activeIndex]?.title}
              </p>
            </div>
          </LiquidGlassInteractive>
        </motion.div>
      </div>
    </section>
  );
}
