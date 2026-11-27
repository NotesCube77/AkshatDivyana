'use client';

import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from 'motion/react';
import { LiquidGlassInteractive } from 'simple-liquid-glass/interactive';
import { finale } from '../data/story';
import { glassSurfaceProps } from '../lib/glass';

/**
 * The finale is a fixed-height stage so mounting or unmounting the letter can
 * never change the envelope's document position. The choreography is a phase
 * machine rather than a single boolean: the sheet tucks away completely before
 * the flap folds and the seal returns, and a quick second tap reverses from
 * wherever the sequence currently is.
 */
type Phase =
  | 'sealed'
  | 'seal-breaking'
  | 'flap-opening'
  | 'open'
  | 'letter-tucking'
  | 'flap-closing'
  | 'seal-restoring';

const isOpening = (phase: Phase) =>
  phase === 'seal-breaking' || phase === 'flap-opening' || phase === 'open';

export default function Finale() {
  const [phase, setPhase] = useState<Phase>('sealed');
  const [letterVisible, setLetterVisible] = useState(false);
  const phaseRef = useRef<Phase>('sealed');
  const reduced = useReducedMotion();
  const still = Boolean(reduced);

  const goToPhase = (next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const paperSpring = still
    ? { duration: 0 }
    : ({ type: 'spring', stiffness: 210, damping: 26, mass: 0.9 } as const);
  const letterSpring = still
    ? { duration: 0 }
    : ({ type: 'spring', stiffness: 185, damping: 24, mass: 0.95 } as const);

  // The wax gives way first on the way out and is the last thing to return.
  const sealVariants: Variants = {
    sealed: { opacity: 1, scale: 1, y: 0, rotate: 0 },
    'seal-breaking': {
      opacity: 0,
      scale: 0.76,
      y: -10,
      rotate: -10,
      transition: still
        ? { duration: 0 }
        : { duration: 0.26, ease: [0.2, 0.8, 0.2, 1] },
    },
    'flap-opening': { opacity: 0, scale: 0.76, y: -10, rotate: -10 },
    open: { opacity: 0, scale: 0.76, y: -10, rotate: -10 },
    'letter-tucking': { opacity: 0, scale: 0.76, y: -10, rotate: -10 },
    'flap-closing': { opacity: 0, scale: 0.76, y: -10, rotate: -10 },
    'seal-restoring': {
      opacity: 1,
      scale: 1,
      y: 0,
      rotate: 0,
      transition: still
        ? { duration: 0 }
        : { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
    },
  };

  /**
   * The stage never changes height. The carrier glides down to make room as the
   * flap opens, holds still through the whole close sequence, and only settles
   * back up once the seal is whole again — so the envelope cannot snap.
   */
  const carrierVariants: Variants = {
    sealed: { y: -300, transition: paperSpring },
    'seal-breaking': { y: -300 },
    'flap-opening': { y: 0, transition: paperSpring },
    open: { y: 0 },
    'letter-tucking': { y: 0 },
    'flap-closing': { y: 0 },
    'seal-restoring': { y: 0 },
  };

  const flapVariants: Variants = {
    sealed: { rotateX: 0 },
    'seal-breaking': { rotateX: 0 },
    'flap-opening': { rotateX: -176, transition: paperSpring },
    open: { rotateX: -176 },
    'letter-tucking': { rotateX: -176 },
    'flap-closing': { rotateX: 0, transition: paperSpring },
    'seal-restoring': { rotateX: 0 },
  };

  const pocketVariants: Variants = {
    sealed: { y: 0 },
    'seal-breaking': { y: 0 },
    'flap-opening': { y: 7, transition: paperSpring },
    open: { y: 7 },
    'letter-tucking': { y: 7 },
    'flap-closing': { y: 0, transition: paperSpring },
    'seal-restoring': { y: 0 },
  };

  /**
   * Entering rises and unfolds; leaving is a mostly straight downward glide so
   * the sheet reads as sliding back between the burgundy pocket and back panel.
   */
  const letterVariants: Variants = {
    hidden: {
      opacity: 0,
      y: still ? 0 : 180,
      scaleY: still ? 1 : 0.34,
      rotateX: still ? 0 : -12,
    },
    visible: {
      opacity: 1,
      y: 0,
      scaleY: 1,
      rotateX: 0,
      transition: letterSpring,
    },
    exit: {
      opacity: 0,
      y: still ? 0 : 180,
      scaleY: still ? 1 : 0.82,
      rotateX: still ? 0 : 3,
      transition: still
        ? { duration: 0 }
        : { duration: 0.42, ease: [0.4, 0, 0.7, 0.3] },
    },
  };

  const handleSealComplete = () => {
    if (phaseRef.current === 'seal-breaking') goToPhase('flap-opening');
    else if (phaseRef.current === 'seal-restoring') goToPhase('sealed');
  };

  const handleFlapComplete = () => {
    if (phaseRef.current === 'flap-opening') {
      setLetterVisible(true);
      goToPhase('open');
    } else if (phaseRef.current === 'flap-closing') {
      goToPhase('seal-restoring');
    }
  };

  const handleLetterTucked = () => {
    if (phaseRef.current === 'letter-tucking') goToPhase('flap-closing');
  };

  const toggleEnvelope = () => {
    const current = phaseRef.current;

    if (still) {
      const nextOpen = !isOpening(current);
      setLetterVisible(nextOpen);
      goToPhase(nextOpen ? 'open' : 'sealed');
      return;
    }

    if (current === 'sealed' || current === 'seal-restoring' || current === 'flap-closing') {
      setLetterVisible(false);
      goToPhase('seal-breaking');
      return;
    }

    if (current === 'open') {
      setLetterVisible(false);
      goToPhase('letter-tucking');
      return;
    }

    if (current === 'seal-breaking' || current === 'flap-opening') {
      setLetterVisible(false);
      goToPhase('flap-closing');
      return;
    }

    // A tap during the tuck reverses the sheet before the flap ever moves.
    setLetterVisible(true);
    goToPhase('open');
  };

  const expanded = isOpening(phase);

  return (
    <section className="relative">
      <div className="mx-auto max-w-5xl px-6 pb-40 pt-24 text-center sm:px-12 sm:pt-32 lg:px-20">
        <motion.div
          initial={{ opacity: 0.9, y: reduced ? 0 : 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-hand text-3xl text-accent-ink">{finale.kicker}</p>
          <p className="mt-4 text-base text-ink">{finale.prompt}</p>
        </motion.div>

        <div className="letter-stage relative mx-auto mt-20 w-full max-w-xl">
          <motion.div
            className="letter-carrier"
            variants={carrierVariants}
            initial="sealed"
            animate={phase}
            transition={still ? { duration: 0 } : undefined}
          >
            <div id="final-letter" aria-live="polite" className="letter-anchor">
              <AnimatePresence initial={false} onExitComplete={handleLetterTucked}>
                {letterVisible && (
                  <motion.article
                    key="letter"
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="letter-glass relative z-10 origin-bottom text-left"
                  >
                    <LiquidGlassInteractive
                      {...glassSurfaceProps}
                      radius={22}
                      glassColor="rgba(255, 255, 255, 0.45)"
                      borderColor="rgba(255, 255, 255, 0.7)"
                      clickRipple={false}
                      style={{ width: '100%' }}
                    >
                      <div className="letter-copy text-ink">
                        <p className="font-hand text-2xl leading-none text-ink">
                          dear Divyana,
                        </p>
                        <h2 className="font-display mt-4 text-3xl leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
                          {finale.heading}
                        </h2>
                        <p className="mt-5 text-[15px] leading-[1.85] text-ink sm:text-base">
                          {finale.body}
                        </p>
                        <p className="mt-7 font-hand text-2xl leading-tight text-ink sm:text-3xl">
                          {finale.closing}
                        </p>
                      </div>
                    </LiquidGlassInteractive>
                  </motion.article>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              type="button"
              onClick={toggleEnvelope}
              aria-expanded={expanded}
              aria-controls="final-letter"
              aria-label={expanded ? 'Fold the letter away' : 'Open the letter'}
              className="envelope-anchor envelope-shell relative z-20 block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-white/70"
              style={{ transformOrigin: 'center bottom' }}
              whileHover={still ? undefined : { scale: 1.02 }}
              whileTap={still ? undefined : { scale: 0.98 }}
            >
              <motion.span className="envelope-back" aria-hidden="true" />
              <motion.span
                className="envelope-flap"
                variants={flapVariants}
                initial="sealed"
                animate={phase}
                onAnimationComplete={handleFlapComplete}
                transition={paperSpring}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                }}
                aria-hidden="true"
              >
                <motion.span
                  className="envelope-seal"
                  variants={sealVariants}
                  initial="sealed"
                  animate={phase}
                  transition={still ? { duration: 0 } : undefined}
                  onAnimationComplete={handleSealComplete}
                  aria-hidden="true"
                >
                  ✦
                </motion.span>
              </motion.span>
              <motion.span
                className="envelope-pocket"
                variants={pocketVariants}
                initial="sealed"
                animate={phase}
                transition={paperSpring}
                aria-hidden="true"
              />
              <span className="envelope-cue" aria-hidden="true">
                {expanded ? 'fold away' : 'open me'}
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
