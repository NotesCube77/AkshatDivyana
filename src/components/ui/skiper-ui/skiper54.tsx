'use client';

import { useEffect, useState } from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

export type Skiper54Image = {
  src: string;
  alt: string;
  title: string;
};

interface Skiper54Props {
  images: Skiper54Image[];
  className?: string;
  autoplay?: boolean;
  autoplayDelay?: number;
  loop?: boolean;
  showNavigation?: boolean;
  showPagination?: boolean;
  reduced?: boolean;
  onApi?: (api: CarouselApi) => void;
}

/**
 * Skiper 54 Carousel_006 — React + Framer Motion
 * Built with shadcn/ui and Embla Carousel.
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI is required when using the free version.
 * - No attribution required with Skiper UI Pro.
 *
 * Author: @gurvinder-singh02
 * Website: https://gxuri.me
 */
const Carousel_006 = ({
  images,
  className,
  autoplay = false,
  autoplayDelay = 3200,
  loop = true,
  showNavigation = false,
  showPagination = true,
  reduced = false,
  onApi,
}: Skiper54Props) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    const sync = () => setCurrent(api.selectedScrollSnap());
    sync();
    api.on('select', sync);
    api.on('reInit', sync);

    return () => {
      api.off('select', sync);
      api.off('reInit', sync);
    };
  }, [api]);

  useEffect(() => {
    if (api) onApi?.(api);
  }, [api, onApi]);

  return (
    <Carousel
      setApi={setApi}
      className={cn('w-full', className)}
      opts={{ loop, slidesToScroll: 1, align: 'start' }}
      plugins={
        autoplay && !reduced
          ? [
              Autoplay({
                delay: autoplayDelay,
                stopOnInteraction: true,
                stopOnMouseEnter: true,
              }),
            ]
          : []
      }
    >
      <CarouselContent className="h-[330px] w-full sm:h-[440px]">
        {images.map((image, index) => (
          <CarouselItem
            key={image.src}
            className="relative flex h-[84%] basis-[80%] items-center justify-center sm:basis-[62%] md:basis-[52%] lg:basis-[46%]"
          >
            <motion.div
              initial={false}
              animate={{
                clipPath:
                  current !== index || reduced
                    ? 'inset(13% 0 13% 0 round 20px)'
                    : 'inset(0 0 0 0 round 20px)',
              }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 210, damping: 28, mass: 0.8 }
              }
              className="h-full w-full overflow-hidden rounded-[20px]"
            >
              <div className="group relative h-full w-full overflow-hidden rounded-[20px] border-[5px] border-white/80 bg-white/40 shadow-[0_20px_55px_rgba(28,25,29,0.16)]">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />
              </div>
            </motion.div>

            <motion.p
              key={image.title}
              initial={false}
              animate={{
                opacity: current === index ? 1 : 0,
                y: current === index ? 0 : 6,
              }}
              transition={{ duration: reduced ? 0 : 0.35 }}
              aria-hidden={current !== index}
              className="absolute bottom-0 left-4 right-0 flex translate-y-full items-center justify-center gap-2 text-center font-hand text-xl text-accent-ink sm:text-2xl"
            >
              {image.title}
            </motion.p>
          </CarouselItem>
        ))}
      </CarouselContent>

      {showNavigation && (
        <div className="absolute -bottom-3 right-0 flex w-full items-center justify-between gap-2 px-4">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => api?.scrollPrev()}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/45 text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => api?.scrollNext()}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/45 text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        </div>
      )}

      {showPagination && (
        <div className="flex w-full items-center justify-center pt-3">
          <div className="flex items-center justify-center gap-2">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  'h-1.5 cursor-pointer rounded-full transition-all duration-300',
                  current === index
                    ? 'w-6 bg-accent'
                    : 'w-1.5 bg-ink/25 hover:bg-ink/45',
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </Carousel>
  );
};

const Skiper54 = ({
  images,
  className,
  ...props
}: Skiper54Props) => (
  <div className={cn('flex w-full items-center justify-center overflow-hidden', className)}>
    <Carousel_006 images={images} className="" {...props} />
  </div>
);

export { Skiper54 };
