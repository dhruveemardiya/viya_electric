import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EV_STATS } from '../data/evData';
import { VIYA_EASE } from './MotionPrimitives';

const METRIC_PALETTES = [
  {
    fillRatio: 0.78,
    gradientStart: '#38A9E8',
    gradientEnd: '#7DD3FC',
    glowColor: 'rgba(56, 169, 232, 0.25)',
    hoverGlowClass: 'from-[#38A9E8]/16 via-[#7DD3FC]/12 to-[#BAE6FD]/16',
    hoverBorderClass: 'group-hover:border-[#7DD3FC] dark:group-hover:border-[#7DD3FC]/75',
    topBarClass: 'from-[#38A9E8] to-[#7DD3FC]',
  },
  {
    fillRatio: 0.68,
    gradientStart: '#34D399',
    gradientEnd: '#6EE7B7',
    glowColor: 'rgba(52, 211, 153, 0.24)',
    hoverGlowClass: 'from-[#34D399]/16 via-[#6EE7B7]/12 to-[#A7F3D0]/16',
    hoverBorderClass: 'group-hover:border-[#6EE7B7] dark:group-hover:border-[#6EE7B7]/75',
    topBarClass: 'from-[#34D399] to-[#6EE7B7]',
  },
  {
    fillRatio: 0.92,
    gradientStart: '#FB923C',
    gradientEnd: '#FCD34D',
    glowColor: 'rgba(251, 146, 60, 0.24)',
    hoverGlowClass: 'from-[#FB923C]/16 via-[#FCD34D]/12 to-[#FDE68A]/16',
    hoverBorderClass: 'group-hover:border-[#FDBA74] dark:group-hover:border-[#FCD34D]/75',
    topBarClass: 'from-[#FB923C] to-[#FCD34D]',
  },
  {
    fillRatio: 0.82,
    gradientStart: '#60A5FA',
    gradientEnd: '#93C5FD',
    glowColor: 'rgba(96, 165, 250, 0.24)',
    hoverGlowClass: 'from-[#60A5FA]/16 via-[#93C5FD]/12 to-[#BFDBFE]/16',
    hoverBorderClass: 'group-hover:border-[#93C5FD] dark:group-hover:border-[#93C5FD]/75',
    topBarClass: 'from-[#60A5FA] to-[#93C5FD]',
  },
];

