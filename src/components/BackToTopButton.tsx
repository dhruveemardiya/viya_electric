import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { DivisionType } from '../data/siteData';
import { VIYA_EASE } from './MotionPrimitives';

const SCROLL_THRESHOLD_PX = 280;

const SECTION_STYLES: Record<DivisionType, string> = {
  portal:
    'bg-gradient-to-br from-[#1B314B] via-[#0D69AD] to-[#7A9B43] text-white border-[#9BC155]/45 shadow-[0_10px_26px_-8px_rgba(27,49,75,0.45)] hover:shadow-[0_14px_30px_-6px_rgba(13,105,173,0.55)] focus-visible:ring-[#7A9B43]',
  ev:
    'bg-gradient-to-br from-[#04783B] via-[#00A651] to-[#76C822] text-white border-[#86EFAC]/55 shadow-[0_10px_26px_-8px_rgba(0,166,81,0.48)] hover:shadow-[0_14px_30px_-6px_rgba(0,166,81,0.65)] focus-visible:ring-[#76C822]',
  solar:
    'bg-gradient-to-br from-[#FFF8E8] via-[#F3D18B] to-[#D9A441] dark:from-[#E8C77A] dark:to-[#C68E28] text-[#292A26] border-[#D9A441]/60 dark:border-[#FFF3D9]/45 shadow-[0_10px_26px_-8px_rgba(184,134,45,0.45)] hover:shadow-[0_14px_30px_-6px_rgba(217,164,65,0.6)] focus-visible:ring-[#D9A441]',
};

export function BackToTopButton({
  section,
  hidden = false,
}: {
  section: DivisionType;
  hidden?: boolean;
}) {
  const prefersReduced = !!useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD_PX);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.button
          key="viya-back-to-top"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 }}
          transition={{ duration: prefersReduced ? 0.15 : 0.24, ease: VIYA_EASE }}
          whileHover={prefersReduced ? undefined : { y: -2, scale: 1.05 }}
          whileTap={prefersReduced ? undefined : { scale: 0.95 }}
          className={`fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer ${SECTION_STYLES[section]}`}
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
