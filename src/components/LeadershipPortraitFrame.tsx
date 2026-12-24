import React, { useEffect, useRef } from 'react';
import { animate, motion } from 'framer-motion';
import { SafeImage } from './SafeImage';
import { VIYA_EASE } from './MotionPrimitives';

export type LeadershipAccent = 'ev' | 'solar';

interface LeadershipPortraitFrameProps {
  src: string;
  alt: string;
  photoClassName: string;
  accent: LeadershipAccent;
  index: number;
  reducedMotion: boolean;
}

const ACCENT_THEMES: Record<
  LeadershipAccent,
  {
    frameBorder: string;
    frameSurface: string;
    frameShadow: string;
    focusRing: string;
    curtainEdgeGradient: string;
    sweepGradient: string;
    cornerHighlight: string;
  }
> = {
  ev: {
    frameBorder: 'border-[#BFE5CC] group-hover/portrait:border-[#00A651]/55',
    frameSurface: 'bg-gradient-to-b from-[#EFFBF3] via-[#E5F6EB] to-[#D2EEDF]',
    frameShadow:
      'shadow-[0_18px_40px_-14px_rgba(4,120,59,0.22)] hover:shadow-[0_24px_50px_-14px_rgba(4,166,120,0.3)]',
    focusRing: 'focus-visible:outline-[#04783B]',
    curtainEdgeGradient:
      'bg-gradient-to-r from-[#04783B] via-[#0D9488] to-[#76C822]',
    sweepGradient:
      'bg-gradient-to-r from-transparent via-[#A7F3D0]/40 to-transparent',
    cornerHighlight: 'from-[#00A651]/18 via-[#14B8A6]/10 to-transparent',
  },
  solar: {
    frameBorder: 'border-[#D5E1EC] group-hover/portrait:border-[#E3A02B]/60',
    frameSurface: 'bg-gradient-to-b from-[#FCFBF6] via-[#F2F7FC] to-[#E6EFF8]',
    frameShadow:
      'shadow-[0_18px_40px_-14px_rgba(14,41,75,0.2)] hover:shadow-[0_24px_50px_-14px_rgba(24,78,138,0.28)]',
    focusRing: 'focus-visible:outline-[#184E8A]',
    curtainEdgeGradient:
      'bg-gradient-to-r from-[#184E8A] via-[#739A32] to-[#F3C852]',
    sweepGradient:
      'bg-gradient-to-r from-transparent via-[#FFE8A3]/42 to-transparent',
    cornerHighlight: 'from-[#F3C852]/20 via-[#739A32]/10 to-transparent',
  },
};

/**
 * Shared signature "Elegant Cinematic Image Reveal" frame used across
 * EV and Solar Leadership pages with identical motion physics and
 * division-specific brand accent colors.
 */
export function LeadershipPortraitFrame({
  src,
  alt,
  photoClassName,
  accent,
  index,
  reducedMotion,
}: LeadershipPortraitFrameProps) {
  const theme = ACCENT_THEMES[accent];
  const mediaRef = useRef<HTMLDivElement>(null);
  const clickZoomRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    return () => {
      clickZoomRef.current?.stop();
    };
  }, []);

  const handlePortraitClick = () => {
    if (reducedMotion || !mediaRef.current) return;
    clickZoomRef.current?.stop();
    clickZoomRef.current = animate(
      mediaRef.current,
      { scale: [1.055, 1] },
      { duration: 0.68, ease: VIYA_EASE }
    );
  };

  const revealDelay = 0.08 + index * 0.1;

  return (
    <div className="relative w-[240px] min-[375px]:w-[264px] sm:w-[292px] lg:w-[310px] xl:w-[336px] h-[292px] min-[375px]:h-[314px] sm:h-[344px] lg:h-[368px] xl:h-[396px]">
      <motion.div
        initial={
          reducedMotion
            ? { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }
            : { opacity: 0, y: 14, clipPath: 'inset(0 0 100% 0)' }
        }
        whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.84, delay: revealDelay, ease: VIYA_EASE }}
        className="relative h-full w-full"
      >
        <button
          type="button"
          onClick={handlePortraitClick}
          aria-label={`Highlight portrait of ${alt}`}
          className={`group/portrait relative block h-full w-full overflow-hidden rounded-2xl border ${theme.frameBorder} ${theme.frameSurface} ${theme.frameShadow} cursor-pointer touch-manipulation transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 focus-visible:outline-2 ${theme.focusRing} focus-visible:outline-offset-4`}
        >
          {/* Subtle top-left hover ambient edge tint strictly inside the frame */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-br ${theme.cornerHighlight} opacity-0 transition-opacity duration-500 group-hover/portrait:opacity-100`}
          />

          {/* Stage 2: Gentle zoom-in that settles naturally into resting position */}
          <motion.div
            ref={mediaRef}
            initial={reducedMotion ? { scale: 1 } : { scale: 0.97 }}
            whileInView={
              reducedMotion
                ? { scale: 1 }
                : { scale: [0.97, 1.032, 1] }
            }
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 1.25,
              times: [0, 0.52, 1],
              delay: revealDelay + 0.08,
              ease: VIYA_EASE,
            }}
            className="h-full w-full origin-center will-change-transform"
          >
            <SafeImage
              src={src}
              alt={alt}
              loading="eager"
              className={photoClassName}
            />
          </motion.div>

          {/* Stage 1 leading luminous curtain edge during wipe */}
          {!reducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ top: '-2%', opacity: 0 }}
              whileInView={{ top: '102%', opacity: [0, 0.95, 0] }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.84,
                times: [0, 0.35, 1],
                delay: revealDelay,
                ease: VIYA_EASE,
              }}
              className={`pointer-events-none absolute inset-x-0 z-20 h-[3px] ${theme.curtainEdgeGradient}`}
            />
          )}

          {/* Stage 3 subtle branded light sweep across revealed portrait */}
          {!reducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ x: '-130%', opacity: 0 }}
              whileInView={{ x: '250%', opacity: [0, 0.85, 0] }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.95,
                delay: revealDelay + 0.34,
                ease: VIYA_EASE,
              }}
              className={`pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 skew-x-[-20deg] ${theme.sweepGradient}`}
            />
          )}
        </button>
      </motion.div>
    </div>
  );
}
