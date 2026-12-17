import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  type MotionValue,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import {
  AlertTriangle,
  BatteryCharging,
  CheckCircle2,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export interface CinematicEntranceProps {
  onNavigateReady: () => void;
  onComplete: () => void;
}

const EV_DURATION_MS = 3650;
const EV_NAVIGATE_AT_MS = 3300;

const SKYLINE_BUILDINGS = [
  { x: 40, y: 196, w: 40, h: 124 },
  { x: 96, y: 162, w: 48, h: 158 },
  { x: 164, y: 132, w: 54, h: 188 },
  { x: 238, y: 170, w: 44, h: 150 },
  { x: 298, y: 108, w: 60, h: 212, spire: true },
  { x: 378, y: 146, w: 50, h: 174 },
  { x: 448, y: 118, w: 62, h: 202 },
  { x: 528, y: 154, w: 48, h: 166 },
  { x: 596, y: 94, w: 66, h: 226, spire: true },
  { x: 682, y: 136, w: 56, h: 184 },
  { x: 758, y: 114, w: 62, h: 206 },
  { x: 840, y: 150, w: 52, h: 170 },
];

const ENERGY_SPARKS = [
  { id: 'sp1', x: '22%', y: '56%', size: 4, delay: 0.1, color: '#84CC16' },
  { id: 'sp2', x: '36%', y: '59%', size: 4.5, delay: 0.28, color: '#4ADE80' },
  { id: 'sp3', x: '48%', y: '53%', size: 3.5, delay: 0.16, color: '#7DD3FC' },
  { id: 'sp4', x: '60%', y: '57%', size: 4.5, delay: 0.4, color: '#22C55E' },
  { id: 'sp5', x: '71%', y: '51%', size: 4, delay: 0.2, color: '#A3E635' },
  { id: 'sp6', x: '81%', y: '58%', size: 3.5, delay: 0.48, color: '#38BDF8' },
  { id: 'sp7', x: '54%', y: '62%', size: 4.5, delay: 0.34, color: '#4ADE80' },
];

function getBatteryColorScheme(percent: number, phase: string) {
  if (phase === 'charged' || phase === 'disconnect' || phase === 'depart' || percent >= 100) {
    return {
      fillStart: '#16A34A',
      fillEnd: '#4ADE80',
      textClass: 'text-[#4ADE80]',
    };
  }
  if (percent < 32) {
    return {
      fillStart: '#DC2626',
      fillEnd: '#F97316',
      textClass: 'text-[#FB923C]',
    };
  }
  if (percent < 62) {
    return {
      fillStart: '#EA580C',
      fillEnd: '#A3E635',
      textClass: 'text-[#BEF264]',
    };
  }
  return {
    fillStart: '#22C55E',
    fillEnd: '#84CC16',
    textClass: 'text-[#4ADE80]',
  };
}

function BatteryPackGraphic({
  percent,
  phase,
  reducedMotion,
  pctTextRef,
  batFillRef,
  batGlossRef,
}: {
  percent: number;
  phase: string;
  reducedMotion: boolean;
  pctTextRef?: React.RefObject<HTMLSpanElement | null>;
  batFillRef?: React.RefObject<SVGRectElement | null>;
  batGlossRef?: React.RefObject<SVGRectElement | null>;
}) {
  const isLow = percent < 32 && phase === 'approach';
  const isCharging = phase === 'charging';
  const isFull =
    phase === 'charged' || phase === 'disconnect' || phase === 'depart' || percent >= 100;
  const colors = getBatteryColorScheme(percent, phase);

  const fillWidth = Math.max(8, Math.round((Math.min(100, Math.max(0, percent)) / 100) * 100));

  return (
    <div className="relative flex items-center gap-3.5 sm:gap-4">
      {/* Crisp Pulse Ring During Low Battery or Completion (Zero Blur) */}
      {!reducedMotion && isLow && (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.07, 1], opacity: [0.88, 0.22, 0.88] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-1.5 rounded-xl border-2 border-[#F97316]"
        />
      )}
      {!reducedMotion && isFull && (
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.95, opacity: 0.9 }}
          animate={{ scale: [0.98, 1.05, 1], opacity: [0.9, 0.5, 0.82] }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute -inset-1.5 rounded-xl border-2 border-[#4ADE80]"
        />
      )}

      {/* Recognizable Sharp SVG Battery Graphic + Terminal Cap */}
      <div className="relative shrink-0">
        <svg
          width="118"
          height="52"
          viewBox="0 0 118 52"
          aria-hidden="true"
          className="block overflow-visible"
        >
          <defs>
            <linearGradient id="ev-hud-bat-fill" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colors.fillStart} />
              <stop offset="100%" stopColor={colors.fillEnd} />
            </linearGradient>
          </defs>

          <rect
            x="2"
            y="4"
            width="108"
            height="44"
            rx="8"
            fill="#071320"
            stroke={isFull ? '#4ADE80' : isLow ? '#FB923C' : '#94A3B8'}
            strokeWidth="2.2"
          />
          <rect
            x="110"
            y="16"
            width="6"
            height="20"
            rx="2.5"
            fill={isFull ? '#4ADE80' : isLow ? '#FB923C' : '#CBD5E1'}
          />
          <rect x="6" y="8" width="100" height="36" rx="5" fill="#0F2033" />
          <rect
            ref={batFillRef}
            x="6"
            y="8"
            width={fillWidth}
            height="36"
            rx="4.5"
            fill="url(#ev-hud-bat-fill)"
          />
          <rect
            ref={batGlossRef}
            x="7"
            y="9.5"
            width={Math.max(4, fillWidth - 2)}
            height="8"
            rx="3"
            fill="rgba(255,255,255,0.22)"
          />
          <g stroke="#071320" strokeWidth="2">
            <line x1="26" y1="8" x2="26" y2="44" />
            <line x1="46" y1="8" x2="46" y2="44" />
            <line x1="66" y1="8" x2="66" y2="44" />
            <line x1="86" y1="8" x2="86" y2="44" />
          </g>

          {isLow && (
            <g transform="translate(56, 26)">
              <polygon
                points="0,-9 9,7 -9,7"
                fill="#7C2D12"
                stroke="#F97316"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <rect x="-1" y="-4" width="2" height="5.5" rx="1" fill="#FED7AA" />
              <circle cx="0" cy="4" r="1.1" fill="#FED7AA" />
            </g>
          )}
          {isCharging && !isFull && (
            <polygon
              points="60,14 51,27 57,27 54,38 65,24 59,24"
              fill="#FFFFFF"
              fillOpacity="0.95"
              stroke="#052E16"
              strokeWidth="0.9"
            />
          )}
          {isFull && (
            <g transform="translate(56, 26)">
              <circle r="11" fill="#052E16" fillOpacity="0.75" stroke="#DCFCE7" strokeWidth="1.4" />
              <path
                d="M -4.5 0.5 L -1.2 3.8 L 5 -3.5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Synchronized Percentage Readout + Visual State Icon Only */}
      <div className="flex flex-col items-end justify-center min-w-[76px]">
        <div className="flex items-center gap-1.5">
          {isLow ? (
            <AlertTriangle
              className="h-4.5 w-4.5 text-[#FB923C] shrink-0"
              aria-label="Low battery warning"
            />
          ) : isFull ? (
            <CheckCircle2
              className="h-4.5 w-4.5 text-[#4ADE80] shrink-0"
              aria-label="Fully charged"
            />
          ) : (
            <BatteryCharging
              className="h-4.5 w-4.5 text-[#A3E635] shrink-0"
              aria-label="Charging"
            />
          )}
          <span
            ref={pctTextRef}
            className={`font-mono text-2xl sm:text-[26px] font-extrabold leading-none tabular-nums transition-colors duration-150 ${colors.textClass}`}
          >
            {percent}%
          </span>
        </div>

        <div className="mt-1.5 flex items-center gap-1">
          {[25, 55, 85, 100].map((mark) => (
            <span
              key={mark}
              className={`h-1 w-3.5 rounded-sm transition-colors duration-150 ${
                percent >= mark
                  ? isFull
                    ? 'bg-[#4ADE80]'
                    : percent < 32
                      ? 'bg-[#F97316]'
                      : 'bg-[#84CC16]'
                  : 'bg-white/18'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const TurbineWheel = React.memo(function TurbineWheel({
  cx,
  cy,
  wheelRotate,
  prefix,
}: {
  cx: number;
  cy: number;
  wheelRotate: MotionValue<number>;
  prefix: string;
}) {
  const spokes = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="44" fill="#06121F" />
      <circle r="41" fill="none" stroke="rgba(125,211,252,0.28)" strokeWidth="1.2" />

      <g transform="rotate(-38)">
        <path
          d="M -25 -10 A 26 26 0 0 1 -25 10 L -18 8 A 19 19 0 0 0 -18 -8 Z"
          fill="#22C55E"
          stroke="#DCFCE7"
          strokeWidth="0.9"
        />
      </g>

      <motion.g style={{ rotate: wheelRotate }}>
        <circle r="39" fill="#0A111B" stroke="#1E293B" strokeWidth="1.4" />
        <circle
          r="34"
          fill="none"
          stroke="rgba(148,163,184,0.28)"
          strokeWidth="1.5"
          strokeDasharray="10 8"
        />
        <circle r="30" fill="#101A2B" stroke="rgba(224,242,254,0.58)" strokeWidth="1.2" />

        <circle
          r="21"
          fill={`url(#${prefix}-rotor-grad)`}
          stroke="rgba(148,163,184,0.42)"
          strokeWidth="0.8"
        />
        <circle
          r="17"
          fill="none"
          stroke="rgba(15,23,42,0.6)"
          strokeWidth="1.2"
          strokeDasharray="2 3.2"
        />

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
        <circle r="3.2" fill="#4ADE80" />
        <circle cx="0" cy="-29" r="1.4" fill="#38BDF8" opacity="0.95" />
      </motion.g>
    </g>
  );
});

export default function EvCinematicEntrance({
  onNavigateReady,
  onComplete,
}: CinematicEntranceProps) {
  const { isNight } = useTheme();
  const prefersReduced = !!useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const pctTextRef = useRef<HTMLSpanElement>(null);
  const batFillRef = useRef<SVGRectElement>(null);
  const batGlossRef = useRef<SVGRectElement>(null);

  const onNavigateReadyRef = useRef(onNavigateReady);
  onNavigateReadyRef.current = onNavigateReady;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finishedRef = useRef(false);
  const navigatedRef = useRef(false);
  const [skipping, setSkipping] = useState(false);
  const [revealExit, setRevealExit] = useState(false);

  const [stageSize, setStageSize] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 840,
  }));

  const [phase, setPhase] = useState<
    'approach' | 'connect' | 'charging' | 'charged' | 'disconnect' | 'depart'
  >(prefersReduced ? 'charged' : 'approach');
  const [batteryPercent, setBatteryPercent] = useState(prefersReduced ? 100 : 18);

  useLayoutEffect(() => {
    const updateSize = () => {
      const w = stageRef.current?.clientWidth || window.innerWidth || 1440;
      const h = stageRef.current?.clientHeight || window.innerHeight || 840;
      setStageSize({ w, h });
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

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const { w: stageWidth, h: stageHeight } = stageSize;
  const isCompact = stageWidth < 640;
  const horizonY = Math.round(stageHeight * 0.68);

  const stationHeight = Math.round(
    Math.min(Math.max(stageWidth * 0.22, 134), Math.min(268, stageHeight * 0.35))
  );
  const stationWidth = Math.round(stationHeight * 0.44);
  const stationRightInset = isCompact
    ? Math.max(12, Math.round(stageWidth * 0.04))
    : Math.min(180, Math.round(stageWidth * 0.1));
  const stationLeftX = stageWidth - stationRightInset - stationWidth;
  const stationTopY = horizonY - stationHeight + Math.round(stationHeight * 0.06);

  const maxCarWidthForViewport = Math.max(176, stationLeftX - (isCompact ? 32 : 110));
  const carWidth = Math.round(
    Math.min(Math.max(stageWidth * (isCompact ? 0.51 : 0.39), 176), 520, maxCarWidthForViewport)
  );
  const carHeight = Math.round((carWidth * 230) / 640);
  const carGroundOffset = Math.round(carHeight * (199 / 230));
  const wheelContactY = horizonY + Math.max(12, Math.round(carHeight * 0.1));
  const carTopY = wheelContactY - carGroundOffset;

  const gapToStation = isCompact ? 18 : Math.min(72, Math.max(32, stageWidth * 0.04));
  const startX = -(carWidth + 40);
  const stopX = Math.max(isCompact ? 10 : 48, stationLeftX - gapToStation - carWidth);
  const endX = stageWidth + 64;

  const portX = stopX + carWidth * 0.725;
  const portY = carTopY + carHeight * 0.525;
  const holsterX = stationLeftX + stationWidth * 0.16;
  const holsterY = stationTopY + stationHeight * 0.47;
  const midCableX = (portX + holsterX) / 2;
  const slackDrop = Math.max(26, Math.round(stationHeight * 0.24));
  const cablePathD = `M ${holsterX.toFixed(1)} ${holsterY.toFixed(1)} C ${(holsterX - gapToStation * 0.32).toFixed(1)} ${(holsterY + slackDrop).toFixed(1)}, ${(midCableX + 12).toFixed(1)} ${(Math.max(portY, holsterY) + slackDrop * 0.95).toFixed(1)}, ${portX.toFixed(1)} ${portY.toFixed(1)}`;

  const wheelRadiusPx = carWidth * (39 / 640);
  const approachDeg = ((stopX - startX) / wheelRadiusPx) * (180 / Math.PI);
  const departDeg = ((endX - stopX) / wheelRadiusPx) * (180 / Math.PI);

  const carXMV = useMotionValue(prefersReduced ? stopX : startX);
  const wheelRotateMV = useMotionValue(prefersReduced ? approachDeg : 0);
  const approachProgressMV = useMotionValue(prefersReduced ? 1 : 0);
  const departProgressMV = useMotionValue(0);
  const cableProgressMV = useMotionValue(prefersReduced ? 1 : 0);

  const stopXMV = useMotionValue(stopX);
  const startXMV = useMotionValue(startX);
  const endXMV = useMotionValue(endX);
  const approachDegMV = useMotionValue(approachDeg);
  const departDegMV = useMotionValue(departDeg);

  useEffect(() => {
    stopXMV.set(stopX);
    startXMV.set(startX);
    endXMV.set(endX);
    approachDegMV.set(approachDeg);
    departDegMV.set(departDeg);
  }, [stopX, startX, endX, approachDeg, departDeg, stopXMV, startXMV, endXMV, approachDegMV, departDegMV]);

  useEffect(() => {
    if (phase === 'approach') {
      const unsub = approachProgressMV.on('change', (p) => {
        const sx = startXMV.get();
        const stx = stopXMV.get();
        carXMV.set(sx + p * (stx - sx));
        wheelRotateMV.set(p * approachDegMV.get());
      });
      return unsub;
    }
    if (phase === 'depart') {
      const unsub = departProgressMV.on('change', (p) => {
        const stx = stopXMV.get();
        const ex = endXMV.get();
        const baseDeg = approachDegMV.get();
        carXMV.set(stx + p * (ex - stx));
        wheelRotateMV.set(baseDeg + p * departDegMV.get());
      });
      return unsub;
    }
    carXMV.set(stopXMV.get());
    wheelRotateMV.set(approachDegMV.get());
  }, [
    phase,
    approachProgressMV,
    departProgressMV,
    carXMV,
    wheelRotateMV,
    startXMV,
    stopXMV,
    endXMV,
    approachDegMV,
    departDegMV,
  ]);

  const carTransform = useMotionTemplate`translate3d(${carXMV}px, 0px, 0px)`;
  const suspensionPitch = useTransform(
    approachProgressMV,
    [0, 0.72, 0.89, 0.96, 1],
    [-0.25, -0.2, 0.82, 0.2, 0]
  );
  const departPitch = useTransform(departProgressMV, [0, 0.16, 0.55, 1], [0, -0.95, -0.45, -0.15]);
  const combinedPitch = useTransform(
    [suspensionPitch, departPitch],
    ([a, d]: number[]) => (phase === 'depart' ? d : a)
  );

  const wakeOpacity = useTransform(departProgressMV, [0, 0.08, 0.7, 1], [0, 0.92, 0.88, 0.2]);
  const nozzleX = useTransform(cableProgressMV, [0, 1], [holsterX, portX]);
  const nozzleY = useTransform(cableProgressMV, [0, 1], [holsterY, portY]);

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
      setPhase('charged');
      setBatteryPercent(100);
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

    // 1. Fast Approach from LEFT at 18% (0.04s -> 0.94s)
    approachProgressMV.set(0);
    departProgressMV.set(0);
    cableProgressMV.set(0);

    const driveInCtrl = animate(approachProgressMV, 1, {
      duration: 0.9,
      delay: 0.04,
      ease: [0.22, 0.72, 0.28, 1],
    });

    // 2. Connect CCS2 Cable (0.95s -> 1.21s)
    let cableCtrl: ReturnType<typeof animate> | null = null;
    timers.push(
      window.setTimeout(() => {
        setPhase('connect');
        cableCtrl = animate(cableProgressMV, 1, {
          duration: 0.26,
          ease: [0.16, 1, 0.3, 1],
        });
      }, 950)
    );

    // 3. Smooth Fast Battery Charging 18% -> 100% (1.22s -> 2.27s) without per-frame React re-renders
    timers.push(
      window.setTimeout(() => {
        setPhase('charging');
        const startTime = performance.now();
        const chargeDur = 1050;
        let lastTier = 0;
        const tick = (now: number) => {
          const t = Math.min(1, (now - startTime) / chargeDur);
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          const nextPct = Math.round(18 + eased * 82);
          const fillW = Math.max(8, Math.round(nextPct));
          if (pctTextRef.current) pctTextRef.current.textContent = `${nextPct}%`;
          if (batFillRef.current) batFillRef.current.setAttribute('width', String(fillW));
          if (batGlossRef.current) batGlossRef.current.setAttribute('width', String(Math.max(4, fillW - 2)));

          const tier = nextPct >= 85 ? 3 : nextPct >= 62 ? 2 : nextPct >= 32 ? 1 : 0;
          if (tier !== lastTier) {
            lastTier = tier;
            setBatteryPercent(nextPct);
          }

          if (t < 1 && !finishedRef.current) {
            rafId = window.requestAnimationFrame(tick);
          }
        };
        rafId = window.requestAnimationFrame(tick);
      }, 1220)
    );

    // 4. 100% Fully Charged State (2.29s -> 2.68s)
    timers.push(
      window.setTimeout(() => {
        setBatteryPercent(100);
        setPhase('charged');
      }, 2290)
    );

    // 5a. Disconnect Cable cleanly while indicator stays 100% (2.68s -> 2.90s)
    let retractCtrl: ReturnType<typeof animate> | null = null;
    timers.push(
      window.setTimeout(() => {
        setPhase('disconnect');
        retractCtrl = animate(cableProgressMV, 0, {
          duration: 0.22,
          ease: [0.22, 1, 0.36, 1],
        });
      }, 2680)
    );

    // 5b. Lights illuminate & Car accelerates swiftly RIGHT (2.90s -> 3.52s)
    let driveOutCtrl: ReturnType<typeof animate> | null = null;
    timers.push(
      window.setTimeout(() => {
        setPhase('depart');
        driveOutCtrl = animate(departProgressMV, 1, {
          duration: 0.62,
          ease: [0.42, 0.04, 0.86, 0.72],
        });
      }, 2900)
    );

    // Sharp Left-to-Right reveal onto /ev/
    timers.push(
      window.setTimeout(() => {
        if (!navigatedRef.current && !finishedRef.current) {
          navigatedRef.current = true;
          onNavigateReadyRef.current();
        }
        setRevealExit(true);
      }, EV_NAVIGATE_AT_MS)
    );

    timers.push(
      window.setTimeout(() => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          onCompleteRef.current();
        }
      }, EV_DURATION_MS)
    );

    return () => {
      driveInCtrl.stop();
      cableCtrl?.stop();
      retractCtrl?.stop();
      driveOutCtrl?.stop();
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReduced, approachProgressMV, departProgressMV, cableProgressMV]);

  const isConnected =
    phase === 'connect' || phase === 'charging' || phase === 'charged' || phase === 'disconnect';
  const isCharging = phase === 'charging';
  const isFullyCharged = phase === 'charged' || phase === 'disconnect' || phase === 'depart';
  const isBraking = phase === 'connect';
  const isDeparting = phase === 'depart';
  const headlightsActive = isDeparting || phase === 'disconnect' || phase === 'approach';

  const cameraScale =
    phase === 'connect' || phase === 'charging' || phase === 'charged' ? 1.03 : 1;
  const cameraX = phase === 'approach' ? '0.6%' : phase === 'depart' ? '-1.0%' : '-0.25%';

  return (
    <motion.div
      ref={stageRef}
      key="viya-ev-cinematic-entrance"
      role="dialog"
      aria-modal="true"
      aria-label="EV charging sequence"
      initial={prefersReduced ? { opacity: 1 } : { x: '-100%', opacity: 1 }}
      animate={
        skipping
          ? { opacity: 0, x: '0%' }
          : revealExit
            ? { x: '100%', opacity: 1 }
            : { x: '0%', opacity: 1 }
      }
      exit={{ opacity: 0 }}
      transition={{
        x: { duration: revealExit ? 0.36 : 0.28, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: skipping ? 0.2 : 0.14 },
      }}
      className={`fixed inset-0 z-[100] w-screen min-h-[100svh] h-[100svh] pointer-events-auto overflow-hidden select-none will-change-transform ${
        isNight ? 'bg-[#081F3A]' : 'bg-[#DDF2FA]'
      }`}
    >

      {/* Camera Tracking Container (Sharp At Every Frame, Zero Blur) */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                scale: cameraScale,
                x: cameraX,
              }
        }
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: '60% 66%' }}
        className="relative h-full w-full will-change-transform"
      >
        {/* Crisp Electric Blue -> Emerald Horizon Gradient */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isNight
              ? 'bg-[linear-gradient(128deg,#082342_0%,#0B3F74_44%,#0F6A98_76%,#18947F_100%)]'
              : 'bg-[linear-gradient(128deg,#E2F4FC_0%,#BBE6F9_38%,#7DD3FC_72%,#34D399_100%)]'
          }`}
        />

        {/* Smooth Multi-Stop Radial Light Atmosphere (Zero Blur) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[18%] -left-[10%] h-[52svh] w-[62vw] rounded-full bg-[radial-gradient(ellipse_at_40%_45%,rgba(56,189,248,0.22)_0%,rgba(56,189,248,0.08)_42%,transparent_72%)]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? { opacity: 0.65 }
              : {
                  opacity: isCharging || isFullyCharged ? [0.6, 0.95, 0.6] : 0.45,
                  scale: isCharging ? [1, 1.05, 1] : 1,
                }
          }
          transition={{ duration: 1.2, repeat: isCharging ? Infinity : 0, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-[16%] right-[4%] h-[46svh] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.24)_0%,rgba(16,185,129,0.09)_46%,transparent_72%)]"
        />

        {/* Sharp Parallax Distant City Skyline */}
        <motion.svg
          viewBox="0 0 940 320"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { x: phase === 'approach' ? '0%' : phase === 'depart' ? '-2%' : '-0.9%' }
          }
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ bottom: `${stageHeight - horizonY}px` }}
          className="pointer-events-none absolute inset-x-0 h-[36%] w-full opacity-42 will-change-transform"
        >
          <defs>
            <linearGradient id="ev-cinematic-skyline" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={isNight ? 'rgba(167, 243, 208, 0.55)' : 'rgba(14, 116, 144, 0.36)'} />
              <stop offset="65%" stopColor={isNight ? 'rgba(56, 189, 248, 0.28)' : 'rgba(16, 185, 129, 0.24)'} />
              <stop offset="100%" stopColor={isNight ? 'rgba(8, 45, 82, 0.08)' : 'rgba(186, 230, 253, 0.08)'} />
            </linearGradient>
          </defs>
          <g fill="url(#ev-cinematic-skyline)">
            {SKYLINE_BUILDINGS.map((b, i) => (
              <React.Fragment key={i}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="2" />
                {b.spire && (
                  <polygon
                    points={`${b.x + b.w / 2},${b.y - 44} ${b.x + b.w / 2 + 8},${b.y} ${b.x + b.w / 2 - 8},${b.y}`}
                  />
                )}
              </React.Fragment>
            ))}
          </g>
        </motion.svg>

        {/* Crisp Floating Energy Sparks (Zero Blur) */}
        {!prefersReduced && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {ENERGY_SPARKS.map((p) => (
              <motion.span
                key={p.id}
                animate={{
                  x: ['0px', '32px', '62px'],
                  y: ['0px', '-14px', '-24px'],
                  opacity: [0, isCharging || isFullyCharged ? 0.95 : 0.55, 0],
                }}
                transition={{
                  duration: isCharging ? 1.15 : 1.9,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                style={{
                  left: p.x,
                  top: p.y,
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

        {/* Sharp Wet-Asphalt Road Surface */}
        <div
          aria-hidden="true"
          style={{ top: horizonY }}
          className={`pointer-events-none absolute inset-x-0 bottom-0 ${
            isNight
              ? 'bg-[linear-gradient(180deg,#0E3860_0%,#0A2949_34%,#081E38_74%,#07182E_100%)]'
              : 'bg-[linear-gradient(180deg,#476D8E_0%,#355877_34%,#264461_74%,#1D3852_100%)]'
          }`}
        />
        <div
          aria-hidden="true"
          style={{ top: horizonY }}
          className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-[#38BDF8] via-[#84CC16] to-[#4ADE80]"
        />
        <div
          aria-hidden="true"
          style={{ top: wheelContactY + Math.max(16, Math.round(carHeight * 0.14)) }}
          className="pointer-events-none absolute inset-x-0 h-[3px] overflow-hidden opacity-55"
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(224,242,254,0.85) 0 48px, transparent 48px 106px)',
            }}
          />
        </div>

        {/* Left-to-Right Road Energy Circuit Line */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            top: horizonY + 8,
            transformOrigin: 'left center',
          }}
          className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-[#38BDF8]/30 via-[#4ADE80] to-[#A3E635]/45"
        />

        {/* Sleek Realistic DC Fast Charging Station Monolith (Pure Visual Icons & Percentage Only) */}
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.36, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{
            left: stationLeftX,
            top: stationTopY,
            width: stationWidth,
            height: stationHeight,
          }}
          className="pointer-events-none absolute z-10"
        >
          <motion.div
            animate={{
              opacity: isCharging || isFullyCharged ? [0.7, 1, 0.7] : isConnected ? 0.8 : 0.45,
              scale: isCharging ? [0.96, 1.06, 0.96] : 1,
            }}
            transition={{ duration: 1.05, repeat: isCharging ? Infinity : 0, ease: 'easeInOut' }}
            className="absolute -bottom-3 -left-[20%] -right-[20%] h-5 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,222,128,0.6)_0%,rgba(56,189,248,0.22)_52%,transparent_76%)]"
          />

          <svg viewBox="0 0 140 300" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id="ev-st-chassis" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="45%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
              <linearGradient id="ev-st-core" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0F2942" />
                <stop offset="100%" stopColor="#071628" />
              </linearGradient>
              <linearGradient id="ev-st-bar" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor={isCharging || isFullyCharged ? '#22C55E' : '#0EA5E9'} />
                <stop offset="100%" stopColor={isCharging || isFullyCharged ? '#A3E635' : '#7DD3FC'} />
              </linearGradient>
            </defs>

            <rect
              x="18"
              y="272"
              width="104"
              height="22"
              rx="6"
              fill="#0F172A"
              stroke={isFullyCharged ? '#4ADE80' : '#38BDF8'}
              strokeOpacity="0.55"
              strokeWidth="1.4"
            />
            <rect x="24" y="266" width="92" height="10" rx="3" fill="#1E293B" />
            <rect
              x="26"
              y="18"
              width="88"
              height="252"
              rx="16"
              fill="url(#ev-st-chassis)"
              stroke="#FFFFFF"
              strokeOpacity="0.82"
              strokeWidth="1.4"
            />
            <rect x="35" y="28" width="70" height="230" rx="12" fill="url(#ev-st-core)" />
            <rect
              x="44"
              y="34"
              width="52"
              height="6"
              rx="3"
              fill={isCharging || isFullyCharged ? '#4ADE80' : '#38BDF8'}
            />

            {/* Synchronized Visual Battery Screen (Battery Bar + Numeric Percentage Only, Zero Labels) */}
            <rect
              x="43"
              y="54"
              width="54"
              height="74"
              rx="7"
              fill="#041220"
              stroke={isFullyCharged ? '#4ADE80' : 'rgba(125,211,252,0.4)'}
              strokeWidth="1.2"
            />
            <rect
              x="49"
              y="66"
              width="38"
              height="16"
              rx="3"
              fill="#0B2239"
              stroke="#334155"
              strokeWidth="1"
            />
            <rect x="87" y="70" width="3" height="8" rx="1" fill="#64748B" />
            <rect
              x="51"
              y="68"
              width={Math.max(5, Math.round((batteryPercent / 100) * 34))}
              height="12"
              rx="2"
              fill={
                isFullyCharged
                  ? '#4ADE80'
                  : batteryPercent < 32
                    ? '#F97316'
                    : isCharging
                      ? '#84CC16'
                      : '#38BDF8'
              }
            />
            <text
              x="70"
              y="108"
              textAnchor="middle"
              fill={isFullyCharged ? '#4ADE80' : '#F8FAFC'}
              fontSize="15"
              fontWeight="800"
              fontFamily="monospace"
            >
              {batteryPercent}%
            </text>

            {/* Illuminated Side Indicators */}
            <rect
              x="30"
              y="54"
              width="3.5"
              height="184"
              rx="1.75"
              fill="url(#ev-st-bar)"
              opacity={isCharging || isFullyCharged ? 1 : 0.78}
            />
            <rect
              x="106.5"
              y="54"
              width="3.5"
              height="184"
              rx="1.75"
              fill="url(#ev-st-bar)"
              opacity={isCharging || isFullyCharged ? 1 : 0.78}
            />

            {/* Holster Dock */}
            <rect
              x="19"
              y="128"
              width="16"
              height="36"
              rx="5"
              fill="#0F172A"
              stroke={isConnected ? '#4ADE80' : '#38BDF8'}
              strokeWidth="1.5"
            />
            <circle cx="26" cy="146" r="4.5" fill={isConnected ? '#4ADE80' : '#38BDF8'} />

            {/* Cooling Louver Vents */}
            <g stroke="#334155" strokeWidth="2.2" strokeLinecap="round">
              <line x1="48" y1="210" x2="92" y2="210" />
              <line x1="48" y1="220" x2="92" y2="220" />
              <line x1="48" y1="230" x2="92" y2="230" />
              <line x1="48" y1="240" x2="92" y2="240" />
            </g>

            {!isConnected && (
              <path
                d="M 26 150 C 6 175, 8 228, 28 242"
                fill="none"
                stroke="#0F172A"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            )}
          </svg>
        </motion.div>

        {/* Active Articulated Charging Cable + Flowing Green Energy */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[25] h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="ev-cable-energy-grad" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="42%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#A3E635" />
            </linearGradient>
          </defs>

          {isConnected && (
            <>
              <motion.path
                d={cablePathD}
                fill="none"
                stroke="#0F172A"
                strokeWidth={isCompact ? 6.5 : 8.5}
                strokeLinecap="round"
                style={{ pathLength: cableProgressMV }}
              />
              <motion.path
                d={cablePathD}
                fill="none"
                stroke="#334155"
                strokeWidth={isCompact ? 2 : 2.5}
                strokeLinecap="round"
                style={{ pathLength: cableProgressMV }}
              />

              {isCharging && (
                <>
                  <path
                    d={cablePathD}
                    fill="none"
                    stroke="#22C55E"
                    strokeOpacity="0.28"
                    strokeWidth={isCompact ? 11 : 14}
                    strokeLinecap="round"
                  />
                  <path
                    d={cablePathD}
                    fill="none"
                    stroke="url(#ev-cable-energy-grad)"
                    strokeWidth={isCompact ? 3.8 : 4.8}
                    strokeLinecap="round"
                  />
                  <motion.path
                    d={cablePathD}
                    fill="none"
                    stroke="#ECFCCB"
                    strokeWidth={isCompact ? 2.5 : 3.2}
                    strokeLinecap="round"
                    strokeDasharray="10 18"
                    animate={{ strokeDashoffset: [28, 0] }}
                    transition={{ duration: 0.45, repeat: Infinity, ease: 'linear' }}
                  />
                </>
              )}

              <motion.g style={{ x: nozzleX, y: nozzleY }}>
                <circle r={isCompact ? 11 : 13} fill="rgba(74,222,128,0.22)" />
                <circle
                  r={isCompact ? 8 : 9.5}
                  fill="none"
                  stroke="#4ADE80"
                  strokeOpacity="0.7"
                  strokeWidth="1.2"
                />
                <rect
                  x="-8"
                  y="-5"
                  width="16"
                  height="10"
                  rx="3"
                  fill="#0F172A"
                  stroke="#4ADE80"
                  strokeWidth="1.5"
                />
                <circle r="2.6" fill="#A3E635" />
              </motion.g>
            </>
          )}
        </svg>

        {/* Main Pearl-White Electric Fastback Sedan Driving LEFT -> Station -> RIGHT */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 z-20"
          style={{
            top: carTopY,
            height: carHeight + Math.round(carHeight * 0.42),
          }}
        >
          <motion.div
            style={{
              transform: carTransform,
              width: carWidth,
            }}
            className="relative will-change-transform"
          >
            {!prefersReduced && (isDeparting || phase === 'approach') && (
              <motion.div
                style={{
                  opacity: isDeparting ? wakeOpacity : 0.72,
                  transformOrigin: 'right center',
                  height: carHeight,
                }}
                className="pointer-events-none absolute right-[88%] top-0 w-[115%] overflow-visible"
              >
                <div className="absolute right-0 top-[34%] h-[2px] w-full bg-[linear-gradient(to_left,rgba(74,222,128,0.9)_0%,rgba(56,189,248,0.45)_45%,transparent_100%)]" />
                <div className="absolute right-0 top-[54%] h-[2px] w-[82%] bg-[linear-gradient(to_left,rgba(163,230,53,0.85)_0%,rgba(34,197,94,0.35)_52%,transparent_100%)]" />
                <div className="absolute right-0 top-[70%] h-[1.5px] w-[66%] bg-[linear-gradient(to_left,rgba(125,211,252,0.75)_0%,transparent_100%)]" />
              </motion.div>
            )}

            <motion.div
              animate={{
                opacity: isCharging || isFullyCharged ? [0.65, 1, 0.65] : 0.55,
              }}
              transition={{ duration: 1.05, repeat: isCharging ? Infinity : 0, ease: 'easeInOut' }}
              className="pointer-events-none absolute left-[4%] right-[4%] rounded-full"
              style={{
                top: Math.round(carHeight * 0.84),
                height: Math.max(12, Math.round(carHeight * 0.13)),
                background:
                  batteryPercent < 32 && !isCharging
                    ? 'radial-gradient(ellipse at center, rgba(249,115,22,0.38) 0%, rgba(56,189,248,0.18) 54%, transparent 78%)'
                    : 'radial-gradient(ellipse at center, rgba(74,222,128,0.48) 0%, rgba(56,189,248,0.22) 54%, transparent 78%)',
              }}
            />

            <div
              className="pointer-events-none absolute left-[7%] right-[7%] rounded-full"
              style={{
                top: Math.round(carHeight * 0.845),
                height: Math.max(6, Math.round(carHeight * 0.06)),
                background:
                  'radial-gradient(ellipse at center, rgba(2,6,14,0.92) 0%, rgba(2,6,14,0.55) 60%, transparent 100%)',
              }}
            />

            <motion.div
              animate={{ opacity: headlightsActive ? 0.96 : 0.2 }}
              transition={{ duration: 0.28 }}
              className="pointer-events-none absolute left-[92%] w-[52%]"
              style={{
                top: Math.round(carHeight * 0.48),
                height: Math.round(carHeight * 0.42),
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0.68) 0%, rgba(186,230,253,0.3) 34%, rgba(56,189,248,0.08) 68%, transparent 100%)',
                clipPath: 'polygon(0% 18%, 100% 0%, 100% 100%, 0% 56%)',
              }}
            />

            <svg
              viewBox="0 0 640 230"
              width={carWidth}
              height={carHeight}
              className="relative z-10 block overflow-visible"
            >
              <defs>
                <linearGradient id="ev-cin-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="28%" stopColor="#E6F1FB" />
                  <stop offset="56%" stopColor="#B8D2EA" />
                  <stop offset="84%" stopColor="#7A9DC2" />
                  <stop offset="100%" stopColor="#3B5B82" />
                </linearGradient>
                <linearGradient id="ev-cin-glass-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#071525" />
                  <stop offset="55%" stopColor="#122E4B" />
                  <stop offset="100%" stopColor="#081A2E" />
                </linearGradient>
                <linearGradient id="ev-cin-sill-accent" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={batteryPercent < 32 ? '#EF4444' : '#22C55E'} />
                  <stop offset="55%" stopColor={batteryPercent < 32 ? '#F97316' : '#4ADE80'} />
                  <stop offset="100%" stopColor="#A3E635" />
                </linearGradient>
                <linearGradient id="ev-cin-rotor-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#64748B" />
                  <stop offset="50%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id="ev-cin-spoke-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="100%" stopColor="#94A3B8" />
                </linearGradient>
                <linearGradient id="ev-cin-spoke-dark" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#64748B" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
              </defs>

              <motion.g
                style={{
                  rotate: combinedPitch,
                  transformOrigin: '320px 160px',
                }}
              >
                <path d="M 52 164 L 584 164 L 570 176 L 62 176 Z" fill="#071321" />
                <path
                  d="M 36 116 Q 46 106 86 102 C 145 70, 215 48, 295 46 C 362 45, 412 64, 456 96 C 505 97, 562 106, 598 118 C 612 124, 616 138, 610 154 C 605 168, 594 176, 574 176 L 537 174 A 47 47 0 1 0 447 174 L 199 174 A 47 47 0 1 0 109 174 L 58 174 C 42 172, 34 158, 34 140 C 33 128, 34 120, 36 116 Z"
                  fill="url(#ev-cin-body-grad)"
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 164 96 C 202 68, 250 56, 300 55 C 354 54, 396 68, 434 96 C 390 100, 260 101, 164 96 Z"
                  fill="url(#ev-cin-glass-grad)"
                  stroke="rgba(224,242,254,0.65)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 196 86 C 234 66, 272 59, 314 58 C 344 58, 368 63, 392 73 C 342 74, 248 80, 196 86 Z"
                  fill="rgba(255,255,255,0.22)"
                />
                <path d="M 294 55 L 306 55 L 300 99 L 288 99 Z" fill="#071321" />
                <path d="M 218 66 L 226 64 L 224 98 L 216 98 Z" fill="#071321" />
                <path
                  d="M 64 114 C 180 106, 380 108, 578 122"
                  fill="none"
                  stroke="rgba(255,255,255,0.82)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path d="M 206 168 L 442 168" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" />
                <path
                  d="M 206 168 L 442 168"
                  fill="none"
                  stroke="url(#ev-cin-sill-accent)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  opacity="0.28"
                />
                <path
                  d={`M 206 168 L ${Math.round(206 + (batteryPercent / 100) * 236)} 168`}
                  fill="none"
                  stroke={
                    isFullyCharged ? '#4ADE80' : batteryPercent < 32 ? '#F97316' : '#84CC16'
                  }
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M 301 99 L 298 164"
                  fill="none"
                  stroke="rgba(30,58,95,0.42)"
                  strokeWidth="1"
                />
                <rect x="256" y="114" width="18" height="3" rx="1.5" fill="#94A3B8" opacity="0.9" />
                <rect x="368" y="114" width="18" height="3" rx="1.5" fill="#94A3B8" opacity="0.9" />
                <path
                  d="M 404 94 C 410 86, 425 85, 432 91 C 427 97, 411 98, 404 94 Z"
                  fill="#DCEAFB"
                  stroke="rgba(30,58,95,0.5)"
                  strokeWidth="0.9"
                />
                <rect
                  x="456"
                  y="112"
                  width="18"
                  height="16"
                  rx="4"
                  fill={isConnected ? '#062E22' : '#E2E8F0'}
                  stroke={isConnected ? '#4ADE80' : '#64748B'}
                  strokeWidth="1.4"
                />
                {isConnected && (
                  <>
                    <circle cx="465" cy="120" r="7" fill="rgba(74,222,128,0.28)" />
                    <circle cx="465" cy="120" r="4" fill="#4ADE80" />
                  </>
                )}
                <path d="M 556 152 L 605 150 L 597 168 L 550 168 Z" fill="#071321" />
                <path
                  d="M 576 121 C 593 122, 606 128, 608 137 C 596 138, 581 135, 572 127 Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M 574 128 L 604 134"
                  stroke={headlightsActive ? '#7DD3FC' : '#38BDF8'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M 36 117 C 48 116, 62 118, 72 123 L 68 128 C 56 125, 42 124, 35 123 Z"
                  fill={isBraking ? '#FF3B5C' : '#FB7185'}
                />
              </motion.g>

              <TurbineWheel cx={154} cy={160} wheelRotate={wheelRotateMV} prefix="ev-cin" />
              <TurbineWheel cx={492} cy={160} wheelRotate={wheelRotateMV} prefix="ev-cin" />
            </svg>

            <div
              aria-hidden="true"
              className="pointer-events-none relative overflow-hidden opacity-[0.22]"
              style={{
                marginTop: -Math.round(carHeight * (31 / 230)),
                width: carWidth,
                height: Math.round(carHeight * 0.26),
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0) 100%)',
              }}
            >
              <svg
                viewBox="0 0 640 230"
                width={carWidth}
                height={carHeight}
                style={{ transform: 'scaleY(-0.32)', transformOrigin: 'top center' }}
                className="block"
              >
                <path
                  d="M 36 116 Q 46 106 86 102 C 145 70, 215 48, 295 46 C 362 45, 412 64, 456 96 C 505 97, 562 106, 598 118 C 612 124, 616 138, 610 154 C 605 168, 594 176, 574 176 L 58 174 C 42 172, 34 158, 34 140 Z"
                  fill="#67CBF5"
                  opacity="0.65"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Pure Visual Battery Indicator & Percentage HUD (Zero Written Words, Zero Blur) */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -32 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.36, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute top-5 sm:top-8 left-4 sm:left-8 z-40"
      >
        <div
          className={`rounded-xl border bg-[#06182C]/94 px-4 py-3 sm:px-5 sm:py-3.5 text-white shadow-[0_18px_42px_-12px_rgba(3,12,24,0.78)] transition-colors duration-250 ${
            isFullyCharged
              ? 'border-[#4ADE80]/80'
              : batteryPercent < 32
                ? 'border-[#F97316]/80'
                : 'border-white/25'
          }`}
        >
          <BatteryPackGraphic
            percent={batteryPercent}
            phase={phase}
            reducedMotion={prefersReduced}
            pctTextRef={pctTextRef}
            batFillRef={batFillRef}
            batGlossRef={batGlossRef}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
