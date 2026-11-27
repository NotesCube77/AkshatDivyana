'use client';

import { LiquidGlassInteractive } from 'simple-liquid-glass/interactive';
import { glassCardProps } from '../../lib/glass';

type StackedCalloutProps = {
  value: string;
  label: string;
  note?: string;
  className?: string;
  size?: 'mini' | 'compact' | 'large';
};

const SIZES = {
  mini: {
    width: 88,
    pad: 'px-3 py-3',
    number: 'text-[40px]',
    label: 'mt-2 text-[8px] tracking-[0.26em]',
  },
  compact: {
    width: 148,
    pad: 'px-5 py-5',
    number: 'text-[58px]',
    label: 'mt-3 text-[10px] tracking-[0.34em]',
  },
  large: {
    width: 184,
    pad: 'px-6 py-6',
    number: 'text-[76px]',
    label: 'mt-3 text-[10px] tracking-[0.34em]',
  },
} as const;

/**
 * The footer's stacked wordmark, refined into a small optical callout: a display
 * numeral sits directly above a tracked accent label, on clear liquid glass.
 */
export function StackedCallout({
  value,
  label,
  note,
  className = '',
  size = 'compact',
}: StackedCalloutProps) {
  const scale = SIZES[size];

  return (
    <LiquidGlassInteractive
      {...glassCardProps}
      radius={20}
      scale={150}
      glassColor="rgba(255, 255, 255, 0.2)"
      borderColor="rgba(255, 255, 255, 0.6)"
      className={`relative overflow-hidden ${className}`}
      style={{ width: scale.width }}
    >
      <div className={`flex flex-col items-center text-center ${scale.pad}`}>
        <span
          className={`font-display leading-[0.78] tracking-[-0.05em] text-ink ${scale.number}`}
        >
          {value}
        </span>
        <span
          className={`block font-semibold uppercase text-accent-ink ${scale.label}`}
        >
          {label}
        </span>
        {note && size !== 'mini' && (
          <span className="mt-2 block font-hand text-lg leading-none text-accent-ink">
            {note}
          </span>
        )}
      </div>
    </LiquidGlassInteractive>
  );
}

export default StackedCallout;
