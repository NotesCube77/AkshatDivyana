'use client';

import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { Autoplay, EffectCards, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper/types';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css';

import { cn } from '@/lib/utils';

export type Skiper48Image = {
  src: string;
  alt: string;
  title?: string;
};

interface Skiper48Props {
  images: Skiper48Image[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  spaceBetween?: number;
  reduced?: boolean;
  onSwiper?: (swiper: SwiperInstance) => void;
  onSlideChange?: (index: number) => void;
}

/**
 * Skiper 48 Carousel_002 — React + Swiper
 * Built with Swiper.js - Read docs to learn more https://swiperjs.com/
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI is required when using the free version.
 * - No attribution required with Skiper UI Pro.
 *
 * Author: @gurvinder-singh02
 * Website: https://gxuri.me
 */
const Carousel_002 = ({
  images,
  className,
  showPagination = false,
  showNavigation = false,
  loop = true,
  autoplay = false,
  spaceBetween = 40,
  reduced = false,
  onSwiper,
  onSlideChange,
}: Skiper48Props) => {
  const css = `
  .Carousal_002 {
    padding-bottom: 42px !important;
  }
  .Carousal_002 .swiper-pagination-bullet {
    background: rgba(28, 25, 29, 0.25);
    opacity: 1;
    transition: width 240ms ease, background-color 240ms ease;
  }
  .Carousal_002 .swiper-pagination-bullet-active {
    background: var(--accent-color, #7d5a78);
    width: 22px;
    border-radius: 999px;
  }
  `;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, translateY: 20 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={
        reduced ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
      }
      className={cn('relative mx-auto w-full max-w-3xl', className)}
    >
      <style>{css}</style>

      <Swiper
        spaceBetween={spaceBetween}
        autoplay={
          autoplay && !reduced
            ? {
                delay: 3000,
                disableOnInteraction: true,
              }
            : false
        }
        effect="cards"
        grabCursor={true}
        loop={loop}
        onSwiper={onSwiper}
        onSlideChange={(swiper) => onSlideChange?.(swiper.realIndex)}
        pagination={
          showPagination
            ? {
                clickable: true,
              }
            : false
        }
        navigation={
          showNavigation
            ? {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
              }
            : false
        }
        className="Carousal_002 h-[360px] w-[250px] sm:h-[430px] sm:w-[310px]"
        modules={[EffectCards, Autoplay, Pagination, Navigation]}
      >
        {images.map((image) => (
          <SwiperSlide key={image.src} className="rounded-3xl">
            <img
              className="h-full w-full object-cover"
              src={image.src}
              alt={image.alt}
            />
          </SwiperSlide>
        ))}
        {showNavigation && (
          <div>
            <div className="swiper-button-next after:hidden">
              <ChevronRightIcon className="h-6 w-6 text-white" />
            </div>
            <div className="swiper-button-prev after:hidden">
              <ChevronLeftIcon className="h-6 w-6 text-white" />
            </div>
          </div>
        )}
      </Swiper>
    </motion.div>
  );
};

const Skiper48 = ({ images, className, ...props }: Skiper48Props) => (
  <div className={cn('flex w-full items-center justify-center overflow-hidden', className)}>
    <Carousel_002 images={images} {...props} />
  </div>
);

export { Skiper48, Carousel_002 };
