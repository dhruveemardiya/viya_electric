import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SkipForward } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useTransparentViyaLogo } from '../TransparentViyaLogo';
import type { CinematicEntranceProps } from './EvCinematicEntrance';

const LOGO_NATURAL_ASPECT = 669 / 511;

const NAVIGATE_AT_MS = 1650;
const ROTATE_AT_MS = 1380;
const TRAVEL_AT_MS = 2360;
const COMPLETE_AT_MS = 3320;

type StagePhase = 'intro' | 'combine' | 'rotate3d' | 'travel' | 'settle';

interface TravelTarget {
  x: number;
  y: number;
  scale: number;
}

function computeStageHeight(vw: number, vh: number): number {
  return Math.round(Math.min(Math.max(vw * 0.28, 148), vh * 0.3, 248));
}

function measureHeaderLogoTarget(stageWidth: number, vw: number, vh: number): TravelTarget {
  if (typeof document !== 'undefined') {
    const el = document.getElementById('viya-header-logo-target');
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 12 && rect.height > 12) {
        const destCenterX = rect.left + rect.width / 2;
        const destCenterY = rect.top + rect.height / 2;
        return {
          x: destCenterX - vw / 2,
          y: destCenterY - vh / 2,
          scale: rect.width / stageWidth,
        };
      }
    }
  }

  // Fallback responsive top-left position matching Header geometry
  const fallbackHeight = vw >= 768 ? 74 : vw >= 640 ? 68 : 58;
  const fallbackWidth = fallbackHeight * LOGO_NATURAL_ASPECT;
  const leftPad = Math.max(16, Math.min(64, Math.round(vw * 0.03)));
  const containerOffset = vw > 1920 ? (vw - 1920) / 2 : 0;
  const headerCenterY = (vw >= 640 ? 84 : 76) / 2;
  return {
    x: containerOffset + leftPad + fallbackWidth / 2 - vw / 2,
    y: headerCenterY - vh / 2,
    scale: fallbackWidth / stageWidth,
  };
}

