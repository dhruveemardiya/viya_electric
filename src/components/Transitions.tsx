import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { DivisionType } from '../data/siteData';

const VIYA_LOGO_SRC = '/assets/viya/viya-logo-white-bg.png';
const SOLAR_GROUND_BG = '/assets/solar/solar-hero-ground-mount.webp';

/**
 * 2. FIRST WEBSITE LOAD & MAIN VIYA LOGO CLICK – REUSABLE 3D LOGO ANIMATION
 */
export function Intro3DLogo({ onComplete }: { onComplete: () => void }) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const startedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const [targetDelta, setTargetDelta] = useState({ dx: 0, dy: 0, ready: false });

  const initialScale = typeof window !== 'undefined' && window.innerWidth < 640 ? 1.38 : 1.78;
  const progress = useMotionValue(0);
  const x = useTransform(progress, [0, 1], [0, targetDelta.dx]);
  const y = useTransform(progress, [0, 1], [0, targetDelta.dy]);
  const scale = useTransform(progress, [0, 1], [initialScale, 1]);
  const rotateX = useTransform(progress, [0, 1], [0, 360]);
  const rotateY = useTransform(progress, [0, 1], [0, 720]);
  const rotateZ = useTransform(progress, [0, 1], [0, 360]);
  const backdropOpacity = useTransform(progress, [0, 0.62, 1], [1, 1, 0]);
  const transform = useMotionTemplate`perspective(1000px) translate3d(${x}px, ${y}px, 0px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;

  const measureTarget = useCallback(() => {
    const targetEl = document.getElementById('viya-header-logo-target');
    const containerEl = containerRef.current;
    if (!targetEl || !containerEl) return;
    const tRect = targetEl.getBoundingClientRect();
    const cRect = containerEl.getBoundingClientRect();
    if (tRect.width === 0 || tRect.height === 0) return;
    const cx = cRect.left + cRect.width / 2;
    const cy = cRect.top + cRect.height / 2;
    const tx = tRect.left + tRect.width / 2;
    const ty = tRect.top + tRect.height / 2;
    setTargetDelta({ dx: tx - cx, dy: ty - cy, ready: true });
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReduced]);

  useLayoutEffect(() => {
    measureTarget();
    const raf = window.requestAnimationFrame(measureTarget);
    window.addEventListener('resize', measureTarget);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', measureTarget);
    };
  }, [measureTarget]);

  useEffect(() => {
    if (prefersReduced) {
      if (!completedRef.current) {
        completedRef.current = true;
        onCompleteRef.current();
      }
      return;
    }
    if (!targetDelta.ready || startedRef.current) return;
    startedRef.current = true;
    progress.set(0);
    const controls = animate(progress, 1, {
      duration: 2.15,
      ease: [0.16, 0.88, 0.26, 1],
      onComplete: () => {
        if (!completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current();
        }
      },
    });
    return () => {
      controls.stop();
      if (!completedRef.current) {
        startedRef.current = false;
      }
    };
  }, [prefersReduced, targetDelta.ready, progress]);

  if (prefersReduced) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-auto select-none"
    >
      <motion.div
        style={{ opacity: backdropOpacity }}
        className="absolute inset-0 bg-gradient-to-br from-[#F4FAFF] via-[#E8F5FF] to-[#D9EEFF] dark:from-[#0A192A] dark:via-[#122840] dark:to-[#152B43]"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[radial-gradient(circle,rgba(22,119,200,0.22)_0%,rgba(56,169,232,0.09)_50%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(59,155,224,0.28)_0%,rgba(85,181,242,0.10)_50%,transparent_72%)] blur-2xl" />
      </motion.div>

      <motion.div
        style={{ transform, transformStyle: 'preserve-3d', backfaceVisibility: 'visible' }}
        className="relative z-20 h-14 sm:h-16 w-auto rounded-xl bg-white px-3 py-1.5 border border-[#B8D7F2] shadow-[0_20px_50px_-10px_rgba(22,119,200,0.4)] flex items-center justify-center shrink-0 will-change-transform"
      >
        <span
          aria-hidden="true"
          style={{ transform: 'translateZ(-4px)', backfaceVisibility: 'visible' }}
          className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-[#1677C8]/25 to-[#38A9E8]/25 border border-[#38A9E8]/40"
        />
        <img
          src={VIYA_LOGO_SRC}
          alt="Viya Electric Private Limited"
          onLoad={measureTarget}
          style={{ backfaceVisibility: 'visible' }}
          className="relative z-10 h-full w-auto object-contain block"
        />
      </motion.div>
    </div>
  );
}

/**
 * 3. MAIN LOGO CLICK – NEW EV + SOLAR FUSION ANIMATION (TOP TO BOTTOM)
 * - Full-screen visual fusion (~3.4 seconds)
 * - Direction: HEADER (TOP) -> FOOTER (BOTTOM)
 * - EV blue & green energy + particles + smooth waves
 * - Solar warm cream sunlight + champagne-gold rays + natural light particles + shimmer
 * - Zero headings, text, fonts, buttons, percentages, loading messages, duplicate logo, or old rotation
 */
const EV_PARTICLES = [
  { x: '14%', size: 6, delay: 0.12, duration: 2.35, color: '#38BDF8' },
  { x: '22%', size: 8, delay: 0.28, duration: 2.55, color: '#1FD17A' },
  { x: '31%', size: 5, delay: 0.05, duration: 2.2, color: '#55B5F2' },
  { x: '39%', size: 7, delay: 0.42, duration: 2.5, color: '#00A859' },
  { x: '46%', size: 6, delay: 0.2, duration: 2.4, color: '#3BA3E8' },
  { x: '27%', size: 5, delay: 0.65, duration: 2.2, color: '#6EE7B7' },
  { x: '18%', size: 7, delay: 0.85, duration: 2.15, color: '#38BDF8' },
  { x: '43%', size: 6, delay: 0.95, duration: 2.25, color: '#34D399' },
];

const SOLAR_PARTICLES = [
  { x: '54%', size: 6, delay: 0.18, duration: 2.45, color: '#FFF8E8' },
  { x: '62%', size: 8, delay: 0.34, duration: 2.55, color: '#F3D18B' },
  { x: '70%', size: 5, delay: 0.08, duration: 2.3, color: '#E8C77A' },
  { x: '79%', size: 7, delay: 0.48, duration: 2.45, color: '#FFF3D9' },
  { x: '87%', size: 6, delay: 0.24, duration: 2.35, color: '#F3D18B' },
  { x: '66%', size: 5, delay: 0.72, duration: 2.2, color: '#FFF8E8' },
  { x: '75%', size: 7, delay: 0.9, duration: 2.15, color: '#D9A441' },
  { x: '58%', size: 6, delay: 1.0, duration: 2.2, color: '#FFE4A3' },
];

const SOLAR_TOP_RAYS = [
  { left: '52%', width: '5%', rotate: '-7deg', delay: 0.15 },
  { left: '61%', width: '7%', rotate: '-3deg', delay: 0.28 },
  { left: '70%', width: '5.5%', rotate: '2deg', delay: 0.4 },
  { left: '79%', width: '6.5%', rotate: '7deg', delay: 0.52 },
];

export function PortalFusionTransition() {
  const prefersReduced = useReducedMotion();
  const { isNight } = useTheme();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  if (prefersReduced) return null;

  return (
    <motion.div
      key="division-transition-portal"
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-0 z-[100] w-screen min-h-[100svh] h-[100svh] pointer-events-auto overflow-hidden select-none ${
        isNight ? 'bg-[#091829]/94' : 'bg-[#0C2138]/90'
      }`}
    >
      {/* Top atmospheric origin glow near header (EV left + Solar right) */}
      <motion.div
        initial={{ opacity: 0, y: '-25%' }}
        animate={{ opacity: [0, 0.95, 0.85, 0.35], y: ['-25%', '0%', '18%', '32%'] }}
        transition={{ duration: 3.3, times: [0, 0.28, 0.7, 1], ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 -top-[18%] h-[68svh] bg-[radial-gradient(ellipse_at_28%_22%,rgba(56,189,248,0.42)_0%,rgba(0,168,89,0.22)_34%,transparent_66%),radial-gradient(ellipse_at_72%_22%,rgba(255,248,232,0.44)_0%,rgba(232,199,122,0.28)_34%,transparent_66%)] blur-2xl"
      />

      {/* Descending champagne-gold solar rays from header to footer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {SOLAR_TOP_RAYS.map((ray, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scaleY: 0.1, y: '-12%' }}
            animate={{ opacity: [0, 0.42, 0.34, 0.08], scaleY: [0.1, 0.95, 1.18, 1.25], y: ['-12%', '0%', '6%', '12%'] }}
            transition={{
              duration: 2.9,
              delay: ray.delay,
              times: [0, 0.35, 0.72, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              left: ray.left,
              width: ray.width,
              transform: `rotate(${ray.rotate})`,
              transformOrigin: 'top center',
            }}
            className="absolute -top-[8%] h-[115%] bg-gradient-to-b from-[#FFF8E8]/55 via-[#F3D18B]/32 via-[#E8C77A]/16 to-transparent blur-md"
          />
        ))}

        {/* Gentle descending EV electric aura streams on left-center */}
        <motion.div
          initial={{ opacity: 0, y: '-35%' }}
          animate={{ opacity: [0, 0.52, 0.45, 0.12], y: ['-35%', '10%', '48%', '75%'] }}
          transition={{ duration: 3.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -left-[6%] top-0 h-[75%] w-[62%] rounded-full bg-[radial-gradient(ellipse_at_45%_40%,rgba(23,110,173,0.42)_0%,rgba(31,209,122,0.24)_45%,transparent_74%)] blur-2xl"
        />

        {/* Gentle descending Solar sunlight aura on right-center */}
        <motion.div
          initial={{ opacity: 0, y: '-35%' }}
          animate={{ opacity: [0, 0.52, 0.45, 0.12], y: ['-35%', '10%', '48%', '75%'] }}
          transition={{ duration: 3.1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -right-[6%] top-0 h-[75%] w-[62%] rounded-full bg-[radial-gradient(ellipse_at_55%_40%,rgba(255,248,232,0.42)_0%,rgba(232,199,122,0.28)_45%,transparent_74%)] blur-2xl"
        />
      </div>

      {/* Top-to-Bottom SVG energy waves weaving EV + Solar and merging downwards */}
      <svg
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="fusion-ev-wave" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
            <stop offset="30%" stopColor="rgba(56, 189, 248, 0.85)" />
            <stop offset="65%" stopColor="rgba(31, 209, 122, 0.85)" />
            <stop offset="100%" stopColor="rgba(232, 199, 122, 0)" />
          </linearGradient>

          <linearGradient id="fusion-solar-wave" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 248, 232, 0)" />
            <stop offset="30%" stopColor="rgba(255, 243, 217, 0.85)" />
            <stop offset="65%" stopColor="rgba(232, 199, 122, 0.88)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
          </linearGradient>

          <linearGradient id="fusion-merged-crest" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(23, 110, 173, 0.72)" />
            <stop offset="30%" stopColor="rgba(31, 209, 122, 0.82)" />
            <stop offset="55%" stopColor="rgba(255, 248, 232, 0.88)" />
            <stop offset="80%" stopColor="rgba(232, 199, 122, 0.86)" />
            <stop offset="100%" stopColor="rgba(217, 164, 65, 0.72)" />
          </linearGradient>

          <linearGradient id="fusion-curtain-wash" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(16, 46, 79, 0)" />
            <stop offset="40%" stopColor="rgba(23, 110, 173, 0.35)" />
            <stop offset="70%" stopColor="rgba(31, 209, 122, 0.25)" />
            <stop offset="88%" stopColor="rgba(243, 209, 139, 0.38)" />
            <stop offset="100%" stopColor="rgba(255, 248, 232, 0.14)" />
          </linearGradient>

          <filter id="fusion-soft-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Descending EV Energy Ribbons (Left -> Center) */}
        <motion.path
          d="M 280 -40 C 310 140, 420 260, 560 440 C 660 570, 610 740, 600 940"
          fill="none"
          stroke="url(#fusion-ev-wave)"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 0.85, 1], opacity: [0, 0.9, 0.25] }}
          transition={{ duration: 2.5, times: [0, 0.6, 1], ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 170 -40 C 230 160, 380 310, 580 480 C 700 580, 620 760, 595 940"
          fill="none"
          stroke="url(#fusion-ev-wave)"
          strokeWidth="18"
          strokeLinecap="round"
          filter="url(#fusion-soft-blur)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 0.9, 1], opacity: [0, 0.6, 0.15] }}
          transition={{ duration: 2.65, delay: 0.1, times: [0, 0.62, 1], ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Descending Solar Sunlight Ribbons (Right -> Center) */}
        <motion.path
          d="M 920 -40 C 890 140, 780 260, 640 440 C 540 570, 590 740, 600 940"
          fill="none"
          stroke="url(#fusion-solar-wave)"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 0.85, 1], opacity: [0, 0.9, 0.25] }}
          transition={{ duration: 2.5, delay: 0.08, times: [0, 0.6, 1], ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 1030 -40 C 970 160, 820 310, 620 480 C 500 580, 580 760, 605 940"
          fill="none"
          stroke="url(#fusion-solar-wave)"
          strokeWidth="18"
          strokeLinecap="round"
          filter="url(#fusion-soft-blur)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 0.9, 1], opacity: [0, 0.6, 0.15] }}
          transition={{ duration: 2.65, delay: 0.16, times: [0, 0.62, 1], ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Full-width Combined Fusion Wave Expanding Top-to-Bottom */}
        <motion.g
          initial={{ y: -260, opacity: 0 }}
          animate={{ y: [-260, 260, 680, 1020], opacity: [0, 0.95, 0.92, 0] }}
          transition={{ duration: 3.15, delay: 0.35, times: [0, 0.38, 0.78, 1], ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d="M -40 120 Q 280 40 600 120 T 1240 120 L 1240 280 Q 920 210 600 280 T -40 280 Z"
            fill="url(#fusion-curtain-wash)"
            filter="url(#fusion-soft-blur)"
          />
          <path
            d="M -40 180 Q 300 110 600 180 T 1240 180"
            fill="none"
            stroke="url(#fusion-merged-crest)"
            strokeWidth="5"
          />
          <path
            d="M -40 212 Q 300 270 600 212 T 1240 212"
            fill="none"
            stroke="url(#fusion-merged-crest)"
            strokeWidth="3.5"
            opacity="0.7"
          />
        </motion.g>
      </svg>

      {/* Top-to-Bottom Luminous Fusion Curtain Sweep */}
      <motion.div
        initial={{ y: '-105%', opacity: 0.1 }}
        animate={{ y: ['-105%', '0%', '100%'], opacity: [0.15, 0.92, 0] }}
        transition={{ duration: 3.3, delay: 0.18, times: [0, 0.55, 1], ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[120svh] bg-gradient-to-b from-transparent via-[#38BDF8]/22 via-[#1FD17A]/22 via-[#F3D18B]/28 to-transparent backdrop-blur-[2px]"
      />

      {/* Mid-screen EV + Solar Fusion Core Bloom expanding downward */}
      <motion.div
        initial={{ opacity: 0, scale: 0.45, y: '-22%' }}
        animate={{
          opacity: [0, 0.85, 0.72, 0],
          scale: [0.45, 1.05, 1.55, 2.1],
          y: ['-22%', '6%', '28%', '56%'],
        }}
        transition={{ duration: 2.9, delay: 0.65, times: [0, 0.35, 0.7, 1], ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[42svh] w-[72vw] max-w-3xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,248,232,0.52)_0%,rgba(232,199,122,0.34)_28%,rgba(31,209,122,0.28)_54%,rgba(56,189,248,0.22)_74%,transparent_88%)] blur-2xl"
      />

      {/* Descending EV Electric Particles (Top -> Bottom) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {EV_PARTICLES.map((p, idx) => (
          <motion.span
            key={`ev-p-${idx}`}
            initial={{ left: p.x, top: '-4%', opacity: 0, scale: 0.7 }}
            animate={{
              top: ['-4%', '52%', '104%'],
              left: [p.x, `calc(${p.x} + 6%)`, '50%'],
              opacity: [0, 0.9, 0.75, 0],
              scale: [0.7, 1.15, 1, 0.6],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              times: [0, 0.48, 0.82, 1],
              ease: 'easeInOut',
            }}
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 12px 3px ${p.color}`,
            }}
            className="absolute rounded-full"
          />
        ))}

        {/* Descending Solar Sunlight Particles (Top -> Bottom) */}
        {SOLAR_PARTICLES.map((p, idx) => (
          <motion.span
            key={`solar-p-${idx}`}
            initial={{ left: p.x, top: '-4%', opacity: 0, scale: 0.7 }}
            animate={{
              top: ['-4%', '52%', '104%'],
              left: [p.x, `calc(${p.x} - 6%)`, '50%'],
              opacity: [0, 0.92, 0.78, 0],
              scale: [0.7, 1.15, 1, 0.6],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              times: [0, 0.48, 0.82, 1],
              ease: 'easeInOut',
            }}
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 12px 3px ${p.color}`,
            }}
            className="absolute rounded-full"
          />
        ))}
      </div>

      {/* Gentle Final Reveal Veil */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 0.85] }}
        transition={{ duration: 3.35, times: [0, 0.78, 1], ease: 'easeInOut' }}
        className={`pointer-events-none absolute inset-0 ${
          isNight
            ? 'bg-gradient-to-b from-[#152B43]/30 via-[#1D354E]/75 to-[#1D354E]'
            : 'bg-gradient-to-b from-[#FCFDFD]/30 via-[#F4F9F9]/75 to-[#FCFDFD]'
        }`}
      />
    </motion.div>
  );
}

/**
 * 5. EV SOLUTIONS CLICK – REFERENCE-INSPIRED EV DRIVING & CHARGING PLAZA ANIMATION (~3.1s)
 * - Primary visual reference: /assets/aistudio/image_d69faabc.png (electric blue-to-emerald sky, city skyline,
 *   sunlit foliage, "Drive Green with Electric Power" + directional arrow, pearl-white EV, reflective charging plaza, energy loops)
 * - Starts immediately on click with zero artificial pause
 * - Pearl-white EV drives LEFT-TO-RIGHT past Viya's real DC Fast Charger with zero-slip spinning wheels & reflections
 */
const EV_CHARGER_SRC = '/assets/ev/products/dc-charger-detail.png';
const EV_REF_SCENE_SRC = '/assets/aistudio/image_d69faabc.png';

const EV_SLIPSTREAM_PARTICLES = [
  { id: 'p1', y: '60%', size: 4, delay: 0.02, dur: 1.0, color: '#38BDF8', startOffset: 2 },
  { id: 'p2', y: '64%', size: 5, delay: 0.09, dur: 1.05, color: '#22C55E', startOffset: 6 },
  { id: 'p3', y: '57%', size: 3, delay: 0.16, dur: 0.98, color: '#FFFFFF', startOffset: 12 },
  { id: 'p4', y: '66%', size: 4.5, delay: 0.24, dur: 1.05, color: '#00D47E', startOffset: 16 },
  { id: 'p5', y: '62%', size: 3.5, delay: 0.32, dur: 0.95, color: '#67CBF5', startOffset: 24 },
  { id: 'p6', y: '68%', size: 5, delay: 0.4, dur: 0.98, color: '#38BDF8', startOffset: 30 },
  { id: 'p7', y: '58%', size: 3, delay: 0.48, dur: 0.92, color: '#FFFFFF', startOffset: 38 },
  { id: 'p8', y: '65%', size: 4, delay: 0.56, dur: 0.95, color: '#22C55E', startOffset: 44 },
  { id: 'p9', y: '61%', size: 4.5, delay: 0.65, dur: 0.9, color: '#38BDF8', startOffset: 52 },
  { id: 'p10', y: '67%', size: 3.5, delay: 0.74, dur: 0.9, color: '#6EE7B7', startOffset: 58 },
  { id: 'p11', y: '63%', size: 4, delay: 0.82, dur: 0.86, color: '#E0F2FE', startOffset: 64 },
  { id: 'p12', y: '66%', size: 3, delay: 0.9, dur: 0.84, color: '#00D47E', startOffset: 70 },
];

function TurbineWheel({
  cx,
  cy,
  wheelRotate,
  prefix,
}: {
  cx: number;
  cy: number;
  wheelRotate: ReturnType<typeof useTransform<number[], number>>;
  prefix: string;
}) {
  const spokes = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Dark wheel well housing */}
      <circle r="44" fill="#06121F" />
      <circle r="41" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="1.2" />

      {/* Stationary inner performance brake caliper */}
      <g transform="rotate(-38)">
        <path
          d="M -25 -10 A 26 26 0 0 1 -25 10 L -18 8 A 19 19 0 0 0 -18 -8 Z"
          fill="#10B981"
          stroke="#BAE6FD"
          strokeWidth="0.9"
        />
      </g>

      {/* Physically rotating tire, ventilated rotor, and 10-spoke gunmetal/machined alloy rim */}
      <motion.g style={{ rotate: wheelRotate }}>
        <circle r="39" fill="#0A111B" stroke="#1E293B" strokeWidth="1.4" />
        <circle r="34" fill="none" stroke="rgba(148,163,184,0.25)" strokeWidth="1.5" strokeDasharray="10 8" />
        <circle r="30" fill="#101A2B" stroke="rgba(224,242,254,0.52)" strokeWidth="1.2" />

        <circle r="21" fill={`url(#${prefix}-rotor-grad)`} stroke="rgba(148,163,184,0.38)" strokeWidth="0.8" />
        <circle r="17" fill="none" stroke="rgba(15,23,42,0.55)" strokeWidth="1.2" strokeDasharray="2 3.2" />

        {spokes.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M -2.2 -5 L -5.6 -27.5 L -1.2 -28.5 L 1.2 -5 Z"
              fill={`url(#${prefix}-spoke-grad)`}
            />
            <path
              d="M 2.8 -5 L 7.6 -26.5 L 11.2 -24.5 L 5.2 -5 Z"
              fill={`url(#${prefix}-spoke-dark)`}
            />
          </g>
        ))}

        <circle r="7.5" fill="#1E293B" stroke="#E0F2FE" strokeWidth="1.2" />
        <circle r="3.2" fill="#22C55E" />
        <circle cx="0" cy="-29" r="1.4" fill="#38BDF8" opacity="0.9" />
      </motion.g>
    </g>
  );
}

export function EvChargingTransition() {
  const prefersReduced = useReducedMotion();
  const { isNight } = useTheme();
  const stageRef = useRef<HTMLDivElement>(null);

  const [stageWidth, setStageWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  useLayoutEffect(() => {
    const updateSize = () => {
      const w = stageRef.current?.clientWidth || window.innerWidth || 1440;
      setStageWidth(w);
    };
    updateSize();
    if (typeof ResizeObserver !== 'undefined' && stageRef.current) {
      const ro = new ResizeObserver(updateSize);
      ro.observe(stageRef.current);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const carWidth = Math.min(Math.max(stageWidth * 0.42, 224), 560);
  const carHeight = Math.round((carWidth * 230) / 640);
  const startX = -(carWidth + 24);
  const endX = stageWidth + 48;
  const totalDist = endX - startX;
  const wheelRadiusPx = carWidth * (39 / 640);
  const totalWheelDeg = (totalDist / wheelRadiusPx) * (180 / Math.PI);

  const driveProgress = useMotionValue(prefersReduced ? 0.46 : 0);
  const startXMV = useMotionValue(startX);
  const endXMV = useMotionValue(endX);
  const totalWheelDegMV = useMotionValue(totalWheelDeg);

  useEffect(() => {
    startXMV.set(startX);
    endXMV.set(endX);
    totalWheelDegMV.set(totalWheelDeg);
  }, [startX, endX, totalWheelDeg, startXMV, endXMV, totalWheelDegMV]);

  const carX = useTransform([driveProgress, startXMV, endXMV], ([p, s, e]: number[]) => s + p * (e - s));
  const wheelRotate = useTransform([driveProgress, totalWheelDegMV], ([p, deg]: number[]) => p * deg);
  const carTransform = useMotionTemplate`translate3d(${carX}px, 0px, 0px)`;

  const suspensionPitch = useTransform(driveProgress, [0, 0.14, 0.36, 0.72, 1], [0, -0.78, -0.32, -0.05, 0]);
  const suspensionY = useTransform(driveProgress, (p) => {
    const accelSquat = Math.sin(Math.min(p / 0.45, 1) * Math.PI) * 1.4;
    const roadRipple = Math.sin(p * Math.PI * 12) * 0.55;
    return accelSquat + roadRipple;
  });

  const wakeOpacity = useTransform(driveProgress, [0, 0.1, 0.85, 1], [0.2, 0.96, 0.92, 0.25]);
  const wakeScaleX = useTransform(driveProgress, [0, 0.35, 0.85, 1], [0.6, 1.16, 1.3, 0.92]);
  const carOpacity = useTransform(driveProgress, [0, 0.03, 0.94, 1], [0.25, 1, 1, 0.2]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      driveProgress.set(0.46);
      return;
    }

    driveProgress.set(0);
    const driveCtrl = animate(driveProgress, 1, {
      duration: 1.9,
      ease: [0.3, 0.04, 0.72, 0.94],
    });

    return () => {
      driveCtrl.stop();
    };
  }, [prefersReduced, driveProgress]);

  return (
    <motion.div
      ref={stageRef}
      key="division-transition-ev"
      aria-label="Viya EV Solutions"
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0.96 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] w-screen min-h-[100svh] h-[100svh] pointer-events-auto overflow-hidden select-none bg-[#041D3D]"
    >
      {/* Reference-Matched Electric Blue to Emerald-Mint Sky Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,#031A38_0%,#063566_36%,#0C5C88_66%,#1D8F7E_88%,#4ADE80_120%)]"
      />

      {/* Ambient Atmospheric Texture Anchored From Reference Visual */}
      <img
        src={EV_REF_SCENE_SRC}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.16] blur-2xl scale-125 mix-blend-screen"
      />

      {/* Upper-Left Cyan Aurora Curve & Upper-Right Warm Sunlit Green Glow (from reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[14%] -left-[8%] h-[42svh] w-[58vw] rounded-full bg-[radial-gradient(ellipse_at_35%_45%,rgba(56,189,248,0.42)_0%,rgba(20,184,166,0.22)_46%,transparent_75%)] blur-2xl"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? { opacity: 0.75 } : { opacity: [0.55, 0.85, 0.65], scale: [0.96, 1.05, 1] }}
        transition={{ duration: 1.9, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-[8%] -right-[6%] h-[56svh] w-[54vw] rounded-full bg-[radial-gradient(ellipse_at_68%_38%,rgba(134,239,172,0.46)_0%,rgba(34,197,94,0.28)_42%,rgba(14,116,144,0.12)_70%,transparent_84%)] blur-2xl"
      />

      {/* Distant Modern City Skyline on Right Horizon (inspired by reference image) */}
      <svg
        viewBox="0 0 900 320"
        preserveAspectRatio="xMaxYMax slice"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-[26%] sm:top-[22%] h-[41%] w-[78vw] sm:w-[62vw] max-w-[880px] opacity-40"
      >
        <defs>
          <linearGradient id="ev-skyline-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(167, 243, 208, 0.55)" />
            <stop offset="65%" stopColor="rgba(56, 189, 248, 0.30)" />
            <stop offset="100%" stopColor="rgba(6, 40, 74, 0.08)" />
          </linearGradient>
        </defs>
        <g fill="url(#ev-skyline-grad)">
          <rect x="190" y="195" width="38" height="125" rx="2" />
          <rect x="240" y="162" width="46" height="158" rx="2" />
          <rect x="302" y="140" width="54" height="180" rx="2" />
          <rect x="372" y="175" width="42" height="145" rx="2" />
          <rect x="430" y="112" width="58" height="208" rx="2" />
          <polygon points="459,64 468,112 450,112" />
          <rect x="506" y="148" width="50" height="172" rx="2" />
          <rect x="572" y="92" width="66" height="228" rx="3" />
          <rect x="654" y="132" width="56" height="188" rx="2" />
          <rect x="726" y="106" width="62" height="214" rx="2" />
          <rect x="804" y="156" width="54" height="164" rx="2" />
        </g>
      </svg>

      {/* Sunlit Eco-Green Canopy Foliage Framing Upper Right Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-8 h-[42svh] w-[42vw] max-w-[440px] opacity-80"
      >
        <div className="absolute right-0 top-0 h-52 w-52 sm:h-72 sm:w-72 rounded-full bg-[radial-gradient(circle_at_70%_30%,rgba(134,239,172,0.58)_0%,rgba(34,197,94,0.44)_44%,rgba(21,128,61,0.18)_72%,transparent_86%)] blur-xl" />
        <div className="absolute right-12 top-16 h-36 w-44 sm:h-48 sm:w-56 rounded-full bg-[radial-gradient(circle,rgba(74,222,128,0.46)_0%,rgba(22,163,74,0.22)_58%,transparent_80%)] blur-lg" />
      </div>

      {/* Reflective Glossy Charging Plaza Floor (66% -> 100%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[66%] bottom-0 bg-[linear-gradient(180deg,#082D4F_0%,#051A31_38%,#030D1A_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[66%] h-[2px] bg-gradient-to-r from-[#38BDF8]/80 via-[#67CBF5]/75 to-[#4ADE80]/80 shadow-[0_0_16px_rgba(56,189,248,0.65)]"
      />

      {/* Animated Electric Blue + Energy Green Floor Loops Wrapping Around Charging Plaza */}
      {!prefersReduced && (
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[64%] h-[36%] w-full"
        >
          <defs>
            <linearGradient id="ev-floor-blue-green" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(56,189,248,0.95)" />
              <stop offset="45%" stopColor="rgba(103,203,245,0.85)" />
              <stop offset="72%" stopColor="rgba(34,197,94,0.95)" />
              <stop offset="100%" stopColor="rgba(134,239,172,0.9)" />
            </linearGradient>
            <filter id="ev-floor-glow" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Left-to-right horizon & plaza energy sweep */}
          <motion.path
            d="M -40 44 L 1480 44"
            fill="none"
            stroke="url(#ev-floor-blue-green)"
            strokeWidth="3.2"
            filter="url(#ev-floor-glow)"
            initial={{ pathLength: 0, opacity: 0.45 }}
            animate={{ pathLength: [0, 1], opacity: [0.45, 0.92, 0.7] }}
            transition={{ duration: 1.25, times: [0, 0.65, 1], ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Iconic Green Charging Bay Circuit Loop on Floor (from reference image) */}
          <motion.path
            d="M 140 128 C 460 112, 820 124, 1140 165 C 1270 182, 1345 140, 1285 95 C 1225 54, 1020 68, 920 96 C 835 120, 960 168, 1220 198"
            fill="none"
            stroke="url(#ev-floor-blue-green)"
            strokeWidth="3.6"
            strokeLinecap="round"
            filter="url(#ev-floor-glow)"
            initial={{ pathLength: 0, opacity: 0.3 }}
            animate={{ pathLength: [0, 0.92, 1], opacity: [0.3, 0.95, 0.8] }}
            transition={{ duration: 1.48, times: [0, 0.75, 1], ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M -20 182 C 380 156, 760 176, 1460 152"
            fill="none"
            stroke="rgba(56,189,248,0.52)"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0.25 }}
            animate={{ pathLength: 1, opacity: 0.58 }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      )}

      {/* Left-to-Right Expanding Electric Aurora Wash */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.35, x: '-16%', scaleX: 0.75 }}
          animate={{
            opacity: [0.35, 0.88, 0.62, 0.2],
            x: ['-16%', '6%', '42%', '86%'],
            scaleX: [0.75, 1.1, 1.35, 1.55],
          }}
          transition={{ duration: 1.82, times: [0, 0.2, 0.7, 1], ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -left-[12%] top-[40%] h-[42svh] w-[58vw] rounded-full bg-[radial-gradient(ellipse_at_30%_50%,rgba(56,189,248,0.42)_0%,rgba(34,197,94,0.28)_44%,rgba(23,110,173,0.12)_72%,transparent_86%)] blur-2xl"
        />
      )}

      {/* Slipstream Glowing Particles Sweeping LEFT -> RIGHT */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {EV_SLIPSTREAM_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              initial={{ left: `${p.startOffset}%`, top: p.y, opacity: 0, scale: 0.6 }}
              animate={{
                left: [`${p.startOffset}%`, `${Math.min(p.startOffset + 42, 106)}%`],
                opacity: [0, 0.88, 0],
                scale: [0.6, 1.1, 0.5],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 10px 2px ${p.color}`,
              }}
              className="absolute rounded-full"
            />
          ))}
        </div>
      )}

      {/* Real Viya DC Fast Charger Pedestal Grounded on Right Plaza Bay (from reference + existing assets) */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: prefersReduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ top: 'calc(66% - clamp(118px, 21vw, 248px))' }}
        className="pointer-events-none absolute right-[4%] sm:right-[7%] lg:right-[10%] z-10 flex flex-col items-center"
      >
        {/* Soft Green Charge Aura Behind Station */}
        <div className="pointer-events-none absolute inset-x-0 top-[15%] bottom-[10%] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.34)_0%,rgba(56,189,248,0.22)_50%,transparent_76%)] blur-xl" />

        <div className="relative h-[124px] sm:h-[184px] md:h-[222px] lg:h-[256px] w-auto">
          <img
            src={EV_CHARGER_SRC}
            alt=""
            className="relative z-10 h-full w-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.6)]"
          />
          {/* Animated Emerald Charge Bar Pulse Over Charger Status Indicator */}
          {!prefersReduced && (
            <motion.span
              animate={{ opacity: [0.45, 1, 0.45], scaleX: [0.95, 1.06, 0.95] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-[31%] top-[23%] z-20 h-[2.5%] w-[16%] rounded-full bg-[#4ADE80] shadow-[0_0_12px_3px_rgba(74,222,128,0.85)]"
            />
          )}
        </div>

        {/* Charger Base Emerald Halo + Wet-Floor Reflection */}
        <div className="-mt-2 h-3.5 w-[135%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.68)_0%,rgba(56,189,248,0.28)_50%,transparent_78%)] blur-sm" />
        <img
          src={EV_CHARGER_SRC}
          alt=""
          style={{
            transform: 'scaleY(-0.32)',
            transformOrigin: 'top center',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)',
          }}
          className="pointer-events-none -mt-1 h-[124px] sm:h-[184px] md:h-[222px] lg:h-[256px] w-auto object-contain opacity-[0.22] blur-[2px]"
        />
      </motion.div>

      {/* Main Moving Pearl-White EV Sedan (Drives Strictly LEFT -> RIGHT Across Plaza Floor at 66%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 z-20"
        style={{
          top: `calc(66% - ${Math.round(carHeight * (199 / 230))}px)`,
          height: carHeight + Math.round(carHeight * 0.45),
        }}
      >
        <motion.div
          style={{
            transform: carTransform,
            opacity: carOpacity,
            width: carWidth,
          }}
          className="relative will-change-transform"
        >
          {/* Trailing Blue-Green Energy Wake Behind Pearl-White EV */}
          {!prefersReduced && (
            <motion.div
              style={{
                opacity: wakeOpacity,
                scaleX: wakeScaleX,
                transformOrigin: 'right center',
                height: carHeight,
              }}
              className="pointer-events-none absolute right-[88%] top-0 w-[135%] overflow-visible"
            >
              <div className="absolute right-0 top-[26%] h-[54%] w-full rounded-l-full bg-[linear-gradient(to_left,rgba(56,189,248,0.48)_0%,rgba(34,197,94,0.38)_38%,rgba(23,110,173,0.16)_72%,transparent_100%)] blur-md" />
              <svg
                viewBox="0 0 420 120"
                preserveAspectRatio="none"
                className="absolute right-0 top-[14%] h-[76%] w-full"
              >
                <defs>
                  <linearGradient id="ev-wake-line-top" x1="100%" y1="0%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
                    <stop offset="32%" stopColor="rgba(56,189,248,0.8)" />
                    <stop offset="70%" stopColor="rgba(34,197,94,0.42)" />
                    <stop offset="100%" stopColor="rgba(34,197,94,0)" />
                  </linearGradient>
                  <linearGradient id="ev-wake-line-low" x1="100%" y1="0%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="rgba(134,239,172,0.95)" />
                    <stop offset="40%" stopColor="rgba(34,197,94,0.72)" />
                    <stop offset="78%" stopColor="rgba(23,110,173,0.3)" />
                    <stop offset="100%" stopColor="rgba(23,110,173,0)" />
                  </linearGradient>
                </defs>
                <path
                  d="M 420 26 C 340 24, 240 34, 20 38"
                  fill="none"
                  stroke="url(#ev-wake-line-top)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 420 56 C 330 58, 220 52, 0 58"
                  fill="none"
                  stroke="url(#ev-wake-line-top)"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                <path
                  d="M 420 88 C 330 92, 210 86, 15 92"
                  fill="none"
                  stroke="url(#ev-wake-line-low)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          )}

          {/* Soft Blue-Green Road Illumination Pool Following Vehicle */}
          <div
            className="pointer-events-none absolute left-[4%] right-[4%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.46)_0%,rgba(34,197,94,0.32)_48%,transparent_76%)] blur-md"
            style={{
              top: Math.round(carHeight * 0.81),
              height: Math.max(12, Math.round(carHeight * 0.14)),
            }}
          />

          {/* Tight Road Contact Shadow Under Chassis & Tires */}
          <div
            className="pointer-events-none absolute left-[6%] right-[6%] rounded-full bg-black/80 blur-[3px]"
            style={{
              top: Math.round(carHeight * 0.845),
              height: Math.max(6, Math.round(carHeight * 0.06)),
            }}
          />

          {/* Volumetric Ice-White LED Headlight Beam Casting Forward */}
          <div
            className="pointer-events-none absolute left-[92%] w-[52%] opacity-90"
            style={{
              top: Math.round(carHeight * 0.48),
              height: Math.round(carHeight * 0.42),
              background:
                'linear-gradient(90deg, rgba(255,255,255,0.72) 0%, rgba(186,230,253,0.38) 38%, rgba(56,189,248,0.12) 72%, transparent 100%)',
              clipPath: 'polygon(0% 18%, 100% 0%, 100% 100%, 0% 56%)',
              filter: 'blur(4px)',
            }}
          />

          {/* Sleek Pearl-White Electric Fastback Sedan SVG (styled after reference EV) */}
          <svg
            viewBox="0 0 640 230"
            width={carWidth}
            height={carHeight}
            className="relative z-10 block overflow-visible"
          >
            <defs>
              <linearGradient id="ev-car-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="28%" stopColor="#E6F1FB" />
                <stop offset="56%" stopColor="#B8D2EA" />
                <stop offset="84%" stopColor="#7A9DC2" />
                <stop offset="100%" stopColor="#3B5B82" />
              </linearGradient>

              <linearGradient id="ev-car-roof-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
                <stop offset="45%" stopColor="rgba(255,255,255,1)" />
                <stop offset="82%" stopColor="rgba(224,242,254,0.9)" />
                <stop offset="100%" stopColor="rgba(134,239,172,0.45)" />
              </linearGradient>

              <linearGradient id="ev-car-glass-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#071525" />
                <stop offset="55%" stopColor="#122E4B" />
                <stop offset="100%" stopColor="#081A2E" />
              </linearGradient>

              <linearGradient id="ev-car-sill-accent" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#176EAD" />
                <stop offset="48%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#22C55E" />
              </linearGradient>

              <linearGradient id="ev-car-lower-bounce" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(148,184,218,0)" />
                <stop offset="65%" stopColor="rgba(56,189,248,0.2)" />
                <stop offset="100%" stopColor="rgba(34,197,94,0.34)" />
              </linearGradient>

              <linearGradient id="ev-car-rotor-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#64748B" />
                <stop offset="50%" stopColor="#334155" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>

              <linearGradient id="ev-car-spoke-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>

              <linearGradient id="ev-car-spoke-dark" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#64748B" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>

              <filter id="ev-car-led-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3" result="g" />
                <feMerge>
                  <feMergeNode in="g" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <motion.g
              style={{
                y: suspensionY,
                rotate: suspensionPitch,
                transformOrigin: '320px 160px',
              }}
            >
              <path d="M 52 164 L 584 164 L 570 176 L 62 176 Z" fill="#071321" />

              {/* Pearl-White Sculpted Fastback Body */}
              <path
                d="M 36 116 Q 46 106 86 102 C 145 70, 215 48, 295 46 C 362 45, 412 64, 456 96 C 505 97, 562 106, 598 118 C 612 124, 616 138, 610 154 C 605 168, 594 176, 574 176 L 537 174 A 47 47 0 1 1 447 174 L 199 174 A 47 47 0 1 1 109 174 L 58 174 C 42 172, 34 158, 34 140 C 33 128, 34 120, 36 116 Z"
                fill="url(#ev-car-body-grad)"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1.2"
              />

              <path
                d="M 199 144 L 447 144 L 447 174 L 199 174 Z"
                fill="url(#ev-car-lower-bounce)"
              />

              {/* Tinted Panoramic Glasshouse */}
              <path
                d="M 164 96 C 202 68, 250 56, 300 55 C 354 54, 396 68, 434 96 C 390 100, 260 101, 164 96 Z"
                fill="url(#ev-car-glass-grad)"
                stroke="rgba(224,242,254,0.55)"
                strokeWidth="1.2"
              />

              <path
                d="M 196 86 C 234 66, 272 59, 314 58 C 344 58, 368 63, 392 73 C 342 74, 248 80, 196 86 Z"
                fill="rgba(255,255,255,0.18)"
              />

              <path d="M 294 55 L 306 55 L 300 99 L 288 99 Z" fill="#071321" />
              <path d="M 218 66 L 226 64 L 224 98 L 216 98 Z" fill="#071321" />

              <path
                d="M 96 99 C 154 68, 222 49, 295 48 C 358 47, 408 65, 452 96"
                fill="none"
                stroke="url(#ev-car-roof-sheen)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M 64 114 C 180 106, 380 108, 578 122"
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              <path
                d="M 212 152 C 280 156, 365 156, 436 146"
                fill="none"
                stroke="rgba(30,58,95,0.42)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M 206 169 L 442 169"
                fill="none"
                stroke="url(#ev-car-sill-accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              <path
                d="M 301 99 L 298 164"
                fill="none"
                stroke="rgba(30,58,95,0.38)"
                strokeWidth="1"
              />
              <rect x="256" y="114" width="18" height="3" rx="1.5" fill="#94A3B8" opacity="0.85" />
              <rect x="368" y="114" width="18" height="3" rx="1.5" fill="#94A3B8" opacity="0.85" />

              <path
                d="M 404 94 C 410 86, 425 85, 432 91 C 427 97, 411 98, 404 94 Z"
                fill="#DCEAFB"
                stroke="rgba(30,58,95,0.45)"
                strokeWidth="0.9"
              />

              {/* Sporty Dark Front Air Curtain & Splitter */}
              <path d="M 556 152 L 605 150 L 597 168 L 550 168 Z" fill="#071321" />
              <path d="M 544 172 L 598 171" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />

              <path
                d="M 576 121 C 593 122, 606 128, 608 137 C 596 138, 581 135, 572 127 Z"
                fill="#FFFFFF"
                filter="url(#ev-car-led-glow)"
              />
              <path
                d="M 574 128 L 604 134"
                stroke="#67CBF5"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <path
                d="M 36 117 C 48 116, 62 118, 72 123 L 68 128 C 56 125, 42 124, 35 123 Z"
                fill="#FB7185"
                filter="url(#ev-car-led-glow)"
              />
              <path
                d="M 38 121 L 66 124"
                stroke="#FFE4E6"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </motion.g>

            <TurbineWheel cx={154} cy={160} wheelRotate={wheelRotate} prefix="ev-car" />
            <TurbineWheel cx={492} cy={160} wheelRotate={wheelRotate} prefix="ev-car" />
          </svg>

          {/* Glossy Wet-Plaza Reflection Directly Beneath White EV */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative -mt-[2px] overflow-hidden opacity-[0.28] blur-[2px]"
            style={{
              width: carWidth,
              height: Math.round(carHeight * 0.36),
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 100%)',
            }}
          >
            <svg
              viewBox="0 0 640 230"
              width={carWidth}
              height={carHeight}
              style={{ transform: 'scaleY(-0.36)', transformOrigin: 'top center' }}
              className="block"
            >
              <defs>
                <linearGradient id="ev-car-reflect-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="48%" stopColor="#67CBF5" />
                  <stop offset="100%" stopColor="#4ADE80" />
                </linearGradient>
              </defs>
              <path
                d="M 36 116 Q 46 106 86 102 C 145 70, 215 48, 295 46 C 362 45, 412 64, 456 96 C 505 97, 562 106, 598 118 C 612 124, 616 138, 610 154 C 605 168, 594 176, 574 176 L 58 174 C 42 172, 34 158, 34 140 Z"
                fill="url(#ev-car-reflect-grad)"
                opacity="0.72"
              />
              <circle cx="154" cy="160" r="38" fill="#09192C" />
              <circle cx="492" cy="160" r="38" fill="#09192C" />
              <ellipse cx="592" cy="130" rx="22" ry="8" fill="#FFFFFF" />
              <ellipse cx="50" cy="122" rx="18" ry="6" fill="#FB7185" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Smooth Reveal Veil into EV Solutions Homepage */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1] }}
          transition={{ duration: 1.96, times: [0, 0.78, 1], ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-none absolute inset-0 z-30 ${
            isNight
              ? 'bg-gradient-to-r from-[#071525] via-[#0C2138] to-[#091829]'
              : 'bg-gradient-to-r from-[#E6F4FE] via-[#F2F9FF] to-[#FFFFFF]'
          }`}
        />
      )}
    </motion.div>
  );
}

/**
 * 6. SOLAR SOLUTIONS CLICK – RIGHT TO LEFT ANIMATION
 * - Preserves existing solar panels, sunlight effects, sun rays, energy animation & identity
 * - Motion direction adjusted to RIGHT TO LEFT (without flipping or distorting the artwork)
 * - Immediate start on click with zero artificial delays or pauses
 */
const SOLAR_RAYS_RTL = [
  { right: '8%', width: '3.6%', rotate: '28deg', delay: 0 },
  { right: '15%', width: '4.6%', rotate: '21deg', delay: 0.03 },
  { right: '22%', width: '3.2%', rotate: '14deg', delay: 0.07 },
  { right: '29%', width: '4.0%', rotate: '8deg', delay: 0.1 },
  { right: '35%', width: '2.8%', rotate: '3deg', delay: 0.14 },
];

const SOLAR_PARTICLES_RTL = [
  { startX: '84%', startY: '12%', endX: '44%', endY: '58%', delay: 0.02, duration: 1.0 },
  { startX: '78%', startY: '15%', endX: '34%', endY: '62%', delay: 0.09, duration: 1.08 },
  { startX: '88%', startY: '18%', endX: '52%', endY: '60%', delay: 0.15, duration: 0.98 },
  { startX: '72%', startY: '14%', endX: '24%', endY: '64%', delay: 0.22, duration: 1.06 },
];

export function SolarEntryTransition() {
  const prefersReduced = useReducedMotion();
  const { isNight } = useTheme();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <motion.div
      key="division-transition-solar"
      aria-label="Viya Solar Solutions"
      initial={!prefersReduced && { opacity: 0.88, clipPath: 'inset(0 0 0 22%)' }}
      animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)' }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-0 z-[100] w-screen min-h-[100svh] h-[100svh] pointer-events-auto overflow-hidden select-none transition-colors duration-300 ${
        isNight ? 'bg-[#152B43]' : 'bg-[#FFF8E8]'
      }`}
    >
      {/* Existing solar panels artwork unflipped, gentle right-to-left pan */}
      <motion.img
        src={SOLAR_GROUND_BG}
        alt="Solar farm installation under sunlit sky"
        initial={!prefersReduced && { scale: 1.06, x: '2.5%' }}
        animate={{ scale: 1, x: '0%' }}
        transition={{ duration: prefersReduced ? 0 : 1.28, ease: [0.16, 1, 0.3, 1] }}
        className={`absolute inset-0 h-full w-full object-cover object-[50%_68%] sm:object-[50%_60%] lg:object-center transition-[filter] duration-300 ${
          isNight
            ? 'brightness-[1.14] contrast-[1.04] saturate-[1.08]'
            : 'brightness-[1.24] contrast-[1.03] saturate-[1.08]'
        }`}
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-colors duration-300 ${
          isNight
            ? 'bg-gradient-to-l from-[#152B43]/28 via-transparent to-[#10243A]/20'
            : 'bg-gradient-to-l from-[#FFFDF5]/18 via-transparent to-[#FFF3D6]/12'
        }`}
      />

      {/* Sun Orb on upper-right */}
      <motion.div
        aria-hidden="true"
        initial={!prefersReduced && { opacity: 0.45, scale: 0.92, x: '6%' }}
        animate={
          prefersReduced
            ? { opacity: 0.72, scale: 1 }
            : { opacity: [0.45, 0.82, 0.65, 0.75], scale: [0.92, 1.04, 1, 1.02], x: ['6%', '0%', '-2%', '-3%'] }
        }
        transition={{ duration: 1.32, times: [0, 0.35, 0.7, 1], ease: 'easeOut' }}
        className="pointer-events-none absolute -top-[16%] right-[6%] h-[58svh] w-[58svh] rounded-full bg-[radial-gradient(circle,rgba(255,253,245,0.58)_0%,rgba(255,243,214,0.36)_34%,rgba(245,213,138,0.18)_58%,transparent_76%)] blur-2xl"
      />

      {/* Sun Rays & Particles sweeping RIGHT TO LEFT */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {SOLAR_RAYS_RTL.map((ray, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0.15, scaleY: 0.4, x: '10%', y: '-8%' }}
              animate={{
                opacity: isNight ? [0.15, 0.34, 0.2] : [0.15, 0.32, 0.18],
                scaleY: [0.4, 1, 1],
                x: ['10%', '0%', '-4%'],
                y: ['-8%', '2%', '2%'],
              }}
              transition={{
                duration: 1.05,
                delay: ray.delay,
                times: [0, 0.65, 1],
                ease: 'easeOut',
              }}
              style={{
                right: ray.right,
                width: ray.width,
                transform: `rotate(${ray.rotate})`,
                transformOrigin: 'top right',
              }}
              className="absolute -top-[10%] h-[102%] bg-gradient-to-b from-[#FFFDF5]/52 via-[#FFF3D6]/28 via-[#F5D58A]/16 to-transparent blur-md"
            />
          ))}

          {SOLAR_PARTICLES_RTL.map((p, idx) => (
            <motion.span
              key={idx}
              initial={{ left: p.startX, top: p.startY, opacity: 0, scale: 0.7 }}
              animate={{
                left: [p.startX, p.endX],
                top: [p.startY, p.endY],
                opacity: [0, 0.92, 0],
                scale: [0.7, 1.05, 0.65],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                repeatDelay: 1.4,
                ease: 'easeOut',
              }}
              className="absolute h-1.5 w-1.5 rounded-full bg-[#FFF8E8] shadow-[0_0_8px_2px_rgba(255,216,120,0.78)]"
            />
          ))}

          {/* Right-to-left soft atmospheric light drift */}
          <motion.div
            animate={{ x: ['5%', '-5%', '5%'] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-[-10%] top-0 h-[42%] bg-[radial-gradient(ellipse_at_70%_25%,rgba(255,253,245,0.18),transparent_55%),radial-gradient(ellipse_at_30%_30%,rgba(255,243,214,0.14),transparent_50%)] blur-2xl"
          />
        </div>
      )}

      {/* Lower Panel Shimmer sweeping RIGHT TO LEFT */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] overflow-hidden"
        >
          <motion.div
            initial={{ x: '150%', opacity: 0 }}
            animate={{ x: '-50%', opacity: [0, 0.46, 0] }}
            transition={{
              duration: 1.1,
              delay: 0.03,
              repeat: Infinity,
              repeatDelay: 2.0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-y-0 w-[30%] skew-x-[20deg] bg-gradient-to-l from-transparent via-[#F5D58A]/38 to-transparent blur-md"
          />
          <motion.div
            initial={{ opacity: 0.1, x: '8%' }}
            animate={{ opacity: [0.1, 0.28, 0.1], x: ['8%', '-6%', '-8%'] }}
            transition={{ duration: 1.35, delay: 0.05, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-[16%] bottom-[26%] h-[26%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,248,232,0.24)_0%,rgba(245,213,138,0.14)_48%,transparent_76%)] blur-2xl"
          />
          <motion.div
            initial={{ opacity: 0.06 }}
            animate={{ opacity: [0.06, 0.18, 0.06] }}
            transition={{ duration: 1.45, delay: 0.06, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-[10%] bottom-[4%] h-[18%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(165,201,138,0.22)_0%,transparent_72%)] blur-2xl"
          />
        </div>
      )}
    </motion.div>
  );
}

export function DivisionTransitionOverlay({
  targetSection,
}: {
  targetSection: DivisionType | null;
}) {
  return (
    <AnimatePresence>
      {targetSection === 'ev' && <EvChargingTransition key="ev" />}
      {targetSection === 'solar' && <SolarEntryTransition key="solar" />}
    </AnimatePresence>
  );
}
