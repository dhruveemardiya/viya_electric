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
        ? 'bg-gradient-to-r from-[#F4FBF6] via-[#EBF8EF] to-[#E2F5E8] border-y border-[#BFE5CC]'
        : 'bg-gradient-to-r from-[#EEF6FB] via-[#F4F9F0] to-[#EAF5FA] border-y border-[#C5DECF]';

  const dividerClasses =
    variant === 'solar'
      ? 'divide-[#E9DFC9] dark:divide-[#637487]'
      : variant === 'ev'
        ? 'divide-[#BFE5CC]'
        : 'divide-[#C5DECF]';

  const cellBorderClasses =
    variant === 'solar'
      ? 'border-[#E9DFC9] dark:border-[#637487]'
      : variant === 'ev'
        ? 'border-[#BFE5CC]'
        : 'border-[#C5DECF]';

  const numberColorClasses =
    variant === 'solar'
      ? 'text-[#34352F] dark:text-[#FFF8E8]'
      : variant === 'ev'
        ? 'text-[#0B3B24]'
        : 'text-[#182D46]';

  const labelColorClasses =
    variant === 'solar'
      ? 'text-[#777365] dark:text-[#E1D9C8]'
      : variant === 'ev'
        ? 'text-[#214633]'
        : 'text-[#2E465F]';

  const eyebrowColorClasses =
    variant === 'solar'
      ? 'text-[#B8862D] dark:text-[#E8C77A]'
      : variant === 'ev'
        ? 'text-[#00A651]'
        : 'text-[#617E32]';

  return (
    <section
      ref={ref}
      aria-labelledby={`diving-into-the-numbers-${variant}`}
      className={`relative overflow-hidden py-10 sm:py-12 lg:py-14 ${surfaceClasses}`}
    >
      <div className="viya-container">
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
          className={`grid grid-cols-2 lg:grid-cols-4 lg:divide-x ${dividerClasses}`}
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
              className={`flex flex-col items-center justify-center px-2.5 sm:px-4 py-5 sm:py-6 text-center ${
                idx >= 2 ? 'border-t lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'border-l lg:border-l-0' : ''} ${cellBorderClasses}`}
            >
              <div
                style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
                className={`text-2xl min-[375px]:text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-none tracking-tight ${numberColorClasses}`}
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
