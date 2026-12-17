import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Eye,
  Leaf,
  Lightbulb,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import { SOLAR_HOME_DATA, SOLAR_PROJECTS } from '../../data/solarData';
import { SafeImage } from '../../components/SafeImage';
import { InquiryForm } from '../../components/InquiryForm';
import { NumbersSection } from '../../components/MetricsSection';
import {
  AmbientDivisionField,
  ClipReveal,
  DirectionalReveal,
  EnergyDividerLine,
  TiltSurface,
  VIYA_EASE,
} from '../../components/MotionPrimitives';

const SOLAR_HERO_SLIDES = [
  {
    id: 'solar-panels-array',
    src: '/assets/solar/solar-panels-banner.jpg',
    alt: 'The Golden Solar Horizon — Expansive solar installation at sunrise over green hills',
    eyebrow: 'Viya Electric Private Limited · Solar Division',
    heading: SOLAR_HOME_DATA.heroTitle,
    subtitle: SOLAR_HOME_DATA.heroSubtitle,
    description: SOLAR_HOME_DATA.introBanner,
    primaryCta: { label: SOLAR_HOME_DATA.heroCta, to: '/solar/projects/' },
    secondaryCta: { label: 'Request Solar Consultation', to: '/solar/contact-us/' },
    from: { scale: 1.09, x: '-2%', y: '0.8%' },
    to: { scale: 1, x: '0.8%', y: '-0.3%' },
    sunriseOrigin: '80% 20%',
    reflectionDelay: 0.45,
    sweepAngle: '-skew-x-12',
  },
  {
    id: 'solar-ground-mount',
    src: '/assets/solar/solar-hero-ground-mount.webp',
    alt: 'The Solar Innovation Network — Aerial view of geometric solar arrays, green corridors, and inverter facility',
    eyebrow: 'Viya Electric Private Limited · Solar Division',
    heading: SOLAR_HOME_DATA.heroTitle,
    subtitle: SOLAR_HOME_DATA.heroSubtitle,
    description: SOLAR_HOME_DATA.introBanner,
    primaryCta: { label: SOLAR_HOME_DATA.heroCta, to: '/solar/projects/' },
    secondaryCta: { label: 'Request Solar Consultation', to: '/solar/contact-us/' },
    from: { scale: 1.11, x: '1.6%', y: '-1.6%' },
    to: { scale: 1, x: '-0.8%', y: '0.6%' },
    sunriseOrigin: '48% 16%',
    reflectionDelay: 0.25,
    sweepAngle: 'skew-x-12',
  },
];