export default function Viya3DLogoEntrance({
  onNavigateReady,
  onComplete,
}: CinematicEntranceProps) {
  const prefersReduced = !!useReducedMotion();
  const { isNight } = useTheme();
  const transparentLogoSrc = useTransparentViyaLogo();

  const onNavigateReadyRef = useRef(onNavigateReady);
  onNavigateReadyRef.current = onNavigateReady;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finishedRef = useRef(false);
  const navigatedRef = useRef(false);

  const [viewport, setViewport] = useState(() => ({
    vw: typeof window !== 'undefined' ? window.innerWidth : 1280,
    vh: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  const [phase, setPhase] = useState<StagePhase>(prefersReduced ? 'settle' : 'intro');
  const [skipping, setSkipping] = useState(false);
  const [travelTarget, setTravelTarget] = useState<TravelTarget>({ x: 0, y: 0, scale: 1 });

  const stageHeight = computeStageHeight(viewport.vw, viewport.vh);
  const stageWidth = Math.round(stageHeight * LOGO_NATURAL_ASPECT);

  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setViewport({ vw, vh });
      if (phase === 'travel' || phase === 'settle') {
        const nextW = Math.round(computeStageHeight(vw, vh) * LOGO_NATURAL_ASPECT);
        setTravelTarget(measureHeaderLogoTarget(nextW, vw, vh));
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [phase]);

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
    }, 180);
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
      if (!navigatedRef.current) {
        navigatedRef.current = true;
        onNavigateReadyRef.current();
      }
      const t = window.setTimeout(() => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          onCompleteRef.current();
        }
      }, 140);
      return () => window.clearTimeout(t);
    }

    const timers: number[] = [];

    // Stage 2: Solar & EV visuals converge and fuse at center
    timers.push(window.setTimeout(() => setPhase('combine'), 760));

    // Stage 3: Controlled 3D perspective rotation + specular lighting sweep
    timers.push(window.setTimeout(() => setPhase('rotate3d'), ROTATE_AT_MS));

    // Switch underlying route / scroll to top while backdrop is still opaque
    timers.push(
      window.setTimeout(() => {
        if (!navigatedRef.current && !finishedRef.current) {
          navigatedRef.current = true;
          onNavigateReadyRef.current();
        }
      }, NAVIGATE_AT_MS)
    );

    // Stage 3: Measure exact top-left header destination & glide logo while revealing Main Portal
    timers.push(
      window.setTimeout(() => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const currentStageWidth = Math.round(computeStageHeight(vw, vh) * LOGO_NATURAL_ASPECT);
        setTravelTarget(measureHeaderLogoTarget(currentStageWidth, vw, vh));
        setPhase('travel');
      }, TRAVEL_AT_MS)
    );

    // Stage 4: Logo settled into top-left header -> hand off cleanly
    timers.push(
      window.setTimeout(() => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          setPhase('settle');
          onCompleteRef.current();
        }
      }, COMPLETE_AT_MS)
    );

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [prefersReduced]);

  const isTraveling = phase === 'travel' || phase === 'settle';
  const showStageDecor = !isTraveling && !skipping;
  const perspectivePx = Math.round(Math.min(Math.max(viewport.vw * 0.95, 780), 1320));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Viya Electric 3D brand logo transition"
      className="fixed inset-0 z-[100] w-full min-h-[100svh] h-[100svh] pointer-events-auto overflow-hidden select-none"
    >
      {/* Sophisticated Studio Backdrop (Zero Blur) — Fades smoothly in Stage 3 to reveal Main Portal */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: skipping || isTraveling ? 0 : 1 }}
        transition={{
          duration: skipping ? 0.18 : 0.68,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`absolute inset-0 ${
          isNight
            ? 'bg-[linear-gradient(145deg,#0B1E33_0%,#102C48_52%,#123A4A_100%)]'
            : 'bg-[linear-gradient(145deg,#ECF6FE_0%,#F8FCFF_52%,#FFF8E7_100%)]'
        }`}
      >
        {/* Clean Ambient Clean-Energy Radial Lighting (Zero Blur) */}
        <div
          className="absolute inset-0"
          style={{
            background: isNight
              ? 'radial-gradient(circle at 50% 48%, rgba(235,247,255,0.22) 0%, rgba(56,189,248,0.09) 38%, transparent 66%), radial-gradient(circle at 18% 18%, rgba(34,197,94,0.12) 0%, transparent 48%), radial-gradient(circle at 84% 82%, rgba(232,199,122,0.14) 0%, transparent 50%)'
              : 'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.92) 0%, rgba(237,247,255,0.45) 40%, transparent 70%), radial-gradient(circle at 14% 16%, rgba(23,110,173,0.13) 0%, transparent 50%), radial-gradient(circle at 86% 84%, rgba(232,199,122,0.22) 0%, transparent 52%)',
          }}
        />

        {/* Solar & EV Dual-Energy Landscape Reveal -> Combine Sequence (Zero Blur) */}
        {!prefersReduced && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            {/* EV Mobility Visual (Left -> Center) */}
            <motion.div
              initial={{ opacity: 0, x: '-26vw', scale: 0.88 }}
              animate={
                skipping || isTraveling
                  ? { opacity: 0, scale: 0.72 }
                  : phase === 'intro'
                    ? { opacity: 0.92, x: '-19vw', scale: 0.94 }
                    : phase === 'combine'
                      ? { opacity: 0.75, x: '-4vw', scale: 0.76 }
                      : { opacity: 0, x: '0vw', scale: 0.56 }
              }
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-[140px] sm:w-[200px] md:w-[240px] aspect-[4/3] overflow-hidden rounded-tl-[48px] rounded-br-[48px] rounded-tr-[14px] rounded-bl-[14px] border-2 border-[#00A859]/55 shadow-[0_18px_40px_-12px_rgba(0,168,89,0.45)]"
            >
              <img
                src="/assets/ev/ev-hero-banner.jpg"
                alt=""
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0F5793]/45 via-transparent to-[#00A859]/25" />
            </motion.div>

            {/* Solar Energy Visual (Right -> Center) */}
            <motion.div
              initial={{ opacity: 0, x: '26vw', scale: 0.88 }}
              animate={
                skipping || isTraveling
                  ? { opacity: 0, scale: 0.72 }
                  : phase === 'intro'
                    ? { opacity: 0.92, x: '19vw', scale: 0.94 }
                    : phase === 'combine'
                      ? { opacity: 0.75, x: '4vw', scale: 0.76 }
                      : { opacity: 0, x: '0vw', scale: 0.56 }
              }
              transition={{ duration: 0.65, delay: phase === 'intro' ? 0.14 : 0, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-[140px] sm:w-[200px] md:w-[240px] aspect-[4/3] overflow-hidden rounded-tr-[48px] rounded-bl-[48px] rounded-tl-[14px] rounded-br-[14px] border-2 border-[#E8C77A]/65 shadow-[0_18px_40px_-12px_rgba(217,164,65,0.45)]"
            >
              <img
                src="/assets/solar/solar-panels-banner.jpg"
                alt=""
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-tl from-[#D9A441]/35 via-transparent to-[#FFF3D9]/25" />
            </motion.div>
          </div>
        )}

        {/* Crisp Architectural 3D Orbital Rings Behind Logo (Fade cleanly before travel) */}
        <motion.div
          animate={{ opacity: showStageDecor ? 1 : 0, scale: showStageDecor ? 1 : 0.9 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 600 600"
            className="h-[min(86vw,540px)] w-[min(86vw,540px)] overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="viya3dArcBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#22C55E" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#D9A441" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <motion.circle
              cx="300"
              cy="300"
              r="212"
              fill="none"
              stroke="url(#viya3dArcBlue)"
              strokeWidth="1.25"
              strokeDasharray="10 14"
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '300px 300px' }}
            />
            <motion.circle
              cx="300"
              cy="300"
              r="254"
              fill="none"
              stroke={isNight ? 'rgba(125,211,252,0.16)' : 'rgba(23,110,173,0.14)'}
              strokeWidth="1"
              animate={prefersReduced ? undefined : { rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '300px 300px' }}
            />
          </svg>
        </motion.div>
      </motion.div>

      {/* Accessible Icon-Only Skip Button (Zero Blur, Zero Animated Text) */}
      {!skipping && !isTraveling && (
        <button
          type="button"
          onClick={triggerSkip}
          aria-label="Skip logo animation"
          title="Skip"
          className={`fixed top-4 right-4 sm:top-6 sm:right-6 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
            isNight
              ? 'border-sky-300/35 bg-[#102944]/85 text-sky-100 hover:bg-[#173A5E]'
              : 'border-[#176EAD]/25 bg-white/85 text-[#153A59] hover:bg-white shadow-sm'
          }`}
        >
          <SkipForward className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {/* Center Stage -> Exact Top-Left Header Travel Layer */}
      <div
        className="relative z-20 flex h-full w-full items-center justify-center pointer-events-none"
        style={{ perspective: `${perspectivePx}px` }}
      >
        {/* Dynamic Studio Floor Reflection Shadow (Pure Radial Gradient, Zero Blur) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.75 }}
          animate={
            skipping || isTraveling
              ? { opacity: 0, scaleX: 0.45 }
              : phase === 'intro'
                ? { opacity: 0.68, scaleX: 0.92, x: -8 }
                : { opacity: [0.68, 0.85, 0.72], scaleX: [0.92, 1.04, 0.96], x: [-8, 10, 0] }
          }
          transition={{
            duration: phase === 'rotate3d' ? 0.96 : 0.42,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            width: Math.round(stageWidth * 0.82),
            height: Math.round(stageHeight * 0.14),
            transform: `translateY(${Math.round(stageHeight * 0.62)}px)`,
            background: isNight
              ? 'radial-gradient(ellipse at center, rgba(4,12,24,0.62) 0%, rgba(4,12,24,0.22) 52%, transparent 74%)'
              : 'radial-gradient(ellipse at center, rgba(21,58,89,0.22) 0%, rgba(21,58,89,0.08) 52%, transparent 74%)',
          }}
          className="pointer-events-none absolute rounded-full"
        />

        {/* 3D Sculptural Viya Logo Container */}
        <motion.div
          initial={
            prefersReduced
              ? { opacity: 1, scale: 1, x: 0, y: 0, rotateX: 0, rotateY: 0, rotateZ: 0 }
              : { opacity: 0, scale: 0.72, x: 0, y: 12, rotateX: 18, rotateY: -44, rotateZ: -3 }
          }
          animate={
            skipping
              ? { opacity: 0, scale: 0.92 }
              : phase === 'intro'
                ? { opacity: 0.88, scale: 0.86, x: 0, y: 8, rotateX: 12, rotateY: -24, rotateZ: -2 }
                : phase === 'combine'
                  ? { opacity: 1, scale: 1, x: 0, y: 0, rotateX: 7, rotateY: -14, rotateZ: 0 }
                  : phase === 'rotate3d'
                  ? {
                      opacity: 1,
                      scale: [1, 1.08, 1.03],
                      x: 0,
                      y: 0,
                      rotateX: [7, -10, 8, 0],
                      rotateY: [-14, 180, 360],
                      rotateZ: [0, 1.6, 0],
                    }
                  : {
                      opacity: 1,
                      scale: travelTarget.scale,
                      x: travelTarget.x,
                      y: travelTarget.y,
                      rotateX: [0, 6, 0],
                      rotateY: [360, 352, 360],
                      rotateZ: 0,
                    }
          }
          transition={
            skipping
              ? { duration: 0.18, ease: 'easeOut' }
              : phase === 'intro'
                ? { duration: 0.56, ease: [0.16, 1, 0.3, 1] }
                : phase === 'rotate3d'
                  ? { duration: 0.96, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.92, ease: [0.22, 1, 0.36, 1] }
          }
          style={{
            width: stageWidth,
            height: stageHeight,
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'visible',
            transformOrigin: 'center center',
            willChange: 'transform, opacity',
          }}
          className="relative"
        >
          {/* Rear 3D Z-Extrusion Depth Layers (Fade cleanly before settling flat) */}
          {[
            { z: -6, opacity: 0.12, filter: 'brightness(0.4) contrast(1.2)' },
            { z: -4, opacity: 0.2, filter: 'brightness(0.55) contrast(1.15)' },
            { z: -2, opacity: 0.3, filter: 'brightness(0.72) contrast(1.1)' },
          ].map((layer, idx) => (
            <motion.img
              key={idx}
              src={transparentLogoSrc}
              alt=""
              aria-hidden="true"
              draggable={false}
              animate={{ opacity: isTraveling ? 0 : layer.opacity }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              style={{
                transform: `translateZ(${layer.z}px)`,
                filter: layer.filter,
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none"
            />
          ))}

          {/* Primary Sharp Transparent Front Face */}
          <img
            src={transparentLogoSrc}
            alt="Viya Electric Private Limited"
            draggable={false}
            style={{ transform: 'translateZ(4px)', backfaceVisibility: 'visible' }}
            className="relative h-full w-full object-contain select-none"
          />

          {/* Metallic Specular Reflection Sweep Strictly Masked to Logo Silhouette */}
          {!prefersReduced && (
            <div
              aria-hidden="true"
              style={{
                transform: 'translateZ(5px)',
                WebkitMaskImage: `url("${transparentLogoSrc}")`,
                maskImage: `url("${transparentLogoSrc}")`,
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <motion.div
                initial={{ x: '-130%' }}
                animate={
                  phase === 'rotate3d'
                    ? { x: ['-130%', '145%'] }
                    : isTraveling
                      ? { x: '145%' }
                      : { x: '-130%' }
                }
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-3/4 bg-[linear-gradient(110deg,transparent_22%,rgba(255,255,255,0.52)_46%,rgba(253,230,138,0.38)_54%,transparent_76%)]"
              />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