const HEADING_WORDS = ['Diving', 'into', 'the', 'Numbers'];
const RING_SIZE = 160;
const RING_CENTER = RING_SIZE / 2;
const RING_RADIUS = 58;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function AnimatedCounter({
  value,
  active,
  delayMs,
  durationMs = 1750,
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

  return <span className="font-mono-tech tabular-nums">{display.toLocaleString('en-US')}</span>;
}

function MetricRingCard({
  label,
  value,
  index,
  sectionInView,
  reducedMotion,
  idPrefix,
}: {
  label: string;
  value: number;
  index: number;
  sectionInView: boolean;
  reducedMotion: boolean;
  idPrefix: string;
}) {
  const [hovered, setHovered] = useState(false);
  const palette = METRIC_PALETTES[index % METRIC_PALETTES.length];
  const gradId = `${idPrefix}-ring-grad-${index}`;
  const targetOffset = CIRCUMFERENCE * (1 - palette.fillRatio);
  const delaySec = index * 0.12;
  const delayMs = index * 120;

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 26, scale: 0.96 }}
      animate={sectionInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={
        reducedMotion
          ? { duration: 0.2 }
          : { type: 'spring', stiffness: 135, damping: 20, mass: 0.9, delay: delaySec }
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative h-full"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1 rounded-[22px] bg-gradient-to-br ${palette.hoverGlowClass} opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100`}
      />
      <article
        className={`relative flex h-full flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#D4E5F5] dark:border-[#36597B] bg-white/95 dark:bg-[#223F5C]/92 px-6 py-8 text-center shadow-[0_14px_34px_-16px_rgba(21,58,89,0.12)] dark:shadow-[0_18px_40px_-16px_rgba(6,16,28,0.58)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 ${palette.hoverBorderClass} hover:shadow-[0_24px_48px_-14px_rgba(23,110,173,0.2)] dark:hover:shadow-[0_24px_48px_-14px_rgba(4,12,24,0.72)]`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r ${palette.topBarClass} opacity-65 transition-opacity duration-300 group-hover:opacity-100`}
        />
        <div className="relative flex h-[160px] w-[160px] items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
          <svg
            width={RING_SIZE}
            height={RING_SIZE}
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            className="overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={palette.gradientStart} />
                <stop offset="100%" stopColor={palette.gradientEnd} />
              </linearGradient>
            </defs>
            <circle
              cx={RING_CENTER}
              cy={RING_CENTER}
              r={RING_RADIUS}
              fill="none"
              className="stroke-[#E3EFF9] dark:stroke-[#2D4F72]"
              strokeWidth="6.5"
            />
            <motion.circle
              cx={RING_CENTER}
              cy={RING_CENTER}
              r={RING_RADIUS}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              initial={{ strokeDashoffset: reducedMotion ? targetOffset : CIRCUMFERENCE }}
              animate={sectionInView ? { strokeDashoffset: targetOffset } : undefined}
              transition={{
                duration: reducedMotion ? 0 : 1.75,
                delay: reducedMotion ? 0 : delaySec + 0.08,
                ease: VIYA_EASE,
              }}
              transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}
              style={{
                filter: hovered
                  ? `drop-shadow(0 0 8px ${palette.glowColor})`
                  : `drop-shadow(0 0 3px ${palette.glowColor})`,
                transition: 'filter 300ms ease',
              }}
            />
          </svg>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3">
            <span className="text-[1.7rem] sm:text-[1.9rem] font-extrabold tracking-tight text-[#12304D] dark:text-[#F2F7FC] leading-none">
              <AnimatedCounter
                value={value}
                active={sectionInView}
                delayMs={delayMs}
                reducedMotion={reducedMotion}
              />
            </span>
          </div>
        </div>
        <motion.p
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : undefined}
          transition={{
            duration: 0.5,
            delay: reducedMotion ? 0 : delaySec + 0.22,
            ease: VIYA_EASE,
          }}
          className="mt-5 text-sm sm:text-[15px] font-semibold tracking-tight text-[#1E3B58] dark:text-[#DCEAF7]"
        >
          {label}
        </motion.p>
      </article>
    </motion.div>
  );
}

export function NumbersSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.22 });
  const prefersReduced = !!useReducedMotion();

  return (
    <section
      ref={ref}
      aria-labelledby="diving-into-the-numbers-heading"
      className="relative overflow-hidden border-t viya-border py-20 lg:py-24 bg-gradient-to-b from-[#EDF6FD] via-[#E4F2FC] to-[#EBF5FD] dark:from-[#162D46] dark:via-[#1B3654] dark:to-[#152B43]"
    >
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 36, -24, 0], y: [0, 14, -10, 0], opacity: [0.7, 1, 0.8, 0.7] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[36rem] rounded-full bg-[#3199D5]/12 dark:bg-[#3B9BE0]/18 blur-[110px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <motion.p
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: prefersReduced ? 0.2 : 0.6, ease: VIYA_EASE }}
            className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#176EAD] dark:text-[#55B5F2]"
          >
            Viya Electric
          </motion.p>
          <h2
            id="diving-into-the-numbers-heading"
            className="mt-2.5 text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-[#0F2F52] dark:text-[#F2F7FC]"
          >
            {HEADING_WORDS.map((word, idx) => (
              <span
                key={word}
                className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]"
              >
                <motion.span
                  initial={prefersReduced ? { opacity: 0 } : { y: '108%', opacity: 0 }}
                  animate={inView ? { y: '0%', opacity: 1 } : undefined}
                  transition={{
                    duration: prefersReduced ? 0.2 : 0.65,
                    delay: prefersReduced ? 0 : 0.08 + idx * 0.065,
                    ease: VIYA_EASE,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>
          <div className="mx-auto mt-3.5 flex justify-center">
            <div className="relative h-[3px] w-16 overflow-hidden rounded-full bg-[#3199D5]/20 dark:bg-[#55B5F2]/20">
              <motion.div
                initial={{ scaleX: prefersReduced ? 1 : 0 }}
                animate={inView ? { scaleX: 1 } : undefined}
                transition={{
                  duration: prefersReduced ? 0 : 0.85,
                  delay: prefersReduced ? 0 : 0.25,
                  ease: VIYA_EASE,
                }}
                className="relative h-full w-full origin-center rounded-full bg-gradient-to-r from-[#176EAD] to-[#55B5F2]"
              >
                {!prefersReduced && inView && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: '-120%' }}
                    animate={{ x: '260%' }}
                    transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3.4, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                  />
                )}
              </motion.div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {EV_STATS.map((stat, idx) => (
            <MetricRingCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              index={idx}
              sectionInView={inView}
              reducedMotion={prefersReduced}
              idPrefix="portal"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function DivisionMetricsGrid({
  idPrefix = 'division',
  className = '',
}: {
  idPrefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = !!useReducedMotion();

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch ${className}`}
    >
      {EV_STATS.map((stat, idx) => (
        <MetricRingCard
          key={stat.label}
          label={stat.label}
          value={stat.value}
          index={idx}
          sectionInView={inView}
          reducedMotion={prefersReduced}
          idPrefix={idPrefix}
        />
      ))}
    </div>
  );
}
