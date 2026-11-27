'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { letter } from '../data/story';
import { StackedCallout } from './ui/stacked-callout';

/** The letter starts in muted slate-plum and resolves into ink or dusty plum. */
const MUTED = '#524652';
const PAPER = '#1c191d';
const ACCENT = '#573c55';

/** Deliberate emphasis, never a random cycle: only these words carry the plum accent. */
const ACCENTS: Record<string, string> = {
  divyana: ACCENT,
  seven: ACCENT,
  months: ACCENT,
  memories: ACCENT,
  story: ACCENT,
};

function wordColour(word: string) {
  return ACCENTS[word.toLowerCase().replace(/[^a-z]/g, '')] ?? PAPER;
}

function LetterWord({
  word,
  index,
  total,
  progress,
  reduced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduced: boolean | null;
}) {
  // Words resolve in reading order and finish before the pin releases.
  const start = 0.02 + (index / total) * 0.78;
  const end = start + 0.05;
  const target = wordColour(word);

  const colour = useTransform(
    progress,
    [start, end],
    [reduced ? target : MUTED, target],
  );
  const y = useTransform(progress, [start, end], [reduced ? 0 : 7, 0]);

  return (
    <motion.span className="inline-block" style={{ color: colour, y }}>
      {word}
    </motion.span>
  );
}

export default function Letter() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const words = letter.paragraphs.flatMap((paragraph) => paragraph.split(/\s+/));
  let wordIndex = 0;

  return (
    <section
      ref={sectionRef}
      aria-label={letter.heading}
      className={reduced ? 'relative' : 'relative h-[300vh]'}
    >
      {!reduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {[
            'Seven months already',
            'little moments',
            'really good days',
            'figured things out',
            'part of our story',
            'look back',
            'so much ahead',
            'what comes next',
          ].map((phrase, index) => (
            <span
              key={phrase}
              className="absolute right-4 hidden items-center gap-3 font-hand text-xl text-paper/45 sm:right-20 sm:flex sm:text-2xl"
              style={{ top: `${6 + index * 11}%` }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: [PAPER, ACCENT][index % 2] }}
              />
              {phrase}
            </span>
          ))}
        </div>
      )}

      <div
        className={
          reduced
            ? 'mx-auto max-w-6xl px-6 py-28 sm:px-12 sm:py-40 lg:px-20'
            : 'sticky top-0 mx-auto flex h-[100svh] max-w-6xl items-center px-6 py-10 sm:px-12 sm:py-12 lg:px-20'
        }
      >
        <div className="grid w-full gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="font-display max-w-[11ch] text-3xl leading-[1.05] tracking-[-0.03em] text-paper sm:text-5xl">
              {letter.heading}
            </h2>
            <p className="mt-6 font-hand text-2xl text-accent-ink sm:mt-8 sm:text-3xl">
              read slowly ·
            </p>
            <motion.div
              initial={{ opacity: 0.9, y: reduced ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ delay: 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 hidden lg:block"
            >
              <StackedCallout value="07" label="months" note="still writing" />
            </motion.div>
          </div>

          <div className="max-w-[68ch] space-y-5 sm:space-y-7">
            {letter.paragraphs.map((paragraph, paragraphIndex) => (
              <motion.p
                key={paragraph}
                initial={{ y: reduced ? 0 : 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: paragraphIndex * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="text-[15px] leading-[1.8] text-paper/85 sm:text-[17px] sm:leading-[1.9]"
              >
                {paragraph.split(/\s+/).map((word) => {
                  const index = wordIndex++;
                  return (
                    <span key={`${word}-${index}`}>
                      <LetterWord
                        word={word}
                        index={index}
                        total={words.length}
                        progress={progress}
                        reduced={reduced}
                      />
                      {' '}
                    </span>
                  );
                })}
              </motion.p>
            ))}
            <motion.p
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="pt-2 text-right font-hand text-3xl text-accent-ink sm:pt-4 sm:text-4xl"
            >
              {letter.signature}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