function SolarHeroSlideTypography({
  slide,
  reducedMotion,
}: {
  slide: (typeof SOLAR_HERO_SLIDES)[number];
  reducedMotion: boolean;
}) {
  const words = slide.heading.split(' ');

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slide.id}
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
        transition={{ duration: reducedMotion ? 0 : 0.22, ease: VIYA_EASE }}
        className="max-w-3xl"
      >
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.36, delay: reducedMotion ? 0 : 0.02, ease: VIYA_EASE }}
          className="text-xs sm:text-sm font-semibold tracking-wider text-[#B8862D] dark:text-[#E8C77A]"
        >
          {slide.eyebrow}
        </motion.p>

        <h1 className="mt-3 font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-[#34352F] dark:text-[#FFF8E8] text-balance">
          {words.map((word, idx) => (
            <span
              key={`${slide.id}-${idx}`}
              className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-1"
            >
              <motion.span
                initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : 0.05 + idx * 0.045,
                  ease: VIYA_EASE,
                }}
                className="inline-block will-change-transform"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.46, delay: reducedMotion ? 0 : 0.16, ease: VIYA_EASE }}
          className="mt-4 text-xl sm:text-2xl font-semibold text-[#8F641D] dark:text-[#F3D18B]"
        >
          {slide.subtitle}
        </motion.p>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.46, delay: reducedMotion ? 0 : 0.22, ease: VIYA_EASE }}
          className="mt-4 text-sm sm:text-base leading-relaxed text-[#34352F]/90 dark:text-[#FFF3D9]/90 max-w-2xl"
        >
          {slide.description}
        </motion.p>

        <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : 0.28, ease: VIYA_EASE }}
          >
            <Link
              to={slide.primaryCta.to}
              className="group viya-btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap"
            >
              <span>{slide.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : 0.36, ease: VIYA_EASE }}
          >
            <Link
              to={slide.secondaryCta.to}
              className="group viya-btn-outline inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap"
            >
              <span>{slide.secondaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

const VALUE_CARDS = [
  {
    icon: ShieldCheck,
    tag: 'Partnership',
    iconBg:
      'bg-[#FFF3D9] dark:bg-[#435D70] text-[#B8862D] dark:text-[#E8C77A] border-[#E8C77A]/55 dark:border-[#637487]',
    topBar: 'from-[#D9A441] via-[#F3D18B] to-[#87976A]',
    ringColor: 'text-[#D9A441]/45 dark:text-[#E8C77A]/45',
  },
  {
    icon: Lightbulb,
    tag: 'Future-Ready',
    iconBg:
      'bg-[#F7F0E3] dark:bg-[#435D70] text-[#7A8C5E] dark:text-[#F3D18B] border-[#A8B89A]/55 dark:border-[#637487]',
    topBar: 'from-[#87976A] via-[#E8C77A] to-[#D9A441]',
    ringColor: 'text-[#87976A]/45 dark:text-[#A8B89A]/45',
  },
  {
    icon: Zap,
    tag: 'Momentum',
    iconBg:
      'bg-[#FFF3D9] dark:bg-[#435D70] text-[#C68E28] dark:text-[#E8C77A] border-[#E8C77A]/55 dark:border-[#637487]',
    topBar: 'from-[#E8C77A] via-[#D9A441] to-[#F3D18B]',
    ringColor: 'text-[#D9A441]/45 dark:text-[#F3D18B]/45',
  },
  {
    icon: Users,
    tag: 'Inclusion',
    iconBg:
      'bg-[#F7F0E3] dark:bg-[#435D70] text-[#7A8C5E] dark:text-[#A8B89A] border-[#A8B89A]/55 dark:border-[#637487]',
    topBar: 'from-[#A8B89A] via-[#E8C77A] to-[#D9A441]',
    ringColor: 'text-[#87976A]/45 dark:text-[#A8B89A]/45',
  },
  {
    icon: Award,
    tag: 'Quality',
    iconBg:
      'bg-[#FFF3D9] dark:bg-[#435D70] text-[#B8862D] dark:text-[#F3D18B] border-[#E8C77A]/55 dark:border-[#637487]',
    topBar: 'from-[#D9A441] via-[#E8C77A] to-[#87976A]',
    ringColor: 'text-[#D9A441]/45 dark:text-[#E8C77A]/45',
  },
];

function SolarValueCard({
  title,
  description,
  idx,
  colClass,
  prefersReduced,
}: {
  title: string;
  description: string;
  idx: number;
  colClass: string;
  prefersReduced: boolean;
  canHoverTilt?: boolean;
}) {
  const meta = VALUE_CARDS[idx] ?? VALUE_CARDS[0];
  const IconComp = meta.icon;

  return (
    <motion.article
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: prefersReduced ? 0 : 0.5, delay: prefersReduced ? 0 : idx * 0.07, ease: VIYA_EASE }}
      className={`group relative flex h-full flex-col justify-between pt-6 pb-7 border-t border-[#E9DFC9] dark:border-[#637487] ${colClass}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="relative flex h-14 w-14 items-center justify-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-[#D9A441]/35 dark:border-[#E8C77A]/35 transition-transform duration-300 group-hover:scale-110"
            />
            <div
              className={`relative flex h-11 w-11 items-center justify-center rounded-full border shadow-xs transition-transform duration-300 group-hover:scale-105 ${meta.iconBg}`}
            >
              <IconComp className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>
          <span className="font-mono-tech text-xs font-bold tracking-widest uppercase text-[#B8862D] dark:text-[#E8C77A]">
            0{idx + 1} · {meta.tag}
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight viya-heading transition-colors duration-200 group-hover:text-[var(--viya-primary)]">
          {title}
        </h3>
        <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.7] viya-body">
          {description}
        </p>
      </div>

      <div
        aria-hidden="true"
        className={`mt-6 h-[2.5px] w-14 rounded-full bg-gradient-to-r ${meta.topBar} transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full`}
      />
    </motion.article>
  );
}

export function SolarHome() {
  const prefersReduced = !!useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHoverTilt(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SOLAR_HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [prefersReduced, paused, slideIdx]);

  const activeSlide = SOLAR_HERO_SLIDES[slideIdx];
  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + SOLAR_HERO_SLIDES.length) % SOLAR_HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % SOLAR_HERO_SLIDES.length);

  return (
    <div className="viya-surface pt-16 md:pt-[72px]">
      <section
        aria-label="Viya Solar Solutions Hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="relative min-h-[76vh] sm:min-h-[82vh] w-full overflow-hidden bg-[#FFF9EE] dark:bg-[#263B50] flex items-center"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: prefersReduced ? 1 : 1.03 }}
            transition={{ duration: prefersReduced ? 0 : 1.15, ease: VIYA_EASE }}
            className="absolute inset-0 pointer-events-none will-change-transform"
          >
            {SOLAR_HERO_SLIDES.map((slide, idx) => {
              const active = idx === slideIdx;
              return (
                <motion.div
                  key={slide.id}
                  initial={false}
                  animate={
                    prefersReduced
                      ? { opacity: active ? 1 : 0 }
                      : {
                          opacity: active ? 1 : 0,
                          scale: active ? slide.to.scale : slide.from.scale,
                          x: active ? slide.to.x : slide.from.x,
                          y: active ? slide.to.y : slide.from.y,
                        }
                  }
                  transition={{
                    opacity: { duration: 1.05, ease: VIYA_EASE },
                    scale: { duration: 6.4, ease: 'linear' },
                    x: { duration: 6.4, ease: 'linear' },
                    y: { duration: 6.4, ease: 'linear' },
                  }}
                  aria-hidden={!active}
                  className="absolute inset-0 pointer-events-none will-change-transform"
                >
                  <SafeImage
                    src={slide.src}
                    alt={slide.alt}
                    loading="eager"
                    className="h-full w-full object-cover object-center brightness-[1.06] dark:brightness-[0.92]"
                  />
                  {/* Golden Sunrise Illumination & Panel Reflection Sweep (Zero Blur) */}
                  {!prefersReduced && active && (
                    <>
                      <motion.div
                        key={`sun-glow-${slide.id}-${slideIdx}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.72, 0.45] }}
                        transition={{ duration: 2.4, ease: VIYA_EASE }}
                        style={{
                          background: `radial-gradient(ellipse 56% 48% at ${slide.sunriseOrigin}, rgba(243,209,139,0.42) 0%, rgba(232,199,122,0.16) 45%, transparent 78%)`,
                        }}
                        className="pointer-events-none absolute inset-0"
                      />
                      <motion.div
                        key={`sun-sweep-${slide.id}-${slideIdx}`}
                        initial={{ x: '-110%', opacity: 0 }}
                        animate={{ x: '125%', opacity: [0, 0.45, 0] }}
                        transition={{
                          duration: 2.6,
                          delay: slide.reflectionDelay,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`pointer-events-none absolute inset-y-0 w-1/3 ${slide.sweepAngle} bg-gradient-to-r from-transparent via-[#FFF8E8]/35 to-transparent`}
                      />
                    </>
                  )}
                </motion.div>
              );
            })}
          </motion.div>

          {!prefersReduced && (
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 600"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-45 dark:opacity-55"
            >
              <defs>
                <linearGradient id="solarSunBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#D9A441" stopOpacity="0" />
                  <stop offset="50%" stopColor="#E8C77A" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#87976A" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M-80,485 C260,405 560,515 900,420 C1160,348 1340,435 1520,390"
                fill="none"
                stroke="url(#solarSunBeam)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="200 1500"
                initial={{ strokeDashoffset: 1700 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M-80,130 C300,195 620,85 980,155 C1230,205 1370,130 1520,160"
                fill="none"
                stroke="url(#solarSunBeam)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="160 1550"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: 1710 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#FFF9EE]/96 via-[#FFFAF0]/85 to-[#FFF3D9]/35 dark:from-[#263B50]/94 dark:via-[#304B62]/80 dark:to-[#263B50]/42"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#FFF9EE]/88 via-transparent to-[#FFF9EE]/25 dark:from-[#263B50]/88 dark:via-transparent dark:to-[#263B50]/35"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 w-full">
          <div className="min-h-[300px] sm:min-h-[325px] lg:min-h-[340px] flex flex-col justify-center">
            <SolarHeroSlideTypography slide={activeSlide} reducedMotion={prefersReduced} />
          </div>

          <div className="mt-8 sm:mt-10 flex items-center justify-between gap-4 border-t border-[#D9C7A3]/60 dark:border-white/15 pt-5">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Solar hero slides">
              {SOLAR_HERO_SLIDES.map((s, idx) => {
                const isActive = idx === slideIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show slide ${idx + 1}: ${s.heading}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`group relative h-2.5 rounded-full transition-all duration-300 active:scale-95 cursor-pointer ${
                      isActive
                        ? 'w-12 bg-[#D9A441]/30 dark:bg-white/25'
                        : 'w-6 bg-[#D9A441]/25 hover:bg-[#D9A441]/45 dark:bg-white/25 dark:hover:bg-white/45'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="solarHeroSlideIndicator"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A]"
                        transition={{ duration: 0.35, ease: VIYA_EASE }}
                      />
                    )}
                  </button>
                );
              })}
              <span className="ml-2 font-mono-tech text-xs font-semibold text-[#8F641D] dark:text-[#F3D18B] tabular-nums">
                0{slideIdx + 1} / 0{SOLAR_HERO_SLIDES.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="group viya-solar-icon-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D9A441]/45 dark:border-white/25 bg-[#FFF9EE]/88 dark:bg-white/10 text-[#34352F] dark:text-[#FFF8E8] backdrop-blur-md hover:bg-[#FFF3D9] dark:hover:bg-white/20 hover:border-[#D9A441] dark:hover:border-[#E8C77A]/75 cursor-pointer shadow-xs"
              >
                <ChevronLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="group viya-solar-icon-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D9A441]/45 dark:border-white/25 bg-[#FFF9EE]/88 dark:bg-white/10 text-[#34352F] dark:text-[#FFF8E8] backdrop-blur-md hover:bg-[#FFF3D9] dark:hover:bg-white/20 hover:border-[#D9A441] dark:hover:border-[#E8C77A]/75 cursor-pointer shadow-xs"
              >
                <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 lg:py-24 viya-surface overflow-hidden">
        <AmbientDivisionField variant="solar" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <DirectionalReveal direction="left" className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex self-start items-center gap-2 rounded-full border viya-border bg-[var(--viya-bg-section)] px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase viya-primary-text">
                <Sun className="h-4 w-4 text-[#D9A441] dark:text-[#E8C77A] shrink-0" />
                <span>Clean Energy Economy · Est. 2021</span>
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.12] tracking-tight viya-heading">
                {SOLAR_HOME_DATA.aboutHeading}
              </h2>
              <EnergyDividerLine className="mt-3 w-20 bg-gradient-to-r from-[#E8C77A] via-[#D9A441] to-[#87976A]" />
              <p className="mt-5 text-base sm:text-[17px] leading-[1.75] viya-body">
                {SOLAR_HOME_DATA.aboutBody}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/solar/about-us/"
                  className="group viya-btn-outline inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Read More About Viya Solar</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                </Link>
              </div>
            </DirectionalReveal>

            <DirectionalReveal direction="right" className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-t-[170px] rounded-b-[28px] border border-[#D9A441]/35 bg-gradient-to-br from-[#F3D18B]/20 to-[#87976A]/18"
                />
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.35, ease: VIYA_EASE }}
                  className="group relative h-full min-h-[320px] sm:min-h-[380px] rounded-t-[170px] rounded-b-[28px] overflow-hidden border border-[#E9DFC9] dark:border-[#637487] shadow-xl"
                >
                  <SafeImage
                    src="/assets/solar/solar-about-panels.jpg"
                    alt="Viya Solar Photovoltaic Panels"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#263B50]/82 via-[#263B50]/15 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-[#FFF3D9]/25 bg-[#263B50]/78 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E8C77A]/20 border border-[#E8C77A]/40 text-[#F3D18B] shrink-0">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#FFF8E8] truncate">
                          Solar + Storage Innovation
                        </p>
                        <p className="text-[11px] text-[#E1D9C8] truncate">
                          Research · Education · Clean Power Advocacy
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tech text-[11px] font-semibold text-[#F3D18B] shrink-0">
                      25+ Yr Output
                    </span>
                  </div>
                </motion.div>
              </div>
            </DirectionalReveal>
          </div>

          <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <DirectionalReveal direction="left" className="h-full">
              <div className="group relative rounded-tl-[52px] rounded-br-[52px] rounded-tr-[18px] rounded-bl-[18px] bg-gradient-to-br from-[#FFF9EE] via-[#FFFAF0] to-transparent dark:from-[#304B62]/65 dark:via-[#263B50]/40 dark:to-transparent p-7 sm:p-9 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#E8C77A] to-[#D9AD59] text-[#292A26] shadow-md transition-transform duration-300 group-hover:scale-105">
                      <Target className="h-6 w-6" />
                    </div>
                    <span className="font-mono-tech text-xs font-bold tracking-widest uppercase viya-primary-text">
                      01 · Mission
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight viya-heading">
                    {SOLAR_HOME_DATA.missionHeading}
                  </h3>
                  <div className="mt-3 h-[2.5px] w-14 rounded-full bg-gradient-to-r from-[#E8C77A] via-[#D9AD59] to-[#87976A]" />
                  <p className="mt-4 text-base leading-[1.72] viya-body">
                    {SOLAR_HOME_DATA.missionBody}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t viya-border flex items-center gap-2 text-xs font-semibold viya-muted">
                  <Leaf className="h-4 w-4 text-[#87976A] dark:text-[#A8B89A] shrink-0" />
                  <span>Renewable Generation &amp; Environmental Efficiency</span>
                </div>
              </div>
            </DirectionalReveal>

            <DirectionalReveal direction="right" className="h-full">
              <div className="group relative rounded-tr-[52px] rounded-bl-[52px] rounded-tl-[18px] rounded-br-[18px] bg-gradient-to-bl from-[#FFF9EE] via-[#FFFAF0] to-transparent dark:from-[#304B62]/65 dark:via-[#263B50]/40 dark:to-transparent p-7 sm:p-9 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#D9A441] to-[#E8C77A] text-[#292A26] shadow-md transition-transform duration-300 group-hover:scale-105">
                      <Eye className="h-6 w-6" />
                    </div>
                    <span className="font-mono-tech text-xs font-bold tracking-widest uppercase viya-primary-text">
                      02 · Vision
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight viya-heading">
                    {SOLAR_HOME_DATA.visionHeading}
                  </h3>
                  <div className="mt-3 h-[2.5px] w-14 rounded-full bg-gradient-to-r from-[#D9A441] via-[#F3D18B] to-[#E8C77A]" />
                  <p className="mt-4 text-base leading-[1.72] viya-body">
                    {SOLAR_HOME_DATA.visionBody}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t viya-border flex items-center gap-2 text-xs font-semibold viya-muted">
                  <Sun className="h-4 w-4 text-[#D9A441] dark:text-[#E8C77A] shrink-0" />
                  <span>Affordable, Scalable &amp; Sustainable Clean Energy</span>
                </div>
              </div>
            </DirectionalReveal>
          </div>
        </div>
      </section>

      <section className="relative py-16 lg:py-24 viya-surface-secondary border-y viya-border overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ClipReveal className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase viya-primary-text">
              <Sun className="h-3.5 w-3.5 text-amber-500 dark:text-amber-300" />
              <span>Principles That Guide Us</span>
            </div>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight viya-heading">
              Our Value
            </h2>
            <p className="mt-3 text-sm sm:text-base viya-body">
              Five core commitments powering every solar rooftop, commercial array, and utility partnership we deliver.
            </p>
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.12, ease: VIYA_EASE }}
              className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#D9A441] via-[#F3D18B] to-[#87976A]"
            />
          </ClipReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {SOLAR_HOME_DATA.values.map((val, idx) => {
              const colClass =
                idx === 3
                  ? 'lg:col-span-2 lg:col-start-2'
                  : idx === 4
                    ? 'sm:col-span-2 sm:w-full sm:max-w-[calc(50%-0.75rem)] sm:mx-auto lg:max-w-none lg:mx-0 lg:col-span-2 lg:col-start-4'
                    : 'lg:col-span-2';

              return (
                <SolarValueCard
                  key={val.title}
                  title={val.title}
                  description={val.description}
                  idx={idx}
                  colClass={colClass}
                  prefersReduced={prefersReduced}
                  canHoverTilt={canHoverTilt}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 viya-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <ClipReveal>
              <p className="text-sm font-semibold viya-primary-text">Nationwide Execution</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold viya-heading">Our Projects</h2>
            </ClipReveal>
            <Link
              to="/solar/projects/"
              className="group viya-btn-outline inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold self-start sm:self-auto whitespace-nowrap"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {SOLAR_PROJECTS.map((project, idx) => (
              <DirectionalReveal
                key={project.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                className="h-full"
              >
                <article className="flex flex-col justify-between h-full group pb-6 border-b border-[#E9DFC9] dark:border-[#637487]">
                  <div>
                    <Link
                      to={`/solar/projects/${project.slug}`}
                      className={`h-64 sm:h-72 w-full overflow-hidden block bg-[var(--viya-bg-section)] ${
                        idx % 2 === 0
                          ? 'rounded-tl-[96px] rounded-br-[96px] rounded-tr-[18px] rounded-bl-[18px]'
                          : 'rounded-tr-[96px] rounded-bl-[96px] rounded-tl-[18px] rounded-br-[18px]'
                      } border border-[#E9DFC9] dark:border-[#637487] shadow-lg`}
                    >
                      <SafeImage
                        src={project.cardImage}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                    <h3 className="mt-6 text-2xl font-bold viya-heading">
                      <Link
                        to={`/solar/projects/${project.slug}`}
                        className="hover:text-[var(--viya-primary)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed viya-body">
                      {project.cardExcerpt}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      to={`/solar/projects/${project.slug}`}
                      className="group/cta viya-solar-link gap-2 text-sm font-bold text-[#8F641D] hover:text-[#B8862D] dark:text-[#E8C77A] dark:hover:text-[#F3D18B] whitespace-nowrap"
                    >
                      <span>Read Full Project Details</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-1.5" />
                    </Link>
                  </div>
                </article>
              </DirectionalReveal>
            ))}
          </div>
        </div>
      </section>

      <NumbersSection variant="solar" />

      <section className="py-10 sm:py-12 lg:py-14 viya-surface-section border-b viya-border">
        <div className="mx-auto w-full max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <ClipReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg border viya-border bg-[var(--viya-card)] px-3.5 py-1 text-xs font-bold tracking-wider uppercase viya-primary-text">
                <Sun className="h-3.5 w-3.5 text-amber-500 dark:text-amber-300" />
                <span>Common Solar Questions</span>
              </div>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight viya-heading">
                FAQs
              </h2>
            </div>
            <p className="text-sm sm:text-base viya-muted max-w-md">
              Clear answers on solar panel lifespan, net metering, savings, and rooftop installation.
            </p>
          </ClipReveal>

          <div className="w-full space-y-3.5">
            {SOLAR_HOME_DATA.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`w-full rounded-xl overflow-hidden border transition-all duration-200 ${
                    isOpen
                      ? 'viya-card-elevated border-[var(--viya-primary)] ring-1 ring-[#E8C77A]/35'
                      : 'viya-card hover:border-[var(--viya-accent)]/65'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 text-left cursor-pointer group transition-colors duration-200 hover:bg-[#FFF9EE]/55 dark:hover:bg-[#304B62]/45 active:scale-[0.996]"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <span
                        className={`font-mono-tech inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-all duration-200 ${
                          isOpen
                            ? 'bg-gradient-to-br from-[#E8C77A] to-[#D9AD59] text-[#292A26] shadow-sm'
                            : 'bg-[var(--viya-bg-section)] viya-primary-text border viya-border group-hover:border-[#D9A441] group-hover:scale-105'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base sm:text-lg font-bold viya-heading leading-snug transition-colors duration-200 group-hover:text-[#8F641D] dark:group-hover:text-[#F3D18B]">
                        {faq.question}
                      </span>
                    </div>
                    <span
                      className={`viya-solar-icon-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
                        isOpen
                          ? 'bg-gradient-to-br from-[#F3D18B] to-[#D9A441] border-[#D9A441] text-[#292A26] rotate-180 shadow-xs'
                          : 'viya-border bg-[var(--viya-bg-secondary)] viya-primary-text group-hover:border-[#D9A441] group-hover:bg-[#FFF3D9] dark:group-hover:bg-[#435D70] group-hover:scale-105'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: VIYA_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-3.5 sm:px-7 sm:pb-6 sm:pl-[4.75rem] text-sm sm:text-base leading-[1.75] viya-body border-t viya-border">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 viya-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ClipReveal className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold viya-primary-text">Start Your Solar Journey</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold viya-heading">
              Connect with Viya Solar Solutions
            </h2>
          </ClipReveal>
          <InquiryForm division="solar" hideContactInfo />
        </div>
      </section>
    </div>
  );
}
