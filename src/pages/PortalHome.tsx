import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  Sun,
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
import evDivisionImg from '../assets/images/division_ev_showcase_1797416547985.webp';
import evDivisionSmImg from '../assets/images/division_ev_showcase_1797416547985-sm.webp';
import solarDivisionImg from '../assets/images/division_solar_showcase_1797416550266.webp';
import solarDivisionSmImg from '../assets/images/division_solar_showcase_1797416550266-sm.webp';
import pillarMissionImg from '../assets/images/viya_hero_solar_farm_1797235957634.webp';
import pillarMissionSmImg from '../assets/images/viya_hero_solar_farm_1797235957634-sm.webp';
import pillarChargingImg from '../assets/images/viya_hero_ev_charging_1797235955986.webp';
import pillarChargingSmImg from '../assets/images/viya_hero_ev_charging_1797235955986-sm.webp';
import pillarAimImg from '../assets/images/viya_hero_clean_mobility_1797235954899.webp';
import pillarAimSmImg from '../assets/images/viya_hero_clean_mobility_1797235954899-sm.webp';

const SLIDE_DURATION_MS = 4800;

/**
 * Light-theme-only morning sky sunray atmosphere (`dark:hidden`) using subtle
 * daylight-white and ice/sky-blue radial & angled beam gradients.
 */
function PortalMorningSunrays({
  variant = 'hero',
}: {
  variant?: 'hero' | 'overview' | 'soft';
}) {
  const prefersReduced = !!useReducedMotion();

  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={prefersReduced ? undefined : { opacity: [0.38, 0.58, 0.38], scale: [1, 1.03, 1] }}
          transition={prefersReduced ? undefined : { duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(255,255,255,0.28)_0%,rgba(214,243,252,0.16)_32%,transparent_60%)]"
        />
        <motion.div
          animate={prefersReduced ? undefined : { opacity: [0.22, 0.38, 0.22] }}
          transition={prefersReduced ? undefined : { duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 bg-[conic-gradient(from_145deg_at_14%_6%,transparent_0deg,rgba(255,255,255,0.14)_12deg,rgba(122,155,67,0.08)_22deg,transparent_36deg,transparent_48deg,rgba(99,197,238,0.12)_58deg,transparent_74deg)]"
        />
      </div>
    );
  }

  if (variant === 'overview') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_16%,rgba(239,246,234,0.92)_0%,rgba(237,246,251,0.52)_42%,transparent_72%)]" />
        <motion.div
          animate={prefersReduced ? undefined : { opacity: [0.45, 0.7, 0.45] }}
          transition={prefersReduced ? undefined : { duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 bg-[conic-gradient(from_130deg_at_14%_6%,transparent_0deg,rgba(122,155,67,0.14)_14deg,rgba(255,255,255,0.5)_26deg,transparent_42deg,transparent_54deg,rgba(99,197,238,0.18)_66deg,transparent_82deg)]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.88)_0%,rgba(237,246,251,0.55)_44%,transparent_75%)]" />
      <motion.div
        animate={prefersReduced ? undefined : { opacity: [0.38, 0.62, 0.38] }}
        transition={prefersReduced ? undefined : { duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 bg-[conic-gradient(from_165deg_at_50%_-8%,transparent_0deg,rgba(122,155,67,0.12)_12deg,rgba(99,197,238,0.18)_24deg,transparent_40deg)]"
      />
    </div>
  );
}

