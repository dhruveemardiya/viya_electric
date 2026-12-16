import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Sparkles,
  Sun,
  Target,
  Zap,
} from 'lucide-react';
import { COMPANY_INFO, DivisionType, HeroSlide, PORTAL_HERO_SLIDES } from '../data/siteData';
import { COMPANY_OVERVIEW } from '../data/evData';
import { SafeImage } from '../components/SafeImage';
import { InquiryForm } from '../components/InquiryForm';
import { NumbersSection } from '../components/MetricsSection';
import {
  AmbientDivisionField,
  ClipReveal,
  ImageMaskReveal,
  ParallaxFrame,
  TiltSurface,
  VIYA_EASE,
} from '../components/MotionPrimitives';
import evDivisionImg from '../assets/images/division_ev_showcase_1797416547985.jpg';
import solarDivisionImg from '../assets/images/division_solar_showcase_1797416550266.jpg';

const SLIDE_DURATION_MS = 4800;

function SlideBadgeIcon({ icon }: { icon: HeroSlide['badgeIcon'] }) {
  if (icon === 'zap') return <Zap className="h-3.5 w-3.5" />;
  if (icon === 'sun') return <Sun className="h-3.5 w-3.5" />;
  return <Sparkles className="h-3.5 w-3.5" />;
}

