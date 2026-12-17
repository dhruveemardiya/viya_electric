import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { CinematicEntranceProps } from './EvCinematicEntrance';
import { useTheme } from '../../context/ThemeContext';

const SOLAR_DURATION_MS = 3750;
const SOLAR_NAVIGATE_AT_MS = 3380;

// Desktop widescreen solar panel rows spanning Right -> Center across open land
const DESKTOP_ROW_SPECS = [
  { id: 'd-row-1', y: 214, xStart: 635, count: 5, w: 104, h: 34, gap: 14, skew: -16, delayOffset: 0.0 },
  { id: 'd-row-2', y: 266, xStart: 580, count: 5, w: 118, h: 44, gap: 16, skew: -20, delayOffset: 0.16 },
  { id: 'd-row-3', y: 332, xStart: 540, count: 5, w: 132, h: 58, gap: 18, skew: -24, delayOffset: 0.32 },
  { id: 'd-row-4', y: 414, xStart: 515, count: 4, w: 160, h: 74, gap: 22, skew: -28, delayOffset: 0.48 },
];

// Portrait mobile prominent solar panel rows (massive, crisp, uncropped on narrow screens)
const MOBILE_ROW_SPECS = [
  { id: 'm-row-1', y: 186, xStart: 160, count: 4, w: 106, h: 42, gap: 14, skew: -16, delayOffset: 0.0 },
  { id: 'm-row-2', y: 248, xStart: 116, count: 4, w: 120, h: 54, gap: 16, skew: -20, delayOffset: 0.18 },
  { id: 'm-row-3', y: 324, xStart: 84, count: 4, w: 134, h: 68, gap: 18, skew: -24, delayOffset: 0.36 },
];

// Desktop Collector Cables (Solar Panels -> Inverter Right -> Left)
const DESKTOP_COLLECTOR_PATHS = [
  'M 1185 250 L 620 250 L 490 388 L 468 388',
  'M 1212 312 L 568 312 L 490 398 L 468 398',
  'M 1222 392 L 532 392 L 490 408 L 468 408',
  'M 1170 490 L 508 490 L 490 418 L 468 418',
];

// Desktop Equipment Flow: Inverter -> Battery Storage -> Power Distribution Unit -> Grid Lines (Right -> Left)
const DESKTOP_INV_TO_BESS = ['M 374 402 L 340 402', 'M 374 416 L 340 416'];
const DESKTOP_BESS_TO_PDU = ['M 234 402 L 204 402', 'M 234 416 L 204 416'];
const DESKTOP_PDU_TO_GRID = [
  'M 134 396 L 106 396 L 78 274 L -24 256',
  'M 134 410 L 106 410 L 78 304 L -24 286',
];

// Portrait Mobile Flow: Solar Panels -> Lower Equipment Pad (Right -> Left)
const MOBILE_COLLECTOR_PATHS = [
  'M 605 232 L 636 232 L 636 476 L 570 476',
  'M 615 306 L 620 306 L 620 488 L 570 488',
  'M 622 396 L 602 396 L 602 500 L 570 500',
];
const MOBILE_INV_TO_BESS = ['M 456 490 L 392 490'];
const MOBILE_BESS_TO_PDU = ['M 268 490 L 210 490'];
const MOBILE_PDU_TO_GRID = [
  'M 132 484 L 96 484 L 68 414 L -16 402',
  'M 132 496 L 96 496 L 68 438 L -16 426',
];

const DESKTOP_SUN_RAYS = [
  { x1: 1035, y1: 104, x2: 430, y2: 530, width: 150, delay: 0.35, opacity: 0.18 },
  { x1: 1048, y1: 110, x2: 660, y2: 540, width: 180, delay: 0.45, opacity: 0.22 },
  { x1: 1060, y1: 116, x2: 880, y2: 545, width: 165, delay: 0.55, opacity: 0.2 },
  { x1: 1072, y1: 122, x2: 1110, y2: 540, width: 135, delay: 0.65, opacity: 0.16 },
];

const MOBILE_SUN_RAYS = [
  { x1: 560, y1: 90, x2: 60, y2: 440, width: 125, delay: 0.35, opacity: 0.2 },
  { x1: 572, y1: 96, x2: 260, y2: 445, width: 150, delay: 0.48, opacity: 0.24 },
  { x1: 584, y1: 102, x2: 470, y2: 445, width: 130, delay: 0.6, opacity: 0.2 },
];

