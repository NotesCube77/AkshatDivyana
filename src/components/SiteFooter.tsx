import { footer } from '../data/story';
import { LiquidGlassWordmarkFooter } from './ui/liquid-glass-wordmark-footer';

/**
 * The 21st Liquid Glass Wordmark Footer, customized for this keepsake:
 * the maker credit is the headline, the dedication is the handwritten line,
 * and the original footer metadata remains in the bottom row.
 */
export default function SiteFooter() {
  return (
    <LiquidGlassWordmarkFooter
      wordmark={
        <>
          <span className="block font-sans text-[clamp(120px,13vw,140px)] font-black leading-[0.76] tracking-[-0.09em] text-ink [font-optical-sizing:auto]">
            7
          </span>
          <span className="mt-0 block font-sans text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold uppercase leading-none tracking-[0.3em] text-accent-ink [font-optical-sizing:auto] [margin-right:-0.3em]">
            months
          </span>
        </>
      }
      title="kind gift to Akshat and Divyana"
      description={
        <>
          <span className="font-sans text-[clamp(1rem,2.4vw,1.5rem)] font-semibold leading-none tracking-[-0.015em] text-ink [font-optical-sizing:auto]">
            Website built and designed by
          </span>{' '}
          <span
            className="mt-3 block font-sans text-[clamp(2.6rem,8.5vw,4.5rem)] font-black leading-none tracking-[-0.06em] text-ink [font-optical-sizing:auto] sm:whitespace-nowrap"
            style={{
              textShadow:
                '0 1px 0 rgba(255, 255, 255, 0.6), 0 8px 20px rgba(28, 25, 29, 0.1)',
            }}
          >
            PIYUSH PATEL
          </span>
        </>
      }
      copyright={footer}
      glass={{ opacity: 0.26 }}
      motionIntensity={0.8}
      rippleStrength={0.32}
      cursorSize={28}
    />
  );
}