function HeroSlideHeadline({
  prefix,
  highlight,
  suffix,
  slideId,
  accent,
  prefersReducedMotion,
}: {
  prefix: string;
  highlight: string;
  suffix: string;
  slideId: string;
  accent: HeroSlide['accent'];
  prefersReducedMotion: boolean;
}) {
  const words = [
    ...prefix.split(' ').map((w) => ({ word: w, isHighlight: false })),
    ...highlight.split(' ').map((w) => ({ word: w, isHighlight: true })),
    ...(suffix ? suffix.split(' ').map((w) => ({ word: w, isHighlight: false })) : []),
  ];

  const highlightClass =
    accent === 'solar'
      ? 'bg-gradient-to-r from-[#B8862D] via-[#D9A441] to-[#E8C77A] dark:from-[#FFF3D9] dark:via-[#F3D18B] dark:to-[#E8C77A] bg-clip-text text-transparent'
      : accent === 'ev'
        ? 'bg-gradient-to-r from-[#0F5793] via-[#176EAD] to-[#00A859] dark:from-[#5CC8FF] dark:via-[#3BA3E8] dark:to-[#1FD17A] bg-clip-text text-transparent'
        : 'bg-gradient-to-r from-[#0F5793] via-[#00A859] to-[#D9A441] dark:from-[#5CC8FF] dark:via-[#1FD17A] dark:to-[#E8C77A] bg-clip-text text-transparent';

  return (
    <h1
      key={slideId}
      className="text-3xl sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem] font-extrabold leading-[1.18] tracking-tight text-[#103253] dark:text-white max-w-3xl"
    >
      {words.map((item, idx) => (
        <span
          key={`${slideId}-${idx}-${item.word}`}
          className="inline-block overflow-hidden align-bottom mr-[0.25em] pb-[0.18em] -mb-[0.12em]"
        >
          <motion.span
            initial={!prefersReducedMotion && { y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { y: '-35%', opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.5,
              delay: prefersReducedMotion ? 0 : 0.06 + idx * 0.045,
              ease: VIYA_EASE,
            }}
            className={`inline-block pb-[0.04em] ${
              item.isHighlight ? highlightClass : 'text-[#103253] dark:text-white'
            }`}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function HeroActionButton({
  to,
  label,
  variant,
  accent,
  onSwitchDivision,
}: {
  to: string;
  label: string;
  variant: 'primary' | 'secondary';
  accent: HeroSlide['accent'];
  onSwitchDivision?: (target: DivisionType) => void;
}) {
  const isAnchor = to.startsWith('#');
  const divisionTarget: DivisionType | null =
    to === '/ev/' ? 'ev' : to === '/solar/' ? 'solar' : null;
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isAnchor) return;
    const el = document.getElementById(to.slice(1));
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const cls = `inline-flex items-center justify-center gap-2 rounded-xl px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0 ${
    variant === 'primary'
      ? accent === 'solar'
        ? 'bg-gradient-to-r from-[#E8C77A] to-[#D9AD59] hover:brightness-105 text-[#292A26] shadow-[0_12px_28px_-8px_rgba(217,164,65,0.45)]'
        : 'bg-gradient-to-r from-[#0F5793] via-[#176EAD] to-[#00A859] hover:brightness-105 text-white shadow-[0_12px_28px_-8px_rgba(15,87,147,0.45)]'
      : 'border border-[#B7D7F2] dark:border-white/25 bg-white/85 dark:bg-white/10 text-[#103253] dark:text-white hover:border-[#1677C8] dark:hover:border-[#55B5F2] hover:bg-white dark:hover:bg-white/15 backdrop-blur-md'
  }`;

  return isAnchor ? (
    <a href={to} onClick={handleAnchor} className={cls}>
      <span>{label}</span>
      {variant === 'primary' && <ArrowRight className="h-4 w-4" />}
    </a>
  ) : (
    <Link
      to={to}
      onClick={(e) => {
        if (divisionTarget && onSwitchDivision) {
          e.preventDefault();
          onSwitchDivision(divisionTarget);
        }
      }}
      className={cls}
    >
      <span>{label}</span>
      {variant === 'primary' && <ArrowRight className="h-4 w-4" />}
    </Link>
  );
}

function PortalHeroCarousel({
  resetToken = 0,
  onSwitchDivision,
}: {
  resetToken?: number;
  onSwitchDivision?: (target: DivisionType) => void;
}) {
  const prefersReduced = !!useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [resetToken]);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % PORTAL_HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + PORTAL_HERO_SLIDES.length) % PORTAL_HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(nextSlide, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex, nextSlide]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') nextSlide();
    else if (e.key === 'ArrowLeft') prevSlide();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX === 'number') {
      const diff = endX - touchStartRef.current;
      if (Math.abs(diff) >= 45) {
        if (diff < 0) nextSlide();
        else prevSlide();
      }
    }
    touchStartRef.current = null;
  };

  const slide = PORTAL_HERO_SLIDES[activeIndex];
  const badgeClasses =
    slide.accent === 'solar'
      ? 'border-[#E8C77A]/60 bg-[#FFF8EC]/92 text-[#8F641D] dark:border-[#E8C77A]/40 dark:bg-[#2E4E6E]/85 dark:text-[#FFF3D9]'
      : slide.accent === 'ev'
        ? 'border-[#00A859]/35 bg-[#ECF8F3]/92 text-[#007A40] dark:border-[#1FD17A]/35 dark:bg-[#24405D]/85 dark:text-[#A7F3D0]'
        : 'border-[#38A9E8]/40 bg-white/92 text-[#0F375C] dark:border-[#E8C77A]/35 dark:bg-[#24405D]/85 dark:text-[#FFF3D9]';

  return (
    <section
      aria-label="Viya Electric Featured Hero Showcase"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[84svh] sm:min-h-[88svh] lg:min-h-[92svh] w-full overflow-hidden bg-[#FCFDFD] dark:bg-[#1D354E] flex flex-col justify-between pt-20 sm:pt-24 focus:outline-none"
    >
      <div className="absolute inset-0">
        {PORTAL_HERO_SLIDES.map((s, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <motion.div
              key={s.id}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: prefersReduced ? 1 : isCurrent ? 1.01 : 1.08,
              }}
              transition={{
                opacity: { duration: prefersReduced ? 0 : 0.85, ease: VIYA_EASE },
                scale: { duration: prefersReduced ? 0 : 6.2, ease: 'easeOut' },
              }}
              className="absolute inset-0 pointer-events-none will-change-transform"
              aria-hidden={!isCurrent}
            >
              <SafeImage
                src={s.imageSrc}
                alt={s.imageAlt}
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          );
        })}

        <div className="absolute inset-0 bg-gradient-to-r from-[#FCFDFD]/95 via-[#F4F9F9]/84 to-[#FFF8EC]/28 dark:from-[#1D354E]/93 dark:via-[#24405D]/78 dark:to-[#1D354E]/40 transition-colors duration-300" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FCFDFD]/90 via-transparent to-[#FFF8EC]/40 dark:from-[#1D354E]/90 dark:via-transparent dark:to-[#1D354E]/42 transition-colors duration-300" />

        <div
          aria-hidden="true"
          className={`absolute -left-24 top-1/3 h-80 w-80 sm:h-96 sm:w-96 rounded-full blur-[110px] pointer-events-none transition-colors duration-700 ${
            slide.accent === 'solar'
              ? 'bg-[#E8C77A]/24 dark:bg-[#E8C77A]/18'
              : slide.accent === 'ev'
                ? 'bg-[#00A859]/18 dark:bg-[#1FD17A]/16'
                : 'bg-[#176EAD]/18 dark:bg-[#3BA3E8]/20'
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 top-1/4 h-72 w-72 sm:h-88 sm:w-88 rounded-full bg-[#E8C77A]/16 dark:bg-[#E8C77A]/12 blur-[110px] pointer-events-none"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-8 sm:py-12 lg:py-14">
        <div className="max-w-4xl w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={!prefersReduced && { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: prefersReduced ? 0 : 0.35 }}
            >
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md shadow-sm mb-5 ${badgeClasses}`}
              >
                <SlideBadgeIcon icon={slide.badgeIcon} />
                <span>{slide.badge}</span>
              </div>

              <HeroSlideHeadline
                prefix={slide.titlePrefix}
                highlight={slide.titleHighlight}
                suffix={slide.titleSuffix}
                slideId={slide.id}
                accent={slide.accent}
                prefersReducedMotion={prefersReduced}
              />

              <motion.p
                initial={!prefersReduced && { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.45,
                  delay: prefersReduced ? 0 : 0.22,
                  ease: VIYA_EASE,
                }}
                className="mt-4 sm:mt-5 text-base sm:text-lg lg:text-xl font-medium text-[#29445F] dark:text-sky-100/95 max-w-2xl leading-relaxed"
              >
                {slide.summary}
              </motion.p>

              <motion.div
                initial={!prefersReduced && { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.45,
                  delay: prefersReduced ? 0 : 0.3,
                  ease: VIYA_EASE,
                }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <HeroActionButton
                  to={slide.primaryCta.to}
                  label={slide.primaryCta.label}
                  variant="primary"
                  accent={slide.accent}
                  onSwitchDivision={onSwitchDivision}
                />
                <HeroActionButton
                  to={slide.secondaryCta.to}
                  label={slide.secondaryCta.label}
                  variant="secondary"
                  accent={slide.accent}
                  onSwitchDivision={onSwitchDivision}
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex items-center gap-2 rounded-full border border-[#CBE0F3] dark:border-white/18 bg-white/85 dark:bg-[#081524]/60 px-3 py-2 backdrop-blur-md shadow-md"
          role="tablist"
          aria-label="Select hero slide"
        >
          {PORTAL_HERO_SLIDES.map((s, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Go to slide ${idx + 1}: ${s.titleHighlight}`}
                onClick={() => setActiveIndex(idx)}
                className={`relative h-2.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                  selected
                    ? 'w-10 sm:w-12 bg-[#D5E8F7] dark:bg-white/25'
                    : 'w-2.5 bg-[#B8D4EC] hover:bg-[#1677C8]/60 dark:bg-white/35 dark:hover:bg-white/60'
                }`}
              >
                {selected && (
                  <motion.span
                    key={`progress-${s.id}-${paused ? 'paused' : 'running'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? 0.5 : 1 }}
                    transition={{
                      duration: prefersReduced ? 0 : SLIDE_DURATION_MS / 1000,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: 'left center' }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#1677C8] to-[#38A9E8] dark:from-[#55B5F2] dark:to-[#7DD3FC]"
                  />
                )}
              </button>
            );
          })}
          <span className="ml-1.5 text-[11px] font-bold tabular-nums text-[#103253] dark:text-sky-100/90">
            {slide.slideNumber} / 0{PORTAL_HERO_SLIDES.length}
          </span>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBE0F3] dark:border-white/18 bg-white/85 dark:bg-[#081524]/60 p-1.5 backdrop-blur-md shadow-md">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E8F7] dark:border-white/15 bg-[#F4FAFF] dark:bg-white/10 hover:bg-[#1677C8] hover:border-[#1677C8] dark:hover:bg-[#176EAD] dark:hover:border-[#55B5F2]/60 text-[#103253] hover:text-white dark:text-white/90 transition-all cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E8F7] dark:border-white/15 bg-[#F4FAFF] dark:bg-white/10 hover:bg-[#1677C8] hover:border-[#1677C8] dark:hover:bg-[#176EAD] dark:hover:border-[#55B5F2]/60 text-[#103253] hover:text-white dark:text-white/90 transition-all cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function PortalSplitOpening({ triggerKey = 0 }: { triggerKey?: number }) {
  const prefersReduced = !!useReducedMotion();
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>(
    prefersReduced ? 'done' : 'closed'
  );

  useEffect(() => {
    if (prefersReduced) {
      setPhase('done');
      return;
    }
    setPhase('closed');
    const t1 = window.setTimeout(() => setPhase('opening'), 340);
    const t2 = window.setTimeout(() => setPhase('done'), 1180);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [triggerKey, prefersReduced]);

  if (phase === 'done') return null;
  const opening = phase === 'opening';

  return (
    <AnimatePresence>
      <motion.div
        key={`portal-split-opening-${triggerKey}`}
        aria-hidden="true"
        onClick={() => setPhase('done')}
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ perspective: '1400px' }}
        className="fixed inset-0 z-[95] flex overflow-hidden select-none cursor-pointer"
      >
        <motion.div
          initial={{ x: '0%', rotateY: 0 }}
          animate={opening ? { x: '-104%', rotateY: 10 } : { x: '0%', rotateY: 0 }}
          transition={{ duration: 0.78, ease: [0.77, 0, 0.175, 1] }}
          style={{ transformOrigin: 'left center' }}
          className="relative w-1/2 h-full overflow-hidden bg-[#0A1E34] border-r border-sky-300/35 shadow-[16px_0_48px_rgba(6,18,32,0.55)]"
        >
          <SafeImage
            src="/assets/ev/ev-hero-banner.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#081728]/90 via-[#102E4F]/82 to-[#176EAD]/70" />
          <div className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full border border-dashed border-sky-300/25 opacity-70" />
          <motion.div
            initial={{ x: '-40%', opacity: 0 }}
            animate={{ x: '120%', opacity: [0, 0.55, 0] }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-sky-300/25 to-transparent"
          />
          <div className="relative z-10 flex h-full flex-col items-center justify-end pb-14 px-3 text-center sm:pb-0 sm:items-end sm:justify-center sm:pr-24 lg:pr-28 sm:text-right">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 px-3 py-1 text-[10px] sm:text-xs font-semibold tracking-[0.18em] text-sky-200 uppercase mb-3">
              <Zap className="h-3.5 w-3.5 text-[#55B5F2]" />
              <span>Electric Mobility</span>
            </div>
            <div className="rounded-xl bg-white/95 px-3.5 py-2 sm:px-5 sm:py-3 shadow-xl">
              <img
                src="/assets/ev/viya-ev-logo.png"
                alt="Viya EV Solutions"
                className="h-4 sm:h-6 w-auto object-contain"
              />
            </div>
            <p className="mt-2.5 hidden sm:block text-xs sm:text-sm font-medium text-sky-100/85 max-w-[220px]">
              Smart AC, DC CCS2 &amp; Public EV Charging
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: '0%', rotateY: 0 }}
          animate={opening ? { x: '104%', rotateY: -10 } : { x: '0%', rotateY: 0 }}
          transition={{ duration: 0.78, ease: [0.77, 0, 0.175, 1] }}
          style={{ transformOrigin: 'right center' }}
          className="relative w-1/2 h-full overflow-hidden bg-[#0D233B] border-l border-amber-300/35 shadow-[-16px_0_48px_rgba(6,18,32,0.55)]"
        >
          <SafeImage
            src="/assets/solar/solar-hero-ground-mount.webp"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-bl from-[#081728]/90 via-[#123254]/82 to-[#176EAD]/68" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(125,211,252,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.4) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <motion.div
            initial={{ x: '120%', opacity: 0 }}
            animate={{ x: '-40%', opacity: [0, 0.5, 0] }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-amber-200/25 to-transparent"
          />
          <div className="relative z-10 flex h-full flex-col items-center justify-end pb-14 px-3 text-center sm:pb-0 sm:items-start sm:justify-center sm:pl-24 lg:pl-28 sm:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-amber-300/35 px-3 py-1 text-[10px] sm:text-xs font-semibold tracking-[0.18em] text-amber-100 uppercase mb-3">
              <Sun className="h-3.5 w-3.5 text-amber-300" />
              <span>Renewable Energy</span>
            </div>
            <div className="rounded-xl bg-white/95 px-3.5 py-2 sm:px-5 sm:py-3 shadow-xl">
              <img
                src="/assets/solar/viya-solar-logo.png"
                alt="Viya Solar Solutions"
                className="h-5 sm:h-7 w-auto object-contain"
              />
            </div>
            <p className="mt-2.5 hidden sm:block text-xs sm:text-sm font-medium text-sky-100/85 max-w-[220px]">
              Rooftop, Commercial &amp; Ground-Mount Solar
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={opening ? { opacity: 0, scale: 1.18 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.34, ease: VIYA_EASE }}
          className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center"
        >
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#55B5F2] to-transparent shadow-[0_0_24px_rgba(85,181,242,0.85)]" />
          <div className="relative flex flex-col items-center">
            <div className="rounded-2xl bg-white/95 px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-4 ring-[#55B5F2]/35">
              <img
                src="/assets/viya/viya-logo-white-bg.png"
                alt="Viya Electric Private Limited"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>
            <span className="mt-2.5 rounded-full bg-[#0A1D33]/90 border border-[#55B5F2]/40 px-3 py-0.5 text-[10px] font-semibold tracking-[0.2em] text-sky-200 uppercase backdrop-blur-md">
              One Clean Energy Group
            </span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const OVERVIEW_PILLARS = [
  {
    number: '01',
    title: COMPANY_OVERVIEW.missionHeading,
    text: COMPANY_OVERVIEW.missionText,
    icon: Compass,
    gradient: 'from-[#176EAD] via-[#3199D5] to-[#7DD3FC]',
    glowColor: 'rgba(49, 153, 213, 0.16)',
    ringColor: '#3199D5',
    hoverBorder: 'hover:border-[#3199D5]/80 dark:hover:border-[#55B5F2]/80',
  },
  {
    number: '02',
    title: COMPANY_OVERVIEW.chargingHeading,
    text: COMPANY_OVERVIEW.chargingText,
    icon: Zap,
    gradient: 'from-[#00A859] via-[#176EAD] to-[#55B5F2]',
    glowColor: 'rgba(0, 168, 89, 0.16)',
    ringColor: '#00A859',
    hoverBorder: 'hover:border-[#00A859]/80 dark:hover:border-[#1FD17A]/80',
  },
  {
    number: '03',
    title: COMPANY_OVERVIEW.aimHeading,
    text: COMPANY_OVERVIEW.aimText,
    icon: Target,
    gradient: 'from-[#D9A441] via-[#3199D5] to-[#7DD3FC]',
    glowColor: 'rgba(217, 164, 65, 0.16)',
    ringColor: '#D9A441',
    hoverBorder: 'hover:border-[#D9A441]/80 dark:hover:border-[#E8C77A]/80',
  },
];

function OverviewPillarCard({
  item,
  idx,
  cardsInView,
  prefersReduced,
}: {
  item: (typeof OVERVIEW_PILLARS)[number];
  idx: number;
  cardsInView: boolean;
  prefersReduced: boolean;
}) {
  const Icon = item.icon;
  const cardRef = useRef<HTMLElement>(null);
  const delay = idx * 0.11;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--pillar-mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--pillar-my', `${e.clientY - rect.top}px`);
  };

  const initialPos = prefersReduced
    ? { opacity: 0 }
    : idx === 0
      ? { opacity: 0, x: -20, y: 18, scale: 0.96 }
      : idx === 1
        ? { opacity: 0, x: 0, y: 26, scale: 0.95 }
        : { opacity: 0, x: 20, y: 18, scale: 0.96 };

  return (
    <motion.div
      initial={initialPos}
      animate={cardsInView ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined}
      transition={
        prefersReduced
          ? { duration: 0.25 }
          : { duration: 0.68, delay, ease: VIYA_EASE }
      }
      className="h-full"
    >
      <TiltSurface intensity={4} className="h-full">
        <article
          ref={cardRef}
          onMouseMove={handleMouseMove}
          className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D4E5F5] dark:border-[#36597B] bg-white dark:bg-[#203C59] p-6 sm:p-7 lg:p-8 shadow-[0_14px_34px_-16px_rgba(21,58,89,0.13)] dark:shadow-[0_18px_42px_-16px_rgba(6,16,28,0.62)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 ${item.hoverBorder} hover:shadow-[0_24px_48px_-14px_rgba(23,110,173,0.24)] dark:hover:shadow-[0_26px_54px_-14px_rgba(59,155,224,0.32)]`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(300px circle at var(--pillar-mx, 50%) var(--pillar-my, 25%), ${item.glowColor}, transparent 72%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r ${item.gradient} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100`}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-4">
              <div className="relative flex h-14 w-14 items-center justify-center">
                {!prefersReduced && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 56 56"
                    className="pointer-events-none absolute inset-0 h-full w-full viya-value-orbit"
                  >
                    <circle
                      cx="28"
                      cy="28"
                      r="26"
                      fill="none"
                      stroke={item.ringColor}
                      strokeOpacity="0.42"
                      strokeWidth="1.25"
                      strokeDasharray="4 6"
                    />
                  </svg>
                )}
                <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6DDF2] dark:border-[#3D658C] bg-gradient-to-br from-[#EAF3FC] to-[#DCECF9] dark:from-[#17314D] dark:to-[#274666] text-[#176EAD] dark:text-[#7DD3FC] shadow-xs transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:border-[#3199D5] dark:group-hover:border-[#7DD3FC]">
                  <Icon
                    className={`h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      idx === 0
                        ? 'group-hover:rotate-45'
                        : idx === 1
                          ? 'group-hover:-translate-y-0.5 group-hover:scale-110'
                          : 'group-hover:scale-115'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </div>

              <span className="font-mono-tech text-xl font-extrabold tracking-tight text-[#176EAD]/55 dark:text-[#7DD3FC]/60 transition-colors duration-300 group-hover:text-[#176EAD] dark:group-hover:text-[#7DD3FC]">
                {item.number}
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight viya-heading transition-colors duration-200 group-hover:text-[var(--viya-primary)]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] viya-body">
              {item.text}
            </p>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-[#E1EEF9] dark:border-[#335474]">
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#E1EEF9] dark:bg-[#17304B]">
              <motion.div
                initial={{ scaleX: prefersReduced ? 1 : 0 }}
                animate={cardsInView ? { scaleX: 1 } : undefined}
                transition={{
                  duration: prefersReduced ? 0 : 1.05,
                  delay: prefersReduced ? 0 : delay + 0.16,
                  ease: VIYA_EASE,
                }}
                className={`h-full w-full origin-left rounded-full bg-gradient-to-r ${item.gradient}`}
              />
            </div>
          </div>
        </article>
      </TiltSurface>
    </motion.div>
  );
}

function CompanyOverviewSection() {
  const topRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const topInView = useInView(topRef, { once: true, amount: 0.2 });
  const cardsInView = useInView(cardsRef, { once: true, amount: 0.2 });
  const prefersReduced = !!useReducedMotion();

  return (
    <section
      id="company-overview"
      aria-labelledby="viya-company-overview-heading"
      className="relative overflow-hidden py-20 lg:py-28 viya-surface"
    >
      <AmbientDivisionField variant="portal" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={topRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
            animate={topInView ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: prefersReduced ? 0.25 : 0.72, ease: VIYA_EASE }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#176EAD] to-[#55B5F2]" />
              <p className="text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase viya-primary-text">
                {COMPANY_INFO.tagline}
              </p>
            </div>
            <h2
              id="viya-company-overview-heading"
              className="mt-3.5 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-[1.14] tracking-tight viya-heading"
            >
              Viya Electric:{' '}
              <span className="bg-gradient-to-r from-[#176EAD] to-[#3199D5] dark:from-[#55B5F2] dark:to-[#8BD3FA] bg-clip-text text-transparent">
                Driving Sustainable Mobility
              </span>
            </h2>
            <div className="mt-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#176EAD] to-[#55B5F2]" />
            <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed viya-body">
              {COMPANY_OVERVIEW.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-[#1E3D5A] dark:text-[#E6F1FA] font-medium' : 'viya-body'}
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/ev/about-us/"
                className="group inline-flex items-center gap-2 rounded-xl viya-btn-primary px-5 py-3 text-sm font-semibold whitespace-nowrap shadow-[0_10px_24px_-10px_rgba(23,110,173,0.55)]"
              >
                <span>About Viya EV</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/solar/about-us/"
                className="group inline-flex items-center gap-2 rounded-xl viya-btn-outline px-5 py-3 text-sm font-semibold whitespace-nowrap"
              >
                <span>About Viya Solar</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
            animate={topInView ? { opacity: 1, x: 0 } : undefined}
            transition={{
              duration: prefersReduced ? 0.25 : 0.72,
              delay: prefersReduced ? 0 : 0.1,
              ease: VIYA_EASE,
            }}
            className="lg:col-span-6"
          >
            <TiltSurface intensity={4.5} className="w-full">
              <ImageMaskReveal className="group relative overflow-hidden rounded-2xl border border-[#CFE2F4] dark:border-[#36597B] bg-[#12263C] shadow-[0_22px_50px_-18px_rgba(21,58,89,0.24)] dark:shadow-[0_24px_54px_-18px_rgba(5,14,26,0.72)] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] transition-[border-color,box-shadow] duration-500 hover:border-[#3199D5]/75 dark:hover:border-[#55B5F2]/75">
                <ParallaxFrame offset={16} className="h-full w-full">
                  <SafeImage
                    src="/assets/viya/viya-office-ahmedabad.jpg"
                    alt="Viya Electric Private Limited Corporate Office Ahmedabad"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </ParallaxFrame>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/16 to-transparent transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00A859] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081728]/90 via-[#0C2138]/25 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 rounded-xl border border-white/20 bg-[#0A1D32]/78 backdrop-blur-md p-4 sm:p-5 shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3199D5]/25 border border-sky-300/35 text-sky-300 transition-transform duration-300 group-hover:scale-105">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-sky-300">
                        Corporate Headquarters
                      </p>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-white/95">
                        9th Floor, Shivoham Salister, Rajpath Rangoli Road, Bodakdev, Ahmedabad –
                        380054, Gujarat
                      </p>
                    </div>
                  </div>
                </div>
              </ImageMaskReveal>
            </TiltSurface>
          </motion.div>
        </div>

        <div ref={cardsRef} className="mt-16 lg:mt-20 pt-14 lg:pt-16 border-t viya-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {OVERVIEW_PILLARS.map((item, idx) => (
              <OverviewPillarCard
                key={item.number}
                item={item}
                idx={idx}
                cardsInView={cardsInView}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface DivisionCardSpec {
  id: 'ev' | 'solar';
  to: string;
  title: string;
  kicker: string;
  description: string;
  capabilities: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  logoSrc: string;
  logoAlt: string;
  logoHeightClass: string;
  mediaBadgeText: string;
  delay: number;
}

const DIVISION_CARDS: DivisionCardSpec[] = [
  {
    id: 'ev',
    to: '/ev/',
    title: 'EV Solutions',
    kicker: 'Electric Mobility Infrastructure',
    description:
      'The leading player in the electric vehicle (EV) industry, offering a comprehensive range of services aimed at accelerating the transition to sustainable mobility.',
    capabilities: 'AC · Hybrid · Type-2 · DC · CCS2 · Combo',
    ctaLabel: 'Explore EV',
    imageSrc: evDivisionImg,
    imageAlt: 'Electric SUV charging at a sunlit modern Viya EV fast-charging hub',
    logoSrc: '/assets/ev/viya-ev-logo.png',
    logoAlt: 'Viya EV Solutions Logo',
    logoHeightClass: 'h-4 sm:h-5',
    mediaBadgeText: '6 Certified EV Chargers',
    delay: 0.08,
  },
  {
    id: 'solar',
    to: '/solar/',
    title: 'Solar Solutions',
    kicker: 'Renewable Solar Energy & EPC',
    description:
      'The leading player in the renewable energy sector, dedicated to harnessing the power of the sun to create sustainable energy solutions.',
    capabilities: 'PM Surya Ghar · NACOF OORJA · EPC',
    ctaLabel: 'Explore Solar',
    imageSrc: solarDivisionImg,
    imageAlt: 'Commercial rooftop and ground-mount solar panel installation under warm golden sunlight',
    logoSrc: '/assets/solar/viya-solar-logo.png',
    logoAlt: 'Viya Solar Solution Logo',
    logoHeightClass: 'h-5 sm:h-6',
    mediaBadgeText: 'Ground Mount & Rooftop',
    delay: 0.18,
  },
];

function DivisionShowcaseCard({
  card,
  inView,
  prefersReduced,
  onSwitchDivision,
}: {
  card: DivisionCardSpec;
  inView: boolean;
  prefersReduced: boolean;
  onSwitchDivision?: (target: DivisionType) => void;
}) {
  const isEv = card.id === 'ev';
  const [isHovered, setIsHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 170, damping: 24, mass: 0.6 });
  const parallaxY = useSpring(rawY, { stiffness: 170, damping: 24, mass: 0.6 });

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * -14);
    rawY.set(ny * -10);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: prefersReduced ? 0.25 : 0.72,
        delay: prefersReduced ? 0 : card.delay,
        ease: VIYA_EASE,
      }}
      className="h-full"
    >
      <Link
        to={card.to}
        onClick={(e) => {
          if (onSwitchDivision) {
            e.preventDefault();
            onSwitchDivision(card.id);
          }
        }}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`${card.title} — ${card.ctaLabel}`}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white/95 dark:bg-[#1C3652]/95 transition-all duration-300 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#152B43] ${
          isEv
            ? 'border-[#C1E4D4] dark:border-[#2C5D58] hover:border-[#00A859]/80 dark:hover:border-[#1FD17A]/80 shadow-[0_14px_38px_-16px_rgba(15,87,147,0.16)] dark:shadow-[0_18px_44px_-16px_rgba(4,16,30,0.62)] hover:shadow-[0_24px_54px_-16px_rgba(0,168,89,0.24)] dark:hover:shadow-[0_24px_54px_-16px_rgba(31,209,122,0.24)] focus-visible:ring-[#00A859] dark:focus-visible:ring-[#1FD17A]'
            : 'border-[#E8DFC7] dark:border-[#5D523A] hover:border-[#D9A441]/85 dark:hover:border-[#E8C77A]/85 shadow-[0_14px_38px_-16px_rgba(21,58,89,0.15)] dark:shadow-[0_18px_44px_-16px_rgba(4,16,30,0.62)] hover:shadow-[0_24px_54px_-16px_rgba(217,164,65,0.26)] dark:hover:shadow-[0_24px_54px_-16px_rgba(232,199,122,0.25)] focus-visible:ring-[#D9A441] dark:focus-visible:ring-[#E8C77A]'
        }`}
      >
        <div
          aria-hidden="true"
          className={`h-[3px] w-full ${
            isEv
              ? 'bg-gradient-to-r from-[#0F5793] via-[#176EAD] to-[#00A859]'
              : 'bg-gradient-to-r from-[#C88E2B] via-[#E8C77A] to-[#F3D18B]'
          }`}
        />

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#DCEBF7] dark:bg-[#152B43]">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.72, scale: 1.09 }}
            animate={inView ? { opacity: 1, scale: 1.03 } : undefined}
            transition={{
              duration: prefersReduced ? 0 : 0.95,
              delay: prefersReduced ? 0 : card.delay,
              ease: VIYA_EASE,
            }}
            className="h-full w-full will-change-transform"
          >
            <motion.div
              style={prefersReduced ? undefined : { x: parallaxX, y: parallaxY }}
              animate={prefersReduced ? undefined : { scale: isHovered ? 1.06 : 1 }}
              transition={{ duration: 0.55, ease: VIYA_EASE }}
              className="h-full w-full will-change-transform"
            >
              <SafeImage
                src={card.imageSrc}
                alt={card.imageAlt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover object-center select-none"
              />
            </motion.div>
          </motion.div>

          {/* Soft atmospheric scrim along bottom for brand lockup legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D2B48]/72 via-[#12395D]/14 to-transparent dark:from-[#0A1D32]/80 dark:via-[#0F2A46]/20"
          />

          {/* Subtle luminous light gradient on hover */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
              isEv
                ? 'bg-gradient-to-tr from-[#0F5793]/20 via-transparent to-[#00A859]/16'
                : 'bg-gradient-to-tr from-[#D9A441]/20 via-transparent to-[#FFF3D6]/18'
            }`}
          />

          <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 flex items-end justify-between gap-3">
            <div className="rounded-xl bg-white/95 px-3.5 py-2 shadow-md border border-white/70">
              <SafeImage
                src={card.logoSrc}
                alt={card.logoAlt}
                className={`${card.logoHeightClass} w-auto object-contain`}
              />
            </div>
            <span className="text-xs sm:text-[13px] font-semibold text-[#F2F8FF] tracking-wide drop-shadow-[0_1px_6px_rgba(8,24,42,0.75)]">
              {card.mediaBadgeText}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <p
              className={`text-xs font-bold tracking-[0.14em] uppercase ${
                isEv
                  ? 'text-[#0F5793] dark:text-[#55B5F2]'
                  : 'text-[#9E6E19] dark:text-[#E8C77A]'
              }`}
            >
              {card.kicker}
            </p>
            <h3
              className={`mt-2 text-2xl sm:text-[1.65rem] font-extrabold tracking-tight viya-heading transition-colors duration-200 ${
                isEv
                  ? 'group-hover:text-[#0F5793] dark:group-hover:text-[#55B5F2]'
                  : 'group-hover:text-[#9E6E19] dark:group-hover:text-[#E8C77A]'
              }`}
            >
              {card.title}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed viya-body">
              {card.description}
            </p>
          </div>

          <div className="mt-7 pt-5 border-t border-[#E1EEF8] dark:border-[#2E5073] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-medium viya-muted">{card.capabilities}</span>
            <span
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-300 group-hover:brightness-105 ${
                isEv
                  ? 'bg-gradient-to-r from-[#0F5793] to-[#00A859] text-white shadow-[0_8px_20px_-6px_rgba(0,168,89,0.42)] group-hover:shadow-[0_12px_26px_-6px_rgba(0,168,89,0.54)]'
                  : 'bg-gradient-to-r from-[#C68A24] to-[#DDA846] dark:from-[#E8C77A] dark:to-[#D9AD59] text-white dark:text-[#1A222C] shadow-[0_8px_20px_-6px_rgba(217,164,65,0.42)] group-hover:shadow-[0_12px_26px_-6px_rgba(217,164,65,0.54)]'
              }`}
            >
              <span>{card.ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function CleanEnergyDivisionsSection({
  onSwitchDivision,
}: {
  onSwitchDivision?: (target: DivisionType) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.14 });
  const prefersReduced = !!useReducedMotion();

  return (
    <section
      id="divisions"
      ref={sectionRef}
      aria-labelledby="viya-divisions-heading"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 viya-surface-secondary border-b viya-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReduced ? 0.25 : 0.68, ease: VIYA_EASE }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase viya-primary-text">
            {COMPANY_INFO.legalName}
          </p>
          <h2
            id="viya-divisions-heading"
            className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] viya-heading text-balance"
          >
            Choose Your Clean Energy Division
          </h2>
          <p className="mt-4 text-base sm:text-[17px] viya-body leading-relaxed">
            Select either division to enter its dedicated website, explore our flagship charging
            products and solar installations, and switch directly between EV Solutions and Solar
            Solutions at any time.
          </p>
          <motion.div
            initial={{ scaleX: prefersReduced ? 1 : 0 }}
            animate={inView ? { scaleX: 1 } : undefined}
            transition={{
              duration: prefersReduced ? 0 : 0.85,
              delay: prefersReduced ? 0 : 0.14,
              ease: VIYA_EASE,
            }}
            className="mx-auto mt-5 h-[3px] w-24 origin-center rounded-full bg-gradient-to-r from-[#00A859] via-[#176EAD] to-[#D9A441]"
          />
        </motion.div>

        <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-10 items-stretch">
          {DIVISION_CARDS.map((card) => (
            <DivisionShowcaseCard
              key={card.id}
              card={card}
              inView={inView}
              prefersReduced={prefersReduced}
              onSwitchDivision={onSwitchDivision}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortalHome({
  resetToken = 0,
  splitToken = 0,
  skipInitialSplit = false,
  onSwitchDivision,
}: {
  resetToken?: number;
  splitToken?: number;
  skipInitialSplit?: boolean;
  onSwitchDivision?: (target: DivisionType) => void;
}) {
  const [showSplit] = useState(() => !skipInitialSplit);

  return (
    <div className="viya-surface">
      {(showSplit || splitToken > 0) && <PortalSplitOpening triggerKey={splitToken} />}
      <PortalHeroCarousel resetToken={resetToken} onSwitchDivision={onSwitchDivision} />

      <CleanEnergyDivisionsSection onSwitchDivision={onSwitchDivision} />

      <CompanyOverviewSection />
      <NumbersSection />

      <section
        id="enquiry"
        aria-labelledby="portal-enquiry-heading"
        className="relative overflow-hidden py-14 lg:py-20 viya-surface border-t viya-border"
      >
        <AmbientDivisionField variant="portal" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ClipReveal className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase viya-primary-text">
              {COMPANY_INFO.legalName}
            </p>
            <h2
              id="portal-enquiry-heading"
              className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight viya-heading"
            >
              Make an Enquiry
            </h2>
            <div className="mx-auto mt-3.5 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#00A859] via-[#176EAD] to-[#E8C77A]" />
          </ClipReveal>
          <InquiryForm division="portal" heading="Send Your Enquiry" hideContactInfo />
        </div>
      </section>
    </div>
  );
}
