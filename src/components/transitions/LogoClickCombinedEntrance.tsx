import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SkipForward } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import type { CinematicEntranceProps } from './EvCinematicEntrance';

const VIYA_LOGO_SRC = '/assets/viya/viya-logo-white-bg.png';

const LOGO_DURATION_MS = 3250;
const LOGO_NAVIGATE_AT_MS = 2760;

const DESCENDING_ENERGY_DROPS = [
  { x: '16%', size: 5, delay: 0.12, dur: 1.9, color: '#38BDF8' },
  { x: '27%', size: 6, delay: 0.28, dur: 2.0, color: '#22C55E' },
  { x: '38%', size: 4.5, delay: 0.08, dur: 1.8, color: '#84CC16' },
  { x: '50%', size: 6, delay: 0.22, dur: 2.1, color: '#4ADE80' },
  { x: '62%', size: 4.5, delay: 0.18, dur: 1.85, color: '#F3D18B' },
  { x: '74%', size: 6, delay: 0.34, dur: 2.05, color: '#E8C77A' },
  { x: '84%', size: 5, delay: 0.15, dur: 1.95, color: '#D9A441' },
];

export default function LogoClickCombinedEntrance({
  onNavigateReady,
  onComplete,
}: CinematicEntranceProps) {
  const prefersReduced = !!useReducedMotion();
  const { isNight } = useTheme();

  const onNavigateReadyRef = useRef(onNavigateReady);
  onNavigateReadyRef.current = onNavigateReady;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finishedRef = useRef(false);
  const navigatedRef = useRef(false);
  const [skipping, setSkipping] = useState(false);
  const [revealExit, setRevealExit] = useState(false);
  const [stagePhase, setStagePhase] = useState<'logo' | 'ev' | 'solar' | 'settle'>(
    prefersReduced ? 'settle' : 'logo'
  );

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const triggerSkip = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setSkipping(true);
    if (!navigatedRef.current) {
      navigatedRef.current = true;
      onNavigateReadyRef.current();
    }
    window.setTimeout(() => {
      onCompleteRef.current();
    }, 200);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        triggerSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerSkip]);

  useEffect(() => {
    if (prefersReduced) {
      setStagePhase('settle');
      if (!navigatedRef.current) {
        navigatedRef.current = true;
        onNavigateReadyRef.current();
      }
      const t = window.setTimeout(() => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          onCompleteRef.current();
        }
      }, 260);
      return () => window.clearTimeout(t);
    }

    const timers: number[] = [];

    // Stage 2: EV visual reveal
    timers.push(window.setTimeout(() => setStagePhase('ev'), 420));
    // Stage 3: Solar visual reveal
    timers.push(window.setTimeout(() => setStagePhase('solar'), 980));
    // Stage 4: Full combined composition top -> bottom
    timers.push(window.setTimeout(() => setStagePhase('settle'), 1650));

    // Stage 5: Settle cleanly onto Main Portal (top -> bottom vertical sweep)
    timers.push(
      window.setTimeout(() => {
        if (!navigatedRef.current && !finishedRef.current) {
          navigatedRef.current = true;
          onNavigateReadyRef.current();
        }
        setRevealExit(true);
      }, LOGO_NAVIGATE_AT_MS)
    );

    timers.push(
      window.setTimeout(() => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          onCompleteRef.current();
        }
      }, LOGO_DURATION_MS)
    );

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [prefersReduced]);

  const showEv = stagePhase === 'ev' || stagePhase === 'solar' || stagePhase === 'settle';
  const showSolar = stagePhase === 'solar' || stagePhase === 'settle';

  return (
    <motion.div
      key="viya-logo-combined-entrance"
      role="dialog"
      aria-modal="true"
      aria-label="Viya Electric combined EV and Solar transition"
      initial={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(0 0 100% 0)', opacity: 1 }}
      animate={
        skipping
          ? { opacity: 0, clipPath: 'inset(0 0 0% 0)' }
          : revealExit
            ? { clipPath: 'inset(100% 0 0% 0)', opacity: 1 }
            : { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
      }
      exit={{ opacity: 0 }}
      transition={{
        clipPath: { duration: revealExit ? 0.44 : 0.34, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: skipping ? 0.2 : 0.14 },
      }}
      className={`fixed inset-0 z-[100] w-screen min-h-[100svh] h-[100svh] pointer-events-auto overflow-hidden select-none ${
        isNight
          ? 'bg-[linear-gradient(180deg,#0D233A_0%,#14354F_48%,#223A3B_100%)]'
          : 'bg-[linear-gradient(180deg,#EDF7FF_0%,#F1FAF5_48%,#FFF7E2_100%)]'
      }`}
    >
      {/* Accessible Icon-Only Skip Button (Zero Blur, Zero Text Over Scene) */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50">
        <button
          type="button"
          onClick={triggerSkip}
          aria-label="Skip animation"
          title="Skip animation (Esc)"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border shadow-md transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176EAD] cursor-pointer ${
            isNight
              ? 'border-white/25 bg-[#0F2740]/92 text-white hover:border-[#4ADE80]'
              : 'border-[#B8D7F2] bg-white/95 text-[#153A59] hover:border-[#176EAD]'
          }`}
        >
          <SkipForward className="h-4 w-4 text-[#176EAD] dark:text-[#4ADE80]" aria-hidden="true" />
        </button>
      </div>

      {/* Smooth Vertical Top-to-Bottom Radial Light Harmonics (Zero Blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isNight
            ? 'radial-gradient(ellipse at 25% 32%, rgba(56,189,248,0.18) 0%, transparent 56%), radial-gradient(ellipse at 75% 68%, rgba(232,199,122,0.16) 0%, transparent 56%)'
            : 'radial-gradient(ellipse at 25% 30%, rgba(23,110,173,0.14) 0%, transparent 55%), radial-gradient(ellipse at 75% 70%, rgba(232,199,122,0.24) 0%, transparent 55%)',
        }}
      />

      {/* Descending Top-to-Bottom Energy Streams (SVG Geometry, Zero Blur) */}
      <svg
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="combined-ev-ribbon" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="28%" stopColor="#176EAD" stopOpacity="0.82" />
            <stop offset="68%" stopColor="#22C55E" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#4ADE80" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="combined-solar-ribbon" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0" />
            <stop offset="30%" stopColor="#D9A441" stopOpacity="0.84" />
            <stop offset="70%" stopColor="#22C55E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F3D18B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left Vertical EV Energy Spine */}
        <motion.path
          d="M 520 76 C 420 220, 260 320, 280 510 C 300 680, 480 780, 560 910"
          fill="none"
          stroke="url(#combined-ev-ribbon)"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Right Vertical Solar Sunlight Spine */}
        <motion.path
          d="M 680 76 C 780 220, 940 320, 920 510 C 900 680, 720 780, 640 910"
          fill="none"
          stroke="url(#combined-solar-ribbon)"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Central Harmonized Top -> Bottom Axis */}
        <motion.line
          x1="600"
          y1="112"
          x2="600"
          y2="900"
          stroke={isNight ? 'rgba(125,211,252,0.22)' : 'rgba(23,110,173,0.18)'}
          strokeWidth="2"
          strokeDasharray="8 12"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.1, ease: 'easeOut' }}
        />
      </svg>

      {/* Subtle Crisp Top -> Bottom Energy Particles (Zero Blur) */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {DESCENDING_ENERGY_DROPS.map((p, idx) => (
            <motion.span
              key={idx}
              initial={{ left: p.x, top: '-4%', opacity: 0 }}
              animate={{
                top: ['-4%', '52%', '104%'],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 0 2px ${p.color}33`,
              }}
              className="absolute rounded-full"
            />
          ))}
        </div>
      )}

      {/* Combined Vertical Architectural Stage: Top Logo -> Mid EV & Solar Harmony -> Footer Sweep */}
      <div className="relative z-20 mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-between px-4 py-6 sm:px-8 sm:py-8">
        {/* Stage 1: Activated Original Viya Electric Logo at Header Origin */}
        <motion.div
          initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, y: -16, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center pt-1 sm:pt-2 shrink-0"
        >
          {/* Crisp Concentric Energy Activation Rings Around Logo */}
          {!prefersReduced && (
            <>
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.85, opacity: 0.8 }}
                animate={{ scale: 1.35, opacity: 0 }}
                transition={{ duration: 1.25, repeat: Infinity, ease: 'easeOut' }}
                className="pointer-events-none absolute -inset-2.5 rounded-2xl border-2 border-[#22C55E]/55"
              />
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.9, opacity: 0.7 }}
                animate={{ scale: 1.22, opacity: 0 }}
                transition={{ duration: 1.25, delay: 0.45, repeat: Infinity, ease: 'easeOut' }}
                className="pointer-events-none absolute -inset-1.5 rounded-2xl border border-[#D9A441]/65"
              />
            </>
          )}

          <div className="relative h-14 sm:h-16 w-auto rounded-xl bg-white px-4 py-2 border border-[#B8D7F2] shadow-[0_14px_34px_-10px_rgba(23,110,173,0.3)] flex items-center justify-center">
            <img
              src={VIYA_LOGO_SRC}
              alt="Viya Electric Private Limited"
              className="h-full w-auto object-contain block"
            />
          </div>
        </motion.div>

        {/* Stage 2 + 3 + 4: Balanced EV + Solar Dual Showcase Connected Vertically */}
        <div className="grid w-full grid-cols-1 md:grid-cols-2 items-center gap-4 sm:gap-6 lg:gap-10 my-auto py-2">
          {/* EV Visual Showcase (Electric Car + Fast Charging Station, Green & Blue Energy) */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -28, scale: 0.95 }}
            animate={showEv ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -28, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={`relative overflow-hidden rounded-2xl border p-3 sm:p-5 shadow-[0_20px_48px_-14px_rgba(15,87,147,0.28)] ${
              isNight
                ? 'border-[#38BDF8]/35 bg-[#07213B]/92'
                : 'border-[#B8D7F2] bg-[#07213B]'
            }`}
          >
            {/* Top Energy Bar */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#38BDF8] via-[#22C55E] to-[#A3E635]" />

            <svg
              viewBox="0 0 540 240"
              aria-hidden="true"
              className="w-full h-auto max-h-[27svh] md:max-h-[38svh] overflow-visible"
            >
              <defs>
                <linearGradient id="comb-ev-sky" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#041930" />
                  <stop offset="65%" stopColor="#0B4370" />
                  <stop offset="100%" stopColor="#126D63" />
                </linearGradient>
                <linearGradient id="comb-ev-car" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#CFE5F8" />
                  <stop offset="100%" stopColor="#6B94BD" />
                </linearGradient>
              </defs>

              {/* Scene Backdrop */}
              <rect x="0" y="0" width="540" height="240" rx="12" fill="url(#comb-ev-sky)" />
              <rect x="0" y="182" width="540" height="58" rx="4" fill="#041222" />
              <line x1="0" y1="182" x2="540" y2="182" stroke="#38BDF8" strokeWidth="2" />
              <line x1="0" y1="188" x2="540" y2="188" stroke="#4ADE80" strokeWidth="1.5" strokeOpacity="0.65" />

              {/* EV Fast Charging Station (Right) */}
              <g transform="translate(418, 52)">
                <rect x="6" y="122" width="68" height="10" rx="3" fill="#0F172A" />
                <rect x="14" y="8" width="52" height="116" rx="9" fill="#E2E8F0" />
                <rect x="20" y="16" width="40" height="100" rx="6" fill="#0B2036" />
                <rect x="25" y="26" width="30" height="28" rx="4" fill="#04111E" stroke="#4ADE80" strokeWidth="1.2" />
                <rect x="29" y="34" width="22" height="10" rx="2" fill="#22C55E" />
                <rect x="16" y="28" width="2.5" height="72" rx="1" fill="#4ADE80" />
                <rect x="61.5" y="28" width="2.5" height="72" rx="1" fill="#38BDF8" />
                <circle cx="13" cy="64" r="3.5" fill="#4ADE80" />
              </g>

              {/* Connecting Charging Cable With Animated Green Flow */}
              <path
                d="M 431 116 C 414 152, 376 154, 344 132"
                fill="none"
                stroke="#0F172A"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <motion.path
                d="M 431 116 C 414 152, 376 154, 344 132"
                fill="none"
                stroke="#4ADE80"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray="8 12"
                animate={prefersReduced ? undefined : { strokeDashoffset: [20, 0] }}
                transition={{ duration: 0.65, repeat: Infinity, ease: 'linear' }}
              />

              {/* Sleek White Electric Car Sliding Smoothly In From Left */}
              <motion.g
                initial={prefersReduced ? { x: 0 } : { x: -46 }}
                animate={showEv ? { x: 0 } : { x: -46 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              >
                <ellipse cx="215" cy="184" rx="145" ry="7" fill="rgba(74,222,128,0.28)" />
                <path
                  d="M 52 132 Q 62 124 88 122 C 128 96, 174 82, 232 82 C 278 82, 312 96, 342 118 C 374 120, 404 126, 412 140 C 415 152, 410 166, 396 168 L 368 168 A 28 28 0 1 1 314 168 L 154 168 A 28 28 0 1 1 100 168 L 68 168 C 56 166, 48 150, 52 132 Z"
                  fill="url(#comb-ev-car)"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
                {/* Panoramic Windshield */}
                <path
                  d="M 140 116 C 166 94, 198 88, 234 88 C 272 88, 300 96, 324 116 Z"
                  fill="#091D33"
                  stroke="#7DD3FC"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                {/* Illuminated Green Underbody Battery Strip */}
                <line x1="158" y1="164" x2="310" y2="164" stroke="#4ADE80" strokeWidth="3.5" strokeLinecap="round" />
                {/* LED Headlight */}
                <path d="M 388 128 L 408 134 L 392 138 Z" fill="#FFFFFF" />
                {/* Wheels */}
                <g transform="translate(127, 166)">
                  <circle r="24" fill="#0A131F" stroke="#94A3B8" strokeWidth="1.5" />
                  <circle r="13" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
                  <circle r="3" fill="#4ADE80" />
                </g>
                <g transform="translate(341, 166)">
                  <circle r="24" fill="#0A131F" stroke="#94A3B8" strokeWidth="1.5" />
                  <circle r="13" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
                  <circle r="3" fill="#4ADE80" />
                </g>
              </motion.g>
            </svg>
          </motion.div>

          {/* Solar Visual Showcase (Rising Sun, Golden Rays & Open-Land Solar Panels) */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.95 }}
            animate={
              showSolar ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.95 }
            }
            transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-[#E8C77A]/60 bg-[#FFF8E8] p-3 sm:p-5 shadow-[0_20px_48px_-14px_rgba(217,164,65,0.32)]"
          >
            {/* Top Solar Accent Bar */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F3D18B] via-[#D9A441] to-[#22C55E]" />

            <svg
              viewBox="0 0 540 240"
              aria-hidden="true"
              className="w-full h-auto max-h-[27svh] md:max-h-[38svh] overflow-visible"
            >
              <defs>
                <linearGradient id="comb-sol-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#325573" />
                  <stop offset="35%" stopColor="#C49A52" />
                  <stop offset="66%" stopColor="#FFF5DB" />
                  <stop offset="68%" stopColor="#3F4834" />
                  <stop offset="100%" stopColor="#262E23" />
                </linearGradient>
                <linearGradient id="comb-sol-panel" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2A6A98" />
                  <stop offset="60%" stopColor="#143D5D" />
                  <stop offset="100%" stopColor="#0E4E3F" />
                </linearGradient>
                <linearGradient id="comb-sol-ray" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.65" />
                  <stop offset="55%" stopColor="#F3D18B" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#F3D18B" stopOpacity="0" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="540" height="240" rx="12" fill="url(#comb-sol-sky)" />

              {/* Rising Sun */}
              <motion.g
                initial={prefersReduced ? { y: 0 } : { y: 28 }}
                animate={showSolar ? { y: 0 } : { y: 28 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <circle cx="430" cy="64" r="52" fill="rgba(255,248,225,0.42)" />
                <circle cx="430" cy="64" r="24" fill="#FFF8E1" />
                <circle cx="430" cy="64" r="17" fill="#FFFFFF" />
              </motion.g>

              {/* Open Terrain Ridge */}
              <path d="M 0 118 Q 160 102 320 114 T 540 108 L 540 240 L 0 240 Z" fill="#353E2D" />

              {/* Golden Sun Rays */}
              <polygon points="424,58 446,66 250,218 140,218" fill="url(#comb-sol-ray)" />
              <polygon points="434,62 454,70 430,218 320,218" fill="url(#comb-sol-ray)" />

              {/* Large Open-Land Solar Panels (2 Perspective Rows) */}
              {[
                { y: 122, xStart: 130, w: 84, h: 28, gap: 14, skew: -14 },
                { y: 164, xStart: 88, w: 102, h: 38, gap: 18, skew: -18 },
              ].map((row, rIdx) =>
                [0, 1, 2, 3].map((cIdx) => {
                  const px = row.xStart + cIdx * (row.w + row.gap);
                  const pts = `${px},${row.y} ${px + row.w},${row.y} ${px + row.w + row.skew},${
                    row.y + row.h
                  } ${px + row.skew},${row.y + row.h}`;
                  return (
                    <g key={`${rIdx}-${cIdx}`}>
                      <rect
                        x={px + row.w * 0.45}
                        y={row.y + row.h * 0.6}
                        width="4"
                        height={row.h * 0.6}
                        fill="#64748B"
                      />
                      <polygon
                        points={pts}
                        fill="url(#comb-sol-panel)"
                        stroke="#F3D18B"
                        strokeWidth="1.4"
                      />
                      <line
                        x1={px + row.w * 0.5}
                        y1={row.y}
                        x2={px + row.w * 0.5 + row.skew}
                        y2={row.y + row.h}
                        stroke="rgba(255,255,255,0.28)"
                        strokeWidth="0.9"
                      />
                      <line
                        x1={px + row.w + row.skew}
                        y1={row.y + row.h - 2}
                        x2={px + row.skew}
                        y2={row.y + row.h - 2}
                        stroke="#4ADE80"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })
              )}

              {/* Flowing Green Energy Conduit Connecting Panels -> Left */}
              <motion.path
                d="M 480 202 L 106 202 L 42 184"
                fill="none"
                stroke="#4ADE80"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="10 14"
                animate={prefersReduced ? undefined : { strokeDashoffset: [24, 0] }}
                transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          </motion.div>
        </div>

        {/* Bottom Vertical Anchor Wave Linking Into Footer Area (Zero Text, Zero Blur) */}
        <motion.div
          initial={prefersReduced ? { scaleX: 1, opacity: 1 } : { scaleX: 0.2, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-1.5 w-48 sm:w-72 rounded-full bg-gradient-to-r from-[#176EAD] via-[#22C55E] to-[#E8C77A] shrink-0"
        />
      </div>
    </motion.div>
  );
}
