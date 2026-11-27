import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import Hero from './components/Hero';
import Letter from './components/Letter';
import Journey from './components/Journey';
import Highlights from './components/Highlights';
import MemoryCarousel from './components/MemoryCarousel';
import Finale from './components/Finale';
import PageLoader from './components/PageLoader';
import { Skiper25 } from './components/Skiper25';
import SiteFooter from './components/SiteFooter';

const PRELOAD_IMAGES = [
  '/floral-backdrop.webp',
  '/memories/memory-1.jpeg',
  '/memories/memory-2.jpeg',
  '/memories/memory-3.jpeg',
  '/memories/memory-4.jpeg',
];

const preloadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const image = new Image();
    const finish = () => {
      void image.decode().catch(() => undefined).finally(resolve);
    };

    image.onload = finish;
    image.onerror = () => resolve();
    image.src = src;

    if (image.complete) finish();
  });

export default function App() {
  const footerRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [showLoader, setShowLoader] = useState(() => !reduced);
  const [heroReady, setHeroReady] = useState(() => Boolean(reduced));
  const [loadProgress, setLoadProgress] = useState(0);
  const [siteReady, setSiteReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let completed = 0;
    const fontsReady = document.fonts
      ? Promise.all([
          document.fonts.load('400 16px "Gloock"'),
          document.fonts.load('400 16px "Manrope"'),
          document.fonts.load('400 16px "Caveat"'),
        ]).then(() => document.fonts.ready)
      : Promise.resolve();
    const tasks = [
      ...PRELOAD_IMAGES.map(preloadImage),
      fontsReady,
    ];

    const updateProgress = () => {
      completed += 1;
      if (!cancelled) setLoadProgress(completed / tasks.length);
    };

    tasks.forEach((task) => {
      void task.then(updateProgress, updateProgress);
    });
    void Promise.allSettled(tasks).then(() => {
      if (!cancelled) setSiteReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    setHeroReady(true);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showLoader && !reduced && (
          <PageLoader
            progress={loadProgress}
            isReady={siteReady}
            onComplete={handleLoaderComplete}
          />
        )}
      </AnimatePresence>
      <div id="floral-backdrop" aria-hidden="true" className="floral-backdrop" />
      <main className="relative z-[1] pb-28">
        <Hero ready={heroReady || Boolean(reduced)} />
        <Letter />
        <Journey />
        <Highlights />
        <MemoryCarousel />
        <Finale />
        <footer ref={footerRef} className="pt-16">
          <SiteFooter />
        </footer>
        <Skiper25 footerRef={footerRef} />
      </main>
    </>
  );
}
