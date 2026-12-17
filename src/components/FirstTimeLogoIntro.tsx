import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { TransparentViyaLogo } from './TransparentViyaLogo';

export const VIYA_INTRO_STORAGE_KEY = 'viya_intro_seen_v1';

export function FirstTimeLogoIntro({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef(false);
  const startedRef = useRef(false);

  const [targetDelta, setTargetDelta] = useState<{
    dx: number;
    dy: number;
    ready: boolean;
  }>({
    dx: 0,
    dy: 0,
    ready: false,
  });

  const isSmallScreen =
    typeof window !== 'undefined' ? window.innerWidth < 640 : false;
  const centerScale = isSmallScreen ? 1.55 : 2.05;

  // Single synchronized 0 -> 1 timeline:
  // 0.00 -> 0.42: Center 3D horizontal + vertical perspective introduction
  // 0.42 -> 1.00: Smooth travel to top-left header position + scale settle + Portal reveal
  const progress = useMotionValue(0);

  const x = useTransform(progress, [0, 0.4, 1], [0, 0, targetDelta.dx]);
  const y = useTransform(progress, [0, 0.4, 1], [0, 0, targetDelta.dy]);
  const scale = useTransform(progress, [0, 0.35, 1], [centerScale, centerScale * 0.96, 1]);
  const rotateX = useTransform(progress, [0, 0.24, 0.55, 1], [14, -12, 8, 0]);
  const rotateY = useTransform(progress, [0, 0.45, 0.92, 1], [-18, 220, 360, 360]);
  const backdropOpacity = useTransform(progress, [0, 0.45, 0.95, 1], [1, 1, 0.08, 0]);

  const logoTransform = useMotionTemplate`perspective(1100px) translate3d(${x}px, ${y}px, 0px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const measureTarget = useCallback(() => {
    const targetEl = document.getElementById('viya-header-logo-target');
    const overlayEl = overlayRef.current;
    if (!targetEl || !overlayEl) return;

    const targetRect = targetEl.getBoundingClientRect();
    const overlayRect = overlayEl.getBoundingClientRect();
    if (targetRect.width === 0 || targetRect.height === 0) return;

    const centerX = overlayRect.left + overlayRect.width / 2;
    const centerY = overlayRect.top + overlayRect.height / 2;
    const targetCenterX = targetRect.left + targetRect.width / 2;
    const targetCenterY = targetRect.top + targetRect.height / 2;

    setTargetDelta({
      dx: targetCenterX - centerX,
      dy: targetCenterY - centerY,
      ready: true,
    });
  }, []);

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
    if (prefersReducedMotion) {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
      return;
    }

    if (!targetDelta.ready || startedRef.current) return;
    startedRef.current = true;

    const controls = animate(progress, 1, {
      duration: 2.25,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      },
    });

    return () => controls.stop();
  }, [prefersReducedMotion, targetDelta.ready, progress, onComplete]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none"
    >
      {/* Clean Theme-Adaptive Backdrop Revealing Main Portal Behind Moving Logo */}
      <motion.div
        style={{ opacity: backdropOpacity }}
        className="absolute inset-0 bg-gradient-to-br from-[#F4FAFF] via-[#F6FAF9] to-[#FFF9EE] dark:from-[#182E44] dark:via-[#1D354E] dark:to-[#24405D]"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 sm:h-[26rem] sm:w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(23,110,173,0.16)_0%,rgba(232,199,122,0.12)_48%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(59,163,232,0.22)_0%,rgba(232,199,122,0.10)_48%,transparent_72%)]" />
      </motion.div>

      {/* Transparent Crisp 3D Rotating Viya Logo (No White Box, No Border, No Blur) */}
      <motion.div
        style={{
          transform: logoTransform,
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'visible',
        }}
        className="relative z-20 h-14 sm:h-16 md:h-[68px] w-auto flex items-center justify-center shrink-0 will-change-transform"
      >
        <TransparentViyaLogo
          alt="Viya Electric Private Limited"
          onLoad={measureTarget}
          style={{ backfaceVisibility: 'visible' }}
          className="relative z-10 h-full w-auto object-contain block drop-shadow-[0_14px_26px_rgba(15,55,92,0.22)] dark:drop-shadow-[0_14px_28px_rgba(255,255,255,0.22)]"
        />
      </motion.div>
    </div>
  );
}