const SUN_MOTES = [
  { cx: '82%', cy: '28%', size: 4, delay: 0.2, color: '#FFFDF5' },
  { cx: '72%', cy: '36%', size: 4.5, delay: 0.45, color: '#F3D18B' },
  { cx: '63%', cy: '32%', size: 3.5, delay: 0.65, color: '#FFE4A3' },
  { cx: '54%', cy: '42%', size: 4, delay: 0.85, color: '#F3D18B' },
  { cx: '88%', cy: '44%', size: 3.5, delay: 0.5, color: '#FFF3D9' },
];

function SolarEquipmentStation({
  invX,
  invY,
  bessX,
  bessY,
  pduX,
  pduY,
  pylonX,
  pylonBaseY,
  pylonTopY,
  showInverterActive,
  showStorageActive,
  storageLevel,
  showDistributionActive,
  reducedMotion,
}: {
  invX: number;
  invY: number;
  bessX: number;
  bessY: number;
  pduX: number;
  pduY: number;
  pylonX: number;
  pylonBaseY: number;
  pylonTopY: number;
  showInverterActive: boolean;
  showStorageActive: boolean;
  storageLevel: number;
  showDistributionActive: boolean;
  reducedMotion: boolean;
}) {
  return (
    <>
      {/* 1. Central Solar Inverter Station (Pure Visual Sine-Wave & Status Indicators, Zero Text) */}
      <g transform={`translate(${invX}, ${invY})`}>
        <polygon points="-6,96 98,96 106,108 -14,108" fill="#334155" />
        <rect x="-8" y="92" width="108" height="6" rx="2" fill="#475569" />

        <rect
          x="2"
          y="6"
          width="88"
          height="86"
          rx="5"
          fill="url(#solar-inv-chassis)"
          stroke="#FFFDF5"
          strokeOpacity="0.82"
          strokeWidth="1.4"
        />
        <polygon points="-2,6 94,6 88,0 4,0" fill="#64748B" />
        <rect x="10" y="14" width="72" height="70" rx="3" fill="#0F1F2E" />

        {/* Illuminated AC Conversion Display Window */}
        <rect
          x="16"
          y="20"
          width="60"
          height="32"
          rx="3"
          fill="#05131E"
          stroke={showInverterActive ? '#4ADE80' : '#475569'}
          strokeWidth="1.3"
        />
        <path
          d="M 22 36 Q 29 25 36 36 T 50 36 T 64 36"
          fill="none"
          stroke={showInverterActive ? '#4ADE80' : '#475569'}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {showInverterActive && !reducedMotion && (
          <motion.circle
            r="2.8"
            fill="#FEF08A"
            animate={{
              cx: [22, 36, 50, 64, 22],
              cy: [36, 30.5, 36, 41.5, 36],
            }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* Phase Indicator Lamps */}
        <circle cx="28" cy="46" r="2.2" fill={showInverterActive ? '#FACC15' : '#334155'} />
        <circle cx="46" cy="46" r="2.2" fill={showInverterActive ? '#4ADE80' : '#334155'} />
        <circle cx="64" cy="46" r="2.2" fill={showInverterActive ? '#4ADE80' : '#334155'} />

        {/* Cooling Louvers */}
        <g stroke="#334155" strokeWidth="2" strokeLinecap="round">
          <line x1="18" y1="62" x2="74" y2="62" />
          <line x1="18" y1="69" x2="74" y2="69" />
          <line x1="18" y1="76" x2="74" y2="76" />
        </g>

        <rect
          x="16"
          y="10"
          width="60"
          height="3"
          rx="1.5"
          fill={showInverterActive ? '#4ADE80' : '#475569'}
        />
      </g>

      {/* 2. Modern Battery Energy Storage System (Pure Visual Progressive Bars, Zero Text) */}
      <g transform={`translate(${bessX}, ${bessY})`}>
        <polygon points="-6,96 106,96 114,108 -14,108" fill="#334155" />
        <rect x="-8" y="92" width="116" height="6" rx="2" fill="#475569" />

        <rect
          x="2"
          y="4"
          width="96"
          height="88"
          rx="6"
          fill="url(#solar-bess-shell)"
          stroke="#FFF8E8"
          strokeWidth="1.4"
        />
        <rect x="2" y="4" width="96" height="10" rx="4" fill="#1E293B" />
        <line x1="50" y1="14" x2="50" y2="92" stroke="#94A3B8" strokeWidth="1" />

        {/* Illuminated Battery Storage Gauge Panel */}
        <rect
          x="14"
          y="22"
          width="72"
          height="58"
          rx="4"
          fill="#071826"
          stroke={showStorageActive ? '#4ADE80' : '#475569'}
          strokeWidth="1.3"
        />

        {/* 4 Progressive Vertical Battery Cells Filling Upward */}
        {[0, 1, 2, 3].map((cellIdx) => {
          const threshold = (cellIdx + 1) * 25;
          const active = showStorageActive && storageLevel >= threshold - 18;
          const barX = 22 + cellIdx * 15;
          const barHeight = active
            ? Math.max(4, Math.round((Math.min(storageLevel, threshold) / threshold) * 38))
            : 4;
          return (
            <g key={cellIdx}>
              <rect x={barX} y="30" width="10" height="40" rx="2" fill="#0F2638" />
              <rect
                x={barX + 1}
                y={31 + (38 - barHeight)}
                width="8"
                height={barHeight}
                rx="1.5"
                fill={active ? '#4ADE80' : '#334155'}
              />
            </g>
          );
        })}

        <rect
          x="22"
          y="74"
          width="56"
          height="2.5"
          rx="1"
          fill={showStorageActive && storageLevel >= 95 ? '#4ADE80' : '#334155'}
        />
      </g>

      {/* 3. Power Distribution Unit (Pure Visual Bus Indicators, Zero Text) */}
      <g transform={`translate(${pduX}, ${pduY})`}>
        <rect x="0" y="92" width="70" height="7" rx="2" fill="#475569" />
        <rect
          x="5"
          y="36"
          width="60"
          height="56"
          rx="4"
          fill="#1E293B"
          stroke="#94A3B8"
          strokeWidth="1.3"
        />
        <g stroke="#0F172A" strokeWidth="2.5">
          <line x1="14" y1="44" x2="14" y2="84" />
          <line x1="22" y1="44" x2="22" y2="84" />
          <line x1="30" y1="44" x2="30" y2="84" />
          <line x1="38" y1="44" x2="38" y2="84" />
          <line x1="46" y1="44" x2="46" y2="84" />
          <line x1="54" y1="44" x2="54" y2="84" />
        </g>
        <rect x="17" y="18" width="7" height="18" rx="2" fill="#CBD5E1" />
        <rect x="44" y="18" width="7" height="18" rx="2" fill="#CBD5E1" />
        <circle cx="20.5" cy="16" r="3.5" fill={showDistributionActive ? '#4ADE80' : '#94A3B8'} />
        <circle cx="47.5" cy="16" r="3.5" fill={showDistributionActive ? '#4ADE80' : '#94A3B8'} />
        {/* Visual Switchgear Bus Indicator */}
        <rect
          x="20"
          y="58"
          width="28"
          height="10"
          rx="2"
          fill="#07131E"
          stroke={showDistributionActive ? '#4ADE80' : '#475569'}
          strokeWidth="1"
        />
        <circle cx="27" cy="63" r="2" fill={showDistributionActive ? '#4ADE80' : '#475569'} />
        <circle cx="34" cy="63" r="2" fill={showDistributionActive ? '#4ADE80' : '#475569'} />
        <circle cx="41" cy="63" r="2" fill={showDistributionActive ? '#FACC15' : '#475569'} />
      </g>

      {/* 4. Lattice Utility Power Distribution Pylon */}
      <g stroke="#64748B" strokeWidth="2.4" fill="none">
        <line x1={pylonX - 16} y1={pylonBaseY} x2={pylonX - 4} y2={pylonTopY} />
        <line x1={pylonX + 16} y1={pylonBaseY} x2={pylonX + 4} y2={pylonTopY} />
        <line x1={pylonX - 4} y1={pylonTopY} x2={pylonX + 4} y2={pylonTopY} />
        <line
          x1={pylonX - 36}
          y1={pylonTopY + 26}
          x2={pylonX + 36}
          y2={pylonTopY + 26}
          strokeWidth="3"
        />
        <line
          x1={pylonX - 30}
          y1={pylonTopY + 54}
          x2={pylonX + 30}
          y2={pylonTopY + 54}
          strokeWidth="2.8"
        />
        <line
          x1={pylonX - 13}
          y1={pylonBaseY - 35}
          x2={pylonX + 11}
          y2={pylonBaseY - 75}
          strokeWidth="1.4"
        />
        <line
          x1={pylonX + 13}
          y1={pylonBaseY - 35}
          x2={pylonX - 11}
          y2={pylonBaseY - 75}
          strokeWidth="1.4"
        />
        <line
          x1={pylonX - 10}
          y1={pylonBaseY - 75}
          x2={pylonX + 8}
          y2={pylonBaseY - 120}
          strokeWidth="1.4"
        />
        <line
          x1={pylonX + 10}
          y1={pylonBaseY - 75}
          x2={pylonX - 8}
          y2={pylonBaseY - 120}
          strokeWidth="1.4"
        />
      </g>
    </>
  );
}

function EnergyPathList({
  paths,
  active,
  baseDelay,
  reducedMotion,
  keyPrefix,
}: {
  paths: string[];
  active: boolean;
  baseDelay: number;
  reducedMotion: boolean;
  keyPrefix: string;
}) {
  return (
    <>
      {paths.map((d, idx) => (
        <g key={`${keyPrefix}-${idx}`}>
          <path d={d} fill="none" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
          {active && (
            <>
              <motion.path
                d={d}
                fill="none"
                stroke="#22C55E"
                strokeOpacity="0.28"
                strokeWidth="9"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: baseDelay + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <motion.path
                d={d}
                fill="none"
                stroke="url(#solar-dc-green)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.96 }}
                transition={{
                  duration: 0.55,
                  delay: baseDelay + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              {!reducedMotion && (
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#ECFDF5"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="8 22"
                  animate={{ strokeDashoffset: [30, 0] }}
                  transition={{
                    duration: 0.55,
                    delay: baseDelay + idx * 0.06,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              )}
            </>
          )}
        </g>
      ))}
    </>
  );
}

export default function SolarCinematicEntrance({
  onNavigateReady,
  onComplete,
}: CinematicEntranceProps) {
  const { isNight } = useTheme();
  const prefersReduced = !!useReducedMotion();

  const onNavigateReadyRef = useRef(onNavigateReady);
  onNavigateReadyRef.current = onNavigateReady;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finishedRef = useRef(false);
  const navigatedRef = useRef(false);
  const [skipping, setSkipping] = useState(false);
  const [revealExit, setRevealExit] = useState(false);
  const [isPortraitMobile, setIsPortraitMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  const [energyStage, setEnergyStage] = useState<
    'sunrise' | 'activate' | 'generate' | 'storage' | 'complete'
  >(prefersReduced ? 'complete' : 'sunrise');
  const [storageLevel, setStorageLevel] = useState(prefersReduced ? 100 : 24);

  useLayoutEffect(() => {
    const checkViewport = () => {
      setIsPortraitMobile(window.innerWidth < 640);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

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
      setEnergyStage('complete');
      setStorageLevel(100);
      if (!navigatedRef.current) {
        navigatedRef.current = true;
        onNavigateReadyRef.current();
      }
      const t = window.setTimeout(() => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          onCompleteRef.current();
        }
      }, 280);
      return () => window.clearTimeout(t);
    }

    const timers: number[] = [];
    let rafId = 0;

    // 1. Faster Sunrise & Panel Activation Right -> Left (0.58s)
    timers.push(window.setTimeout(() => setEnergyStage('activate'), 580));

    // 2. Electricity flows from panels -> Inverter (1.18s)
    timers.push(window.setTimeout(() => setEnergyStage('generate'), 1180));

    // 3. Energy converted -> Battery Storage fills -> Grid Distribution (1.72s -> 2.57s)
    timers.push(
      window.setTimeout(() => {
        setEnergyStage('storage');
        const start = performance.now();
        const dur = 850;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 2.2);
          setStorageLevel(Math.round(24 + eased * 76));
          if (t < 1 && !finishedRef.current) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setStorageLevel(100);
          }
        };
        rafId = window.requestAnimationFrame(tick);
      }, 1720)
    );

    // 4. Complete Luminous Solar Vista Hold (2.62s -> 3.38s)
    timers.push(window.setTimeout(() => setEnergyStage('complete'), 2620));

    // 5. Sharp Right-to-Left reveal onto /solar/
    timers.push(
      window.setTimeout(() => {
        if (!navigatedRef.current && !finishedRef.current) {
          navigatedRef.current = true;
          onNavigateReadyRef.current();
        }
        setRevealExit(true);
      }, SOLAR_NAVIGATE_AT_MS)
    );

    timers.push(
      window.setTimeout(() => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          onCompleteRef.current();
        }
      }, SOLAR_DURATION_MS)
    );

    return () => {
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReduced]);

  const showPanelsLit = energyStage !== 'sunrise';
  const showCollectorFlow =
    energyStage === 'generate' || energyStage === 'storage' || energyStage === 'complete';
  const showStorageAndGrid = energyStage === 'storage' || energyStage === 'complete';

  const rowSpecs = isPortraitMobile ? MOBILE_ROW_SPECS : DESKTOP_ROW_SPECS;
  const sunRays = isPortraitMobile ? MOBILE_SUN_RAYS : DESKTOP_SUN_RAYS;
  const collectorPaths = isPortraitMobile ? MOBILE_COLLECTOR_PATHS : DESKTOP_COLLECTOR_PATHS;
  const invToBess = isPortraitMobile ? MOBILE_INV_TO_BESS : DESKTOP_INV_TO_BESS;
  const bessToPdu = isPortraitMobile ? MOBILE_BESS_TO_PDU : DESKTOP_BESS_TO_PDU;
  const pduToGrid = isPortraitMobile ? MOBILE_PDU_TO_GRID : DESKTOP_PDU_TO_GRID;

  return (
    <motion.div
      key="viya-solar-cinematic-entrance"
      role="dialog"
      aria-modal="true"
      aria-label="Solar energy generation sequence"
      initial={prefersReduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0 100%)', opacity: 1 }}
      animate={
        skipping
          ? { opacity: 0, clipPath: 'inset(0 0 0 0%)' }
          : revealExit
            ? { clipPath: 'inset(0 100% 0 0%)', opacity: 1 }
            : { clipPath: 'inset(0 0 0 0%)', opacity: 1 }
      }
      exit={{ opacity: 0 }}
      transition={{
        clipPath: { duration: revealExit ? 0.38 : 0.32, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: skipping ? 0.2 : 0.14 },
      }}
      className={`fixed inset-0 z-[100] w-screen min-h-[100svh] h-[100svh] pointer-events-auto overflow-hidden select-none ${
        isNight ? 'bg-[#1D2D3D]' : 'bg-[#FFF8E8]'
      }`}
    >
      {/* Right-to-Left Camera Tracking Rig */}
      <motion.div
        initial={prefersReduced ? undefined : { x: '2%', scale: 1.03 }}
        animate={prefersReduced ? undefined : { x: '-1.2%', scale: 1 }}
        transition={{ duration: 3.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full will-change-transform"
      >
        {/* Warm Morning Cream & Golden Sunlight Sky Dome */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isNight
              ? 'bg-[linear-gradient(180deg,#1B3146_0%,#2C485C_22%,#6E5F42_42%,#A88246_58%,#D9B46B_71%,#394433_73%,#273123_100%)]'
              : 'bg-[linear-gradient(180deg,#8DB6C8_0%,#DFC88E_24%,#F5DB9A_44%,#FFF1C9_60%,#FFF8E8_72%,#687856_73%,#4B5B40_100%)]'
          }`}
        />

        {/* Smooth Multi-Stop Sunrise Radial Glow on Upper-Right Horizon (Zero Blur) */}
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? { opacity: 0.92 } : { opacity: 0.3, y: '14%', scale: 0.9 }}
          animate={{ opacity: 0.95, y: '0%', scale: 1.05 }}
          transition={{ duration: 1.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute right-[2%] sm:right-[8%] top-[16%] h-[48svh] w-[48svh] rounded-full bg-[radial-gradient(circle,rgba(255,253,244,0.82)_0%,rgba(243,209,139,0.48)_34%,rgba(217,164,65,0.18)_62%,transparent_78%)]"
        />

        {/* Rolling Open Plains Horizons */}
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[26%] h-[42%] w-full"
        >
          <defs>
            <linearGradient id="solar-far-ridge" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isNight ? '#9D7D4B' : '#D9BC7A'} stopOpacity="0.65" />
              <stop offset="100%" stopColor={isNight ? '#3B4942' : '#6A7A5E'} stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="solar-mid-plain" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isNight ? '#6D6143' : '#8C8558'} />
              <stop offset="55%" stopColor={isNight ? '#424736' : '#5C6848'} />
              <stop offset="100%" stopColor={isNight ? '#2B3529' : '#435138'} />
            </linearGradient>
          </defs>
          <path
            d="M 0 185 Q 260 142 540 172 T 1040 138 Q 1260 118 1440 152 L 1440 420 L 0 420 Z"
            fill="url(#solar-far-ridge)"
          />
          <path
            d="M 0 232 Q 350 202 740 222 T 1440 206 L 1440 420 L 0 420 Z"
            fill="url(#solar-mid-plain)"
          />
        </svg>

        {/* Continuous Open Earth Ground */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-[52%] bottom-0 ${
            isNight
              ? 'bg-[linear-gradient(180deg,#394030_0%,#2B3326_42%,#20281F_100%)]'
              : 'bg-[linear-gradient(180deg,#5A6949_0%,#46553B_42%,#36442E_100%)]'
          }`}
        />

        {/* Crisp Golden Sunlight Motes Traveling Right -> Left (Zero Blur) */}
        {!prefersReduced && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {SUN_MOTES.map((m, i) => (
              <motion.span
                key={i}
                animate={{
                  x: ['0px', '-38px', '-74px'],
                  y: ['0px', '16px', '28px'],
                  opacity: [0, 0.85, 0],
                }}
                transition={{
                  duration: 2.0,
                  delay: m.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                style={{
                  left: m.cx,
                  top: m.cy,
                  width: m.size,
                  height: m.size,
                  backgroundColor: m.color,
                  boxShadow: `0 0 0 2px ${m.color}33`,
                }}
                className="absolute rounded-full"
              />
            ))}
          </div>
        )}

        {/* Expansive Open-Land Solar Farm + Cables + Inverter + Battery Storage + Grid */}
        <svg
          viewBox={isPortraitMobile ? '0 0 680 640' : '0 0 1280 580'}
          preserveAspectRatio="xMidYMax meet"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[84svh] sm:h-[88svh] w-full overflow-visible"
        >
          <defs>
            <radialGradient id="solar-sun-orb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDF5" />
              <stop offset="32%" stopColor="#FFE8A3" />
              <stop offset="68%" stopColor="#E8A938" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="solar-ray-beam" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFDF4" stopOpacity="0.58" />
              <stop offset="48%" stopColor="#F3D18B" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#F3D18B" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="solar-panel-surface" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1B3958" />
              <stop offset="50%" stopColor="#0E253D" />
              <stop offset="100%" stopColor="#071525" />
            </linearGradient>

            <linearGradient id="solar-panel-lit" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2F72A2" />
              <stop offset="48%" stopColor="#174667" />
              <stop offset="100%" stopColor="#0E5645" />
            </linearGradient>

            <linearGradient id="solar-panel-glint" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF8E8" stopOpacity="0.48" />
              <stop offset="45%" stopColor="#F3D18B" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F3D18B" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="solar-dc-green" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="55%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#A7F3D0" />
            </linearGradient>

            <linearGradient id="solar-inv-chassis" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="65%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>

            <linearGradient id="solar-bess-shell" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFDF7" />
              <stop offset="65%" stopColor="#E6DEC8" />
              <stop offset="100%" stopColor="#B8B09C" />
            </linearGradient>
          </defs>

          {/* Rising Golden Sun Behind Right Horizon */}
          <motion.g
            initial={prefersReduced ? { y: 0, opacity: 1 } : { y: 88, opacity: 0.4 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <circle
              cx={isPortraitMobile ? 566 : 1045}
              cy={isPortraitMobile ? 96 : 114}
              r={isPortraitMobile ? 84 : 118}
              fill="url(#solar-sun-orb)"
              opacity="0.6"
            />
            <circle
              cx={isPortraitMobile ? 566 : 1045}
              cy={isPortraitMobile ? 96 : 114}
              r={isPortraitMobile ? 34 : 46}
              fill="#FFF8E1"
            />
            <circle
              cx={isPortraitMobile ? 566 : 1045}
              cy={isPortraitMobile ? 96 : 114}
              r={isPortraitMobile ? 25 : 34}
              fill="#FFFFFF"
              opacity="0.96"
            />
          </motion.g>

          {/* Open Horizon Mask */}
          {isPortraitMobile ? (
            <>
              <path d="M -40 160 Q 200 148 440 158 T 720 152 L 720 640 L -40 640 Z" fill="#31372B" />
              <path d="M -40 172 Q 240 162 480 170 T 720 166 L 720 640 L -40 640 Z" fill="#252C22" />
            </>
          ) : (
            <>
              <path d="M -60 196 Q 360 182 760 192 T 1340 186 L 1340 580 L -60 580 Z" fill="#32382B" />
              <path d="M -60 208 Q 420 196 860 206 T 1340 200 L 1340 580 L -60 580 Z" fill="#252B22" />
            </>
          )}

          {/* Crisp Sun Rays Falling Onto Solar Panels */}
          {!prefersReduced &&
            sunRays.map((ray, idx) => (
              <motion.polygon
                key={idx}
                points={`${ray.x1},${ray.y1} ${ray.x1 + 36},${ray.y1 + 12} ${ray.x2 + ray.width},${ray.y2} ${ray.x2},${ray.y2}`}
                fill="url(#solar-ray-beam)"
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: [0, ray.opacity, ray.opacity * 0.8], x: [32, 0, -12] }}
                transition={{
                  duration: 1.35,
                  delay: ray.delay,
                  times: [0, 0.55, 1],
                  ease: 'easeOut',
                }}
              />
            ))}

          {/* Prominent Ground-Mounted Solar Arrays Across Open Land */}
          {rowSpecs.map((row) => (
            <g key={row.id}>
              <polygon
                points={`${row.xStart + 8},${row.y + row.h + 14} ${
                  row.xStart + row.count * (row.w + row.gap) + 6
                },${row.y + row.h + 14} ${
                  row.xStart + row.count * (row.w + row.gap) - 18
                },${row.y + row.h + 26} ${row.xStart - 18},${row.y + row.h + 26}`}
                fill="rgba(7, 11, 9, 0.45)"
              />

              {Array.from({ length: row.count + 1 }).map((_, pIdx) => {
                const px = row.xStart + pIdx * (row.w + row.gap) - row.gap / 2;
                return (
                  <rect
                    key={pIdx}
                    x={px}
                    y={row.y + row.h * 0.52}
                    width="4.5"
                    height={row.h * 0.7}
                    fill="#64748B"
                  />
                );
              })}

              {Array.from({ length: row.count }).map((_, cIdx) => {
                const reverseIdx = row.count - 1 - cIdx;
                const px = row.xStart + cIdx * (row.w + row.gap);
                const panelDelay = row.delayOffset + reverseIdx * 0.055;
                const skewOffset = row.skew;

                const polyPoints = `${px},${row.y} ${px + row.w},${row.y} ${
                  px + row.w + skewOffset
                },${row.y + row.h} ${px + skewOffset},${row.y + row.h}`;

                const glintPoints = `${px + row.w * 0.42},${row.y + 1.5} ${px + row.w - 1.5},${row.y + 1.5} ${
                  px + row.w + skewOffset * 0.55
                },${row.y + row.h * 0.55} ${px + row.w * 0.25 + skewOffset * 0.55},${row.y + row.h * 0.55}`;

                return (
                  <g key={cIdx}>
                    <polygon
                      points={polyPoints}
                      fill="url(#solar-panel-surface)"
                      stroke="#CBD5E1"
                      strokeWidth="1.6"
                    />

                    <motion.polygon
                      points={polyPoints}
                      fill="url(#solar-panel-lit)"
                      stroke={showPanelsLit ? '#F3D18B' : '#CBD5E1'}
                      strokeWidth="1.6"
                      initial={{ opacity: prefersReduced ? 1 : 0 }}
                      animate={{ opacity: showPanelsLit ? 1 : 0 }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.36,
                        delay: prefersReduced ? 0 : panelDelay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />

                    {showPanelsLit && (
                      <motion.polygon
                        points={glintPoints}
                        fill="url(#solar-panel-glint)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.36, delay: prefersReduced ? 0 : panelDelay }}
                      />
                    )}

                    <g stroke="rgba(241,245,249,0.28)" strokeWidth="0.9">
                      <line
                        x1={px + row.w * 0.25}
                        y1={row.y}
                        x2={px + row.w * 0.25 + skewOffset}
                        y2={row.y + row.h}
                      />
                      <line
                        x1={px + row.w * 0.5}
                        y1={row.y}
                        x2={px + row.w * 0.5 + skewOffset}
                        y2={row.y + row.h}
                      />
                      <line
                        x1={px + row.w * 0.75}
                        y1={row.y}
                        x2={px + row.w * 0.75 + skewOffset}
                        y2={row.y + row.h}
                      />
                      <line
                        x1={px + skewOffset * 0.5}
                        y1={row.y + row.h * 0.5}
                        x2={px + row.w + skewOffset * 0.5}
                        y2={row.y + row.h * 0.5}
                      />
                    </g>

                    {showCollectorFlow && (
                      <motion.line
                        x1={px + row.w + skewOffset}
                        y1={row.y + row.h - 2.5}
                        x2={px + skewOffset}
                        y2={row.y + row.h - 2.5}
                        stroke="#4ADE80"
                        strokeWidth="2.4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0.45, 1, 0.55] }}
                        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}
                  </g>
                );
              })}
            </g>
          ))}

          {/* Energy Conduits Right -> Left */}
          {[
            { paths: collectorPaths, active: showCollectorFlow, delay: 0, prefix: 'col' },
            { paths: invToBess, active: showStorageAndGrid, delay: 0.04, prefix: 'inv' },
            { paths: bessToPdu, active: showStorageAndGrid, delay: 0.25, prefix: 'bess' },
            { paths: pduToGrid, active: showStorageAndGrid, delay: 0.42, prefix: 'grid' },
          ].map((group) =>
            group.paths.map((d, idx) => (
              <g key={`${group.prefix}-${idx}`}>
                <path d={d} fill="none" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
                {group.active && (
                  <>
                    <motion.path
                      d={d}
                      fill="none"
                      stroke="#22C55E"
                      strokeOpacity="0.28"
                      strokeWidth="9"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{
                        duration: 0.52,
                        delay: group.delay + idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                    <motion.path
                      d={d}
                      fill="none"
                      stroke="url(#solar-dc-green)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.96 }}
                      transition={{
                        duration: 0.52,
                        delay: group.delay + idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                    {!prefersReduced && (
                      <motion.path
                        d={d}
                        fill="none"
                        stroke="#ECFDF5"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeDasharray="8 22"
                        animate={{ strokeDashoffset: [30, 0] }}
                        transition={{
                          duration: 0.5,
                          delay: group.delay + idx * 0.05,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />
                    )}
                  </>
                )}
              </g>
            ))
          )}

          {/* Inverter -> Battery Storage -> Power Distribution -> Grid Pylon */}
          {isPortraitMobile ? (
            <SolarEquipmentStation
              invX={466}
              invY={446}
              bessX={276}
              bessY={446}
              pduX={138}
              pduY={446}
              pylonX={68}
              pylonBaseY={548}
              pylonTopY={388}
              showInverterActive={showCollectorFlow}
              showStorageActive={showStorageAndGrid}
              storageLevel={storageLevel}
              showDistributionActive={showStorageAndGrid}
              reducedMotion={prefersReduced}
            />
          ) : (
            <SolarEquipmentStation
              invX={374}
              invY={356}
              bessX={236}
              bessY={356}
              pduX={134}
              pduY={356}
              pylonX={78}
              pylonBaseY={460}
              pylonTopY={248}
              showInverterActive={showCollectorFlow}
              showStorageActive={showStorageAndGrid}
              storageLevel={storageLevel}
              showDistributionActive={showStorageAndGrid}
              reducedMotion={prefersReduced}
            />
          )}
        </svg>
      </motion.div>
    </motion.div>
  );
}