function PortalLightSectionCurve({ fill }: { fill: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-7 sm:h-10 w-full overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        <path
          d="M0,32 C380,4 960,44 1440,16 L1440,48 L0,48 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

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
      ? 'bg-gradient-to-r from-[#5D7A2F] via-[#7A9B43] to-[#2E8E57] bg-clip-text text-transparent'
      : accent === 'ev'
        ? 'bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#2E8E57] bg-clip-text text-transparent'
        : 'bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#7A9B43] bg-clip-text text-transparent';

  return (
    <h1
      key={slideId}
      className="text-[1.75rem] min-[375px]:text-3xl sm:text-[2.65rem] lg:text-[3.35rem] xl:text-[3.65rem] font-extrabold leading-[1.15] tracking-tight text-[#182D46] max-w-xl lg:max-w-2xl"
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
              item.isHighlight
                ? `${highlightClass} drop-shadow-[0_1px_10px_rgba(255,255,255,0.92)]`
                : 'text-[#13253B] [text-shadow:0_1px_14px_rgba(255,255,255,0.95),0_0_24px_rgba(255,255,255,0.75)]'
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

  const cls = `inline-flex items-center justify-center gap-2 rounded-lg px-5 sm:px-6 py-3 sm:py-3.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0 ${variant === 'primary'
      ? accent === 'solar'
        ? 'bg-gradient-to-r from-[#5D7A2F] via-[#7A9B43] to-[#1B314B] hover:brightness-105 text-white shadow-[0_12px_28px_-8px_rgba(93,122,47,0.42)]'
        : 'bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#7A9B43] hover:brightness-105 text-white shadow-[0_12px_28px_-8px_rgba(27,49,75,0.42)]'
      : 'border border-[#7A9B43]/55 bg-white/94 text-[#182D46] hover:border-[#1B314B] hover:bg-[#EFF6EA] backdrop-blur-md'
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
      ? 'border-[#7A9B43]/45 bg-[#EFF6EA]/95 text-[#4E6925]'
      : slide.accent === 'ev'
        ? 'border-[#0D69AD]/35 bg-[#EDF6FB]/95 text-[#0D69AD]'
        : 'border-[#7A9B43]/45 bg-white/95 text-[#182D46]';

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
      className="relative min-h-[84svh] sm:min-h-[88svh] lg:min-h-[92svh] w-full overflow-hidden bg-[#FFFFFF] flex flex-col justify-between pt-20 sm:pt-24 focus:outline-none"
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
                srcSet={s.imageSrcSet}
                sizes="100vw"
                alt={s.imageAlt}
                priority={idx === 0}
                className="h-full w-full object-cover object-center sm:object-[62%_center] brightness-[1.03] contrast-[1.07] saturate-[1.1]"
              />
            </motion.div>
          );
        })}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.78)_0%,rgba(247,251,248,0.60)_42%,rgba(237,246,251,0.28)_68%,transparent_88%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.78)_0%,rgba(247,251,248,0.56)_24%,rgba(237,246,251,0.22)_38%,transparent_52%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FFFFFF]/40 via-[#F7FBF8]/12 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#EDF6FB]/45 via-[#EDF6FB]/12 to-transparent pointer-events-none"
        />

        <PortalMorningSunrays variant="hero" />
      </div>

      <div className="relative z-10 viya-container flex-1 flex items-center py-6 sm:py-12 lg:py-14">
        <div className="max-w-4xl xl:max-w-5xl w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={!prefersReduced && { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: prefersReduced ? 0 : 0.35 }}
            >
              <div
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md shadow-sm mb-5 ${badgeClasses}`}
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
                className="mt-4 sm:mt-5 text-base sm:text-lg lg:text-xl font-semibold text-[#182D46] max-w-2xl leading-relaxed [text-shadow:0_1px_14px_rgba(255,255,255,0.96),0_0_22px_rgba(255,255,255,0.8)]"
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

      <div className="relative z-20 viya-container pb-9 sm:pb-12 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div
          className="inline-flex items-center gap-2 rounded-full border border-[#C5DECF] bg-white/92 px-3 py-2 backdrop-blur-md shadow-md"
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
                className={`relative h-2.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${selected
                    ? 'w-10 sm:w-12 bg-[#DCEBD2]'
                    : 'w-2.5 bg-[#C5DECF] hover:bg-[#7A9B43]/70'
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
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#7A9B43]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#C5DECF] bg-white/92 p-1.5 backdrop-blur-md shadow-md">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C5DECF] bg-[#F7FBF8] hover:bg-[#1B314B] hover:border-[#1B314B] text-[#182D46] hover:text-white transition-all cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C5DECF] bg-[#F7FBF8] hover:bg-[#1B314B] hover:border-[#1B314B] text-[#182D46] hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <PortalLightSectionCurve fill="#EDF6FB" />
    </section>
  );
}

const PORTAL_PILLAR_ITEMS = [
  {
    id: 'mission',
    heading: COMPANY_OVERVIEW.missionHeading,
    text: COMPANY_OVERVIEW.missionText,
    imageSrc: pillarMissionImg,
    imageSrcSet: `${pillarMissionSmImg} 768w, ${pillarMissionImg} 1376w`,
    imageAlt: 'Viya Electric solar energy landscape supporting our mission',
    accentBar: 'from-[#1B314B] via-[#5D7A2F] to-[#7A9B43]',
    ringBorder: 'border-[#CFE0B6]',
  },
  {
    id: 'charging',
    heading: COMPANY_OVERVIEW.chargingHeading,
    text: COMPANY_OVERVIEW.chargingText,
    imageSrc: pillarChargingImg,
    imageSrcSet: `${pillarChargingSmImg} 768w, ${pillarChargingImg} 1376w`,
    imageAlt: 'Viya EV fast charging station powering sustainable mobility',
    accentBar: 'from-[#0D69AD] via-[#2E8E57] to-[#63C5EE]',
    ringBorder: 'border-[#B6DBEC]',
  },
  {
    id: 'aim',
    heading: COMPANY_OVERVIEW.aimHeading,
    text: COMPANY_OVERVIEW.aimText,
    imageSrc: pillarAimImg,
    imageSrcSet: `${pillarAimSmImg} 768w, ${pillarAimImg} 1376w`,
    imageAlt: 'Integrated solar canopy and EV fast-charging hub representing Viya Electric AIM',
    accentBar: 'from-[#7A9B43] via-[#0D69AD] to-[#1B314B]',
    ringBorder: 'border-[#C5DECF]',
  },
];

function OverviewPillarsShowcase({ prefersReduced }: { prefersReduced: boolean }) {
  return (
    <div className="mt-14 lg:mt-18 pt-12 lg:pt-14 border-t border-[#C5DECF]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {PORTAL_PILLAR_ITEMS.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: prefersReduced ? 0.2 : 0.55,
              delay: prefersReduced ? 0 : idx * 0.1,
              ease: VIYA_EASE,
            }}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#C5DECF] bg-gradient-to-b from-white via-[#F9FCF9] to-[#EFF6EA] p-5 sm:p-6 text-center shadow-[0_16px_38px_-18px_rgba(27,49,75,0.14)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#7A9B43] hover:shadow-[0_24px_48px_-16px_rgba(122,155,67,0.22)]"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${item.accentBar} opacity-80 transition-opacity duration-300 group-hover:opacity-100`}
            />
            <div
              className={`relative w-full aspect-[16/10] overflow-hidden rounded-xl border ${item.ringBorder} bg-[#0F243A] shadow-sm`}
            >
              <SafeImage
                src={item.imageSrc}
                srcSet={item.imageSrcSet}
                sizes="(max-width: 767px) 90vw, 380px"
                alt={item.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D253E]/35 via-transparent to-transparent"
              />
            </div>

            <h3 className="mt-5 md:min-h-[3rem] flex items-center justify-center font-display text-lg sm:text-xl font-extrabold leading-snug tracking-tight viya-heading text-balance transition-colors duration-200 group-hover:text-[var(--viya-primary)]">
              {item.heading}
            </h3>

            <div
              className={`mx-auto mt-3 h-[2.5px] w-14 rounded-full bg-gradient-to-r ${item.accentBar} transition-all duration-500 group-hover:w-24`}
            />

            <p className="mt-4 text-sm sm:text-[15px] leading-[1.78] viya-body mx-auto text-pretty">
              {item.text}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

function CompanyOverviewSection() {
  const topRef = useRef<HTMLDivElement>(null);
  const topInView = useInView(topRef, { once: true, amount: 0.2 });
  const prefersReduced = !!useReducedMotion();

  return (
    <section
      id="company-overview"
      aria-labelledby="viya-company-overview-heading"
      className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#FAFDFB] to-[#EFF6EA]"
    >
      <AmbientDivisionField variant="portal" />
      <PortalMorningSunrays variant="overview" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6">
        <div
          ref={topRef}
          className="grid grid-cols-1 min-[992px]:grid-cols-2 gap-10 min-[992px]:gap-14 min-[992px]:items-stretch"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
            animate={topInView ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: prefersReduced ? 0.25 : 0.72, ease: VIYA_EASE }}
            className="flex flex-col justify-center gap-4 text-left"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[2.5px] w-8 rounded-full bg-gradient-to-r from-[#7A9B43] to-[#0D69AD]" />
              <p className="text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#5D7A2F]">
                {COMPANY_INFO.tagline}
              </p>
            </div>
            <div>
              <h2
                id="viya-company-overview-heading"
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-[1.14] tracking-tight text-[#182D46]"
              >
                Viya Electric:{' '}
                <span className="bg-gradient-to-r from-[#0D69AD] via-[#2E8E57] to-[#7A9B43] bg-clip-text text-transparent">
                  Driving Sustainable Mobility
                </span>
              </h2>
              <div className="mt-3 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#7A9B43]" />
            </div>
            <div className="max-w-[520px] space-y-4 text-[15px] sm:text-base leading-relaxed text-[#2C455D]">
              {COMPANY_OVERVIEW.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-[#182D46] font-medium' : 'text-[#2C455D]'}
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/ev/about-us/"
                className="group inline-flex items-center gap-2 rounded-lg viya-btn-primary px-5 py-3 text-sm font-semibold whitespace-nowrap"
              >
                <span>About Viya EV</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/solar/about-us/"
                className="group inline-flex items-center gap-2 rounded-lg viya-btn-outline px-5 py-3 text-sm font-semibold whitespace-nowrap"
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
            className="w-full min-[992px]:max-w-[560px] min-[992px]:justify-self-end flex flex-col"
          >
            <TiltSurface intensity={4.5} className="w-full min-[992px]:flex-1 min-[992px]:h-full">
              <ImageMaskReveal className="group relative aspect-[16/10] min-[992px]:aspect-auto min-[992px]:h-full min-[992px]:min-h-[450px] w-full overflow-hidden rounded-3xl border border-[#C5DECF] bg-[#182D46] shadow-[0_22px_50px_-18px_rgba(27,49,75,0.24)] transition-[border-color,box-shadow] duration-500 hover:border-[#7A9B43]">
                <ParallaxFrame offset={16} className="h-full w-full">
                  <SafeImage
                    src="/assets/viya/viya-office-ahmedabad.webp"
                    alt="Viya Electric Private Limited Corporate Office Ahmedabad"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </ParallaxFrame>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/16 to-transparent transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#7A9B43] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#132338]/92 via-[#1B314B]/28 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 rounded-2xl border border-white/20 bg-[#182D46]/84 backdrop-blur-md p-3 sm:p-4 shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#7A9B43]/30 border border-[#9BC155]/45 text-[#B4D873] transition-transform duration-300 group-hover:scale-105">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-bold tracking-[0.15em] uppercase text-[#6CC9EE]">
                        Corporate Headquarters
                      </p>
                      <p className="mt-1 text-xs sm:text-[13px] leading-snug text-white/95">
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
      </div>

      <div className="relative z-10 viya-container">
        <OverviewPillarsShowcase prefersReduced={prefersReduced} />
      </div>

      <PortalLightSectionCurve fill="#EDF6FB" />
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
  imageSrcSet?: string;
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
    imageSrcSet: `${evDivisionSmImg} 720w, ${evDivisionImg} 1376w`,
    imageAlt: 'Electric SUV charging at a sunlit modern Viya EV fast-charging hub',
    logoSrc: '/assets/ev/viya-ev-logo.webp',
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
    imageSrcSet: `${solarDivisionSmImg} 720w, ${solarDivisionImg} 1376w`,
    imageAlt: 'Commercial rooftop and ground-mount solar panel installation under warm golden sunlight',
    logoSrc: '/assets/solar/viya-solar-logo.webp',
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
  const [clickBurst, setClickBurst] = useState<{ key: number; x: number; y: number } | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotX = useMotionValue(-300);
  const spotY = useMotionValue(-300);
  const parallaxX = useSpring(rawX, { stiffness: 170, damping: 24, mass: 0.6 });
  const parallaxY = useSpring(rawY, { stiffness: 170, damping: 24, mass: 0.6 });

  const cursorSpotlightBg = useMotionTemplate`radial-gradient(260px circle at ${spotX}px ${spotY}px, ${
    isEv ? 'rgba(56, 189, 248, 0.92)' : 'rgba(227, 160, 43, 0.92)'
  }, transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    spotX.set(localX);
    spotY.set(localY);
    const nx = localX / rect.width - 0.5;
    rawX.set(nx * -14);
    rawY.set((localY / rect.height - 0.5) * -10);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
    spotX.set(-300);
    spotY.set(-300);
  };

  const triggerClickPulse = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width * 0.5;
    const y = e.clientY ? e.clientY - rect.top : rect.height * 0.5;
    setClickBurst({ key: Date.now(), x, y });
  };

  const restingBorder = isEv
    ? 'bg-gradient-to-br from-[#B8DFF2]/90 via-[#93C8E8]/80 to-[#A3DAC0]/90'
    : 'bg-gradient-to-br from-[#CEE1AA]/90 via-[#B2D17B]/80 to-[#A9D2EC]/90';

  const activeGradient = isEv
    ? 'bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#2E8E57]'
    : 'bg-gradient-to-r from-[#5D7A2F] via-[#7A9B43] to-[#0D69AD]';

  const restingPhotoBorder = isEv
    ? 'bg-gradient-to-br from-[#A8D8F0] via-[#7DC2E6] to-[#94D4B4]'
    : 'bg-gradient-to-br from-[#C3DB9A] via-[#9DC762] to-[#98CBE8]';

  const outerBeamGradId = `viya-outer-beam-${card.id}`;
  const outerBeamGrad2Id = `viya-outer-beam-alt-${card.id}`;
  const photoBeamGradId = `viya-photo-beam-${card.id}`;
  const beamGlowId = `viya-beam-glow-${card.id}`;

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      whileTap={prefersReduced ? undefined : { scale: 0.985, y: 2 }}
      transition={{
        duration: prefersReduced ? 0.2 : 0.42,
        delay: prefersReduced ? 0 : card.delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative h-full"
    >
      {/* Unclipped soft outer ambient aura halo synced with card border spin */}
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-[2px] rounded-[18px] ${
            isEv ? 'viya-border-aura-ev' : 'viya-border-aura-solar'
          } opacity-30 blur-[10px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:opacity-70 group-hover:blur-[14px]`}
        />
      )}

      <Link
        to={card.to}
        onClick={(e) => {
          triggerClickPulse(e);
          if (onSwitchDivision) {
            e.preventDefault();
            onSwitchDivision(card.id);
          }
        }}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={`${card.title} — ${card.ctaLabel}`}
        className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-[2.5px] ${restingBorder} transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 active:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${isEv
            ? 'shadow-[0_18px_42px_-16px_rgba(13,105,173,0.22)] hover:shadow-[0_28px_60px_-16px_rgba(13,105,173,0.36)] active:shadow-[0_20px_44px_-14px_rgba(13,105,173,0.4)] focus-visible:ring-[#0D69AD]'
            : 'shadow-[0_18px_42px_-16px_rgba(122,155,67,0.22)] hover:shadow-[0_28px_60px_-16px_rgba(122,155,67,0.36)] active:shadow-[0_20px_44px_-14px_rgba(122,155,67,0.4)] focus-visible:ring-[#7A9B43]'
          }`}
      >
        {/* CSS @property dual-comet rotating border layer */}
        {!prefersReduced && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-[inherit] ${
              isEv ? 'viya-border-aura-ev' : 'viya-border-aura-solar'
            } opacity-85 transition-opacity duration-300 group-hover:opacity-100`}
          />
        )}

        {/* Cursor-following luminous border spotlight on hover */}
        {!prefersReduced && (
          <motion.span
            aria-hidden="true"
            style={{ background: cursorSpotlightBg }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* Active / Focus / Click full-border surge */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-[inherit] ${activeGradient} opacity-0 transition-opacity duration-200 group-active:opacity-100 group-focus-visible:opacity-95`}
        />

        {/* Scroll-triggered one-shot border sheen sweep across devices */}
        {!prefersReduced && (
          <motion.span
            aria-hidden="true"
            initial={{ x: '-115%', opacity: 0.75 }}
            animate={inView ? { x: '115%', opacity: 0 } : undefined}
            transition={{
              duration: 0.95,
              delay: card.delay + 0.12,
              ease: VIYA_EASE,
            }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-r from-transparent via-white/85 to-transparent"
          />
        )}

        {/* Razor-sharp constant-speed dual SVG perimeter energy beam */}
        {!prefersReduced && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
          >
            <defs>
              <filter id={beamGlowId} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id={outerBeamGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                {isEv ? (
                  <>
                    <stop offset="0%" stopColor="#0D69AD" />
                    <stop offset="48%" stopColor="#00D4FF" />
                    <stop offset="100%" stopColor="#22C55E" />
                  </>
                ) : (
                  <>
                    <stop offset="0%" stopColor="#5D7A2F" />
                    <stop offset="50%" stopColor="#F5B700" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </>
                )}
              </linearGradient>
              <linearGradient id={outerBeamGrad2Id} x1="100%" y1="0%" x2="0%" y2="100%">
                {isEv ? (
                  <>
                    <stop offset="0%" stopColor="#22C55E" />
                    <stop offset="50%" stopColor="#E0F7FF" />
                    <stop offset="100%" stopColor="#0D69AD" />
                  </>
                ) : (
                  <>
                    <stop offset="0%" stopColor="#0D69AD" />
                    <stop offset="50%" stopColor="#FFF3C4" />
                    <stop offset="100%" stopColor="#7A9B43" />
                  </>
                )}
              </linearGradient>
            </defs>
            <rect
              x="1.25"
              y="1.25"
              rx="15"
              ry="15"
              pathLength={100}
              fill="none"
              stroke={`url(#${outerBeamGradId})`}
              strokeWidth="2.5"
              strokeLinecap="round"
              filter={`url(#${beamGlowId})`}
              style={{ width: 'calc(100% - 2.5px)', height: 'calc(100% - 2.5px)' }}
              className="viya-border-beam-primary opacity-95 transition-opacity duration-300 group-hover:opacity-100"
            />
            <rect
              x="1.25"
              y="1.25"
              rx="15"
              ry="15"
              pathLength={100}
              fill="none"
              stroke={`url(#${outerBeamGrad2Id})`}
              strokeWidth="2.2"
              strokeLinecap="round"
              filter={`url(#${beamGlowId})`}
              style={{ width: 'calc(100% - 2.5px)', height: 'calc(100% - 2.5px)' }}
              className="viya-border-beam-secondary opacity-85 transition-opacity duration-300 group-hover:opacity-100"
            />
          </svg>
        )}

        <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-[13.5px] bg-white">
          {/* Interactive radial click-ripple shockwave inside card on click */}
          {clickBurst && !prefersReduced && (
            <motion.span
              key={clickBurst.key}
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0.55 }}
              animate={{ scale: 18, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{
                left: clickBurst.x - 24,
                top: clickBurst.y - 24,
                backgroundImage: isEv
                  ? 'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(13,105,173,0.22) 48%, transparent 72%)'
                  : 'radial-gradient(circle, rgba(227,160,43,0.45) 0%, rgba(122,155,67,0.22) 48%, transparent 72%)',
              }}
              className="pointer-events-none absolute z-30 h-12 w-12 rounded-full"
            />
          )}

          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? { scaleX: 1, opacity: 0.85 } : { scaleX: 0.25, opacity: 0.55 }}
            animate={inView ? { scaleX: 1, opacity: 0.85 } : undefined}
            transition={{
              duration: prefersReduced ? 0 : 0.7,
              delay: prefersReduced ? 0 : card.delay + 0.08,
              ease: VIYA_EASE,
            }}
            style={{ transformOrigin: 'left center' }}
            className={`h-[2px] w-full ${activeGradient} transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100`}
          />

          <div className="px-4 pt-4 sm:px-6 sm:pt-6">
            <div
              className={`relative rounded-xl p-[2px] overflow-hidden ${restingPhotoBorder} shadow-xs transition-all duration-300 group-hover:shadow-md`}
            >
              {/* Counter-tracing constant-speed SVG perimeter beam around division photo */}
              {!prefersReduced && (
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                >
                  <defs>
                    <linearGradient id={photoBeamGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                      {isEv ? (
                        <>
                          <stop offset="0%" stopColor="#0D69AD" />
                          <stop offset="50%" stopColor="#00D4FF" />
                          <stop offset="100%" stopColor="#22C55E" />
                        </>
                      ) : (
                        <>
                          <stop offset="0%" stopColor="#5D7A2F" />
                          <stop offset="50%" stopColor="#F5B700" />
                          <stop offset="100%" stopColor="#38BDF8" />
                        </>
                      )}
                    </linearGradient>
                  </defs>
                  <rect
                    x="1"
                    y="1"
                    rx="11"
                    ry="11"
                    pathLength={100}
                    fill="none"
                    stroke={`url(#${photoBeamGradId})`}
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{ width: 'calc(100% - 2px)', height: 'calc(100% - 2px)' }}
                    className="viya-border-beam-photo opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </svg>
              )}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 rounded-[inherit] ${activeGradient} opacity-0 transition-opacity duration-300 group-hover:opacity-85 group-focus-visible:opacity-90 group-active:opacity-100`}
              />
              <div className="relative z-10 h-44 sm:h-48 lg:h-[210px] xl:h-[222px] w-full overflow-hidden rounded-[10px] bg-[#182D46] ring-1 ring-inset ring-white/25">
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 }
              }
              animate={
                inView
                  ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                  : undefined
              }
              transition={{
                duration: prefersReduced ? 0.2 : 0.78,
                delay: prefersReduced ? 0 : card.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full w-full will-change-[clip-path]"
            >
              <motion.div
                style={prefersReduced ? undefined : { x: parallaxX, y: parallaxY }}
                animate={prefersReduced ? undefined : { scale: isHovered ? 1.05 : 1 }}
                transition={{ duration: 0.55, ease: VIYA_EASE }}
                className="h-full w-full will-change-transform"
              >
                <SafeImage
                  src={card.imageSrc}
                  srcSet={card.imageSrcSet}
                  sizes="(max-width: 1023px) 92vw, 44vw"
                  alt={card.imageAlt}
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover object-center select-none"
                />
              </motion.div>
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#182D46]/72 via-[#1B314B]/14 to-transparent"
            />

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${isEv
                  ? 'bg-gradient-to-tr from-[#0D69AD]/22 via-transparent to-[#2E8E57]/18'
                  : 'bg-gradient-to-tr from-[#7A9B43]/22 via-transparent to-[#63C5EE]/18'
                }`}
            />

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: prefersReduced ? 0.2 : 0.36,
                delay: prefersReduced ? 0 : card.delay + 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-3.5 flex flex-wrap items-end justify-between gap-2 sm:gap-3"
            >
              <div className="rounded-lg bg-white/95 px-2.5 py-1.5 sm:px-3 sm:py-1.5 shadow-md border border-white/70">
                <SafeImage
                  src={card.logoSrc}
                  alt={card.logoAlt}
                  className={`${card.logoHeightClass} w-auto object-contain`}
                />
              </div>
              <span className="text-[11px] sm:text-xs font-semibold text-[#F2F8FF] tracking-wide drop-shadow-[0_1px_6px_rgba(8,24,42,0.75)]">
                {card.mediaBadgeText}
              </span>
            </motion.div>
              </div>
            </div>
          </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 lg:p-7">
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{
              duration: prefersReduced ? 0.2 : 0.48,
              delay: prefersReduced ? 0 : card.delay + 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p
              className={`text-xs font-bold tracking-[0.14em] uppercase ${isEv
                  ? 'text-[#0D69AD]'
                  : 'text-[#5D7A2F]'
                }`}
            >
              {card.kicker}
            </p>
            <h3
              className={`mt-1.5 text-xl sm:text-2xl lg:text-[1.55rem] font-extrabold tracking-tight text-[#182D46] transition-colors duration-200 ${isEv
                  ? 'group-hover:text-[#0D69AD]'
                  : 'group-hover:text-[#5D7A2F]'
                }`}
            >
              {card.title}
            </h3>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#2C455D]">
              {card.description}
            </p>
          </motion.div>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{
              duration: prefersReduced ? 0.2 : 0.46,
              delay: prefersReduced ? 0 : card.delay + 0.4,
              ease: VIYA_EASE,
            }}
            className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#D9E9DD] flex flex-wrap items-center justify-between gap-3 sm:gap-4"
          >
            <span className="text-xs font-medium text-[#567084]">{card.capabilities}</span>
            <motion.span
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={
                inView
                  ? {
                      opacity: 1,
                      y: !prefersReduced && isHovered ? -1.5 : 0,
                      scale: !prefersReduced && isHovered ? 1.03 : 1,
                    }
                  : undefined
              }
              whileHover={prefersReduced ? undefined : { scale: 1.05, y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96, y: 0 }}
              transition={{ duration: 0.28, ease: VIYA_EASE }}
              className={`group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-lg px-5 py-2.5 text-sm font-bold whitespace-nowrap shrink-0 transition-[background-image,box-shadow,filter] duration-300 ${isEv
                  ? 'bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#2E8E57] text-white shadow-[0_8px_20px_-6px_rgba(13,105,173,0.42)] group-hover:shadow-[0_14px_28px_-6px_rgba(13,105,173,0.55)]'
                  : 'bg-gradient-to-r from-[#5D7A2F] via-[#7A9B43] to-[#1B314B] text-white shadow-[0_8px_20px_-6px_rgba(93,122,47,0.42)] group-hover:shadow-[0_14px_28px_-6px_rgba(93,122,47,0.55)]'
                }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full"
              />
              <span className="relative">{card.ctaLabel}</span>
              <ArrowRight
                className="relative h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-active:translate-x-1.5"
                aria-hidden="true"
              />
            </motion.span>
          </motion.div>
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
  const inView = useInView(sectionRef, { once: true, amount: 'some' });
  const prefersReduced = !!useReducedMotion();

  return (
    <section
      id="divisions"
      ref={sectionRef}
      aria-labelledby="viya-divisions-heading"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#EDF6FB] via-[#F4F9F3] to-[#EAF5FA] border-b border-[#C5DECF]"
    >
      <PortalMorningSunrays variant="soft" />
      <div className="relative z-10 viya-container">
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: prefersReduced ? 0.25 : 0.68, ease: VIYA_EASE }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#5D7A2F]">
            {COMPANY_INFO.legalName}
          </p>
          <h2
            id="viya-divisions-heading"
            className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] text-[#182D46] text-balance"
          >
            Choose Your Clean Energy Division
          </h2>
          <p className="mt-4 text-base sm:text-[17px] text-[#2C455D] leading-relaxed">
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
            className="mx-auto mt-5 h-[3px] w-24 origin-center rounded-full bg-gradient-to-r from-[#7A9B43] via-[#0D69AD] to-[#1B314B]"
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

      <PortalLightSectionCurve fill="#FFFFFF" />
    </section>
  );
}

export function PortalHome({
  resetToken = 0,
  onSwitchDivision,
}: {
  resetToken?: number;
  splitToken?: number;
  skipInitialSplit?: boolean;
  onSwitchDivision?: (target: DivisionType) => void;
}) {
  return (
    <div className="viya-surface">
      <PortalHeroCarousel resetToken={resetToken} onSwitchDivision={onSwitchDivision} />

      <CleanEnergyDivisionsSection onSwitchDivision={onSwitchDivision} />

      <CompanyOverviewSection />
      <NumbersSection />

      <section
        id="enquiry"
        aria-labelledby="portal-enquiry-heading"
        className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-b from-[#FFFFFF] via-[#F4F9F3] to-[#EDF6FB] border-t border-[#C5DECF]"
      >
        <AmbientDivisionField variant="portal" />
        <PortalMorningSunrays variant="soft" />
        <div className="relative z-10 viya-container">
          <ClipReveal className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#5D7A2F]">
              {COMPANY_INFO.legalName}
            </p>
            <h2
              id="portal-enquiry-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#182D46]"
            >
              Make an Enquiry
            </h2>
            <div className="mx-auto mt-3.5 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#7A9B43] via-[#0D69AD] to-[#1B314B]" />
          </ClipReveal>
          <div className="mx-auto max-w-5xl rounded-3xl border border-[#C5DECF] bg-white/94 backdrop-blur-md shadow-[0_24px_64px_-24px_rgba(27,49,75,0.16)] p-2 sm:p-4">
            <InquiryForm division="portal" heading="Send Your Enquiry" hideContactInfo />
          </div>
        </div>
      </section>
    </div>
  );
}
