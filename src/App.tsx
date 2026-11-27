import { useCallback, useRef, useState } from 'react';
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

export default function App() {
  const footerRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [showLoader, setShowLoader] = useState(() => !reduced);
  const [heroReady, setHeroReady] = useState(() => Boolean(reduced));

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    setHeroReady(true);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showLoader && !reduced && (
          <PageLoader onComplete={handleLoaderComplete} />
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
