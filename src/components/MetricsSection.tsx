import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EV_STATS } from '../data/evData';
import { VIYA_EASE } from './MotionPrimitives';

function AnimatedCounter({
  value,
  active,
  delayMs,
  durationMs = 1550,
  reducedMotion,
}: {
  value: number;
  active: boolean;
  delayMs: number;
  durationMs?: number;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const timeout = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        const eased =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        if (progress >= 1) {
          setDisplay(value);
        } else {
          setDisplay(Math.round(eased * value));
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [active, value, delayMs, durationMs, reducedMotion]);

  return <span className="tabular-nums">{display.toLocaleString('en-US')}</span>;
}

export function NumbersSection({
  variant = 'portal',
}: {
  variant?: 'portal' | 'ev' | 'solar';
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = !!useReducedMotion();

  const surfaceClasses =
    variant === 'solar'
      ? 'bg-[#FFF3D9]/70 dark:bg-[#304B62] border-y border-[#E9DFC9] dark:border-[#637487]'
      : variant === 'ev'
        ? 'bg-gradient-to-r from-[#F4FAFF] via-[#ECF8F3] to-[#E6F4FE] dark:from-[#1B344D] dark:via-[#22415E] dark:to-[#1B344D] border-y border-[#C7E3DE] dark:border-[#4A6D8C]'
        : 'bg-[#F4F9F9] dark:bg-[#24405D] border-y border-[#D8E6E4] dark:border-[#4D6C8A]';

  const dividerClasses =
    variant === 'solar'
      ? 'divide-[#E9DFC9] dark:divide-[#637487]'
      : variant === 'ev'
        ? 'divide-[#C7E3DE] dark:divide-[#4A6D8C]'
        : 'divide-[#D8E6E4] dark:divide-[#4D6C8A]';

  const cellBorderClasses =
    variant === 'solar'
      ? 'border-[#E9DFC9] dark:border-[#637487]'
      : variant === 'ev'
        ? 'border-[#C7E3DE] dark:border-[#4A6D8C]'
        : 'border-[#D8E6E4] dark:border-[#4D6C8A]';

  const numberColorClasses =
    variant === 'solar'
      ? 'text-[#34352F] dark:text-[#FFF8E8]'
      : variant === 'ev'
        ? 'text-[#0F375C] dark:text-[#F4FAFF]'
        : 'text-[#0F375C] dark:text-[#F7FAFC]';

  const labelColorClasses =
    variant === 'solar'
      ? 'text-[#777365] dark:text-[#E1D9C8]'
      : variant === 'ev'
        ? 'text-[#334B5E] dark:text-[#ADC2D6]'
        : 'text-[#5F7382] dark:text-[#B2C4D6]';

  const eyebrowColorClasses =
    variant === 'solar'
      ? 'text-[#B8862D] dark:text-[#E8C77A]'
      : variant === 'ev'
        ? 'text-[#00A859] dark:text-[#1FD17A]'
        : 'text-[#176EAD] dark:text-[#4BB2F0]';

  return (
    <section
      ref={ref}
      aria-labelledby={`diving-into-the-numbers-${variant}`}
      className={`relative overflow-hidden py-10 sm:py-12 lg:py-14 ${surfaceClasses}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReduced ? 0 : 0.45, ease: VIYA_EASE }}
          className="mb-7 sm:mb-8 text-center"
        >
          <p
            className={`text-[11px] font-bold tracking-[0.22em] uppercase ${eyebrowColorClasses}`}
          >
            Viya Electric
          </p>
          <h2
            id={`diving-into-the-numbers-${variant}`}
            className={`mt-1 text-xl sm:text-2xl font-bold tracking-tight ${numberColorClasses}`}
          >
            Diving into the Numbers
          </h2>
        </motion.div>

        <div
          className={`grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-4 divide-y min-[440px]:divide-y-0 lg:divide-x ${dividerClasses}`}
        >
          {EV_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: prefersReduced ? 0 : 0.5,
                delay: prefersReduced ? 0 : idx * 0.08,
                ease: VIYA_EASE,
              }}
              className={`flex flex-col items-center justify-center px-4 py-5 sm:py-6 text-center ${
                idx >= 2 ? 'min-[440px]:border-t lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'min-[440px]:border-l lg:border-l-0' : ''} ${cellBorderClasses}`}
            >
              <div
                style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
                className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-none tracking-tight ${numberColorClasses}`}
              >
                <AnimatedCounter
                  value={stat.value}
                  active={inView}
                  delayMs={idx * 100}
                  reducedMotion={prefersReduced}
                />
              </div>
              <p
                className={`mt-2.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase ${labelColorClasses}`}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DivisionMetricsGrid({
  variant = 'ev',
}: {
  idPrefix?: string;
  className?: string;
  variant?: 'portal' | 'ev' | 'solar';
}) {
  return <NumbersSection variant={variant} />;
}
