import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Eye,
  Lightbulb,
  Maximize2,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { SOLAR_HOME_DATA, SOLAR_PROJECTS } from '../../data/solarData';
import { SafeImage } from '../../components/SafeImage';
import { InquiryForm } from '../../components/InquiryForm';
import { NumbersSection } from '../../components/MetricsSection';
import divisionSolarShowcaseImg from '../../assets/images/division_solar_showcase_1797416550266.webp';
import {
  ClipReveal,
  DirectionalReveal,
  EnergyDividerLine,
  SolarCinematicImage,
  VIYA_EASE,
} from '../../components/MotionPrimitives';

const SOLAR_HERO_SLIDES = [
  {
    id: 'solar-panels-array',
    src: '/assets/solar/solar-panels-banner.webp',
    alt: 'The Golden Solar Horizon — Expansive solar installation at sunrise over green hills',
    eyebrow: 'Viya Electric Private Limited · Solar Division',
    heading: SOLAR_HOME_DATA.heroTitle,
    subtitle: SOLAR_HOME_DATA.heroSubtitle,
    description: SOLAR_HOME_DATA.introBanner,
    primaryCta: { label: SOLAR_HOME_DATA.heroCta, to: '/solar/projects/' },
    secondaryCta: { label: 'Request Solar Consultation', to: '/solar/contact-us/' },
    from: { scale: 1.08, x: '-1.5%', y: '0%' },
    to: { scale: 1, x: '1.5%', y: '-0.8%' },
    sunriseOrigin: '80% 20%',
    reflectionDelay: 0.4,
    sweepAngle: '-skew-x-12',
    imgToneClass: 'brightness-[1.07] contrast-[1.04] saturate-[1.08]',
  },
  {
    id: 'solar-ground-mount',
    src: '/assets/solar/solar-hero-ground-mount.webp',
    srcSet: '/assets/solar/solar-hero-ground-mount-sm.webp 760w, /assets/solar/solar-hero-ground-mount.webp 1440w',
    alt: 'The Solar Innovation Network — Aerial view of geometric solar arrays, green corridors, and inverter facility',
    eyebrow: 'Viya Solar Solutions · Ground-Mount & Rooftop EPC',
    heading: SOLAR_HOME_DATA.heroTitle,
    subtitle: SOLAR_HOME_DATA.heroSubtitle,
    description: SOLAR_HOME_DATA.introBanner,
    primaryCta: { label: SOLAR_HOME_DATA.heroCta, to: '/solar/projects/' },
    secondaryCta: { label: 'Request Solar Consultation', to: '/solar/contact-us/' },
    from: { scale: 1, x: '1.5%', y: '-0.8%' },
    to: { scale: 1.09, x: '-1.5%', y: '0.6%' },
    sunriseOrigin: '52% 16%',
    reflectionDelay: 0.25,
    sweepAngle: 'skew-x-12',
    imgToneClass: 'brightness-[1.22] contrast-[1.05] saturate-[1.12]',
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
  const splitAt = Math.max(1, words.length - 1);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slide.id}
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
        transition={{ duration: reducedMotion ? 0 : 0.22, ease: VIYA_EASE }}
        className="max-w-xl lg:max-w-2xl xl:max-w-[44rem]"
      >
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.36, delay: reducedMotion ? 0 : 0.02, ease: VIYA_EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-[#184E8A]/25 bg-white/92 px-3.5 py-1 text-xs sm:text-sm font-semibold tracking-wider text-[#184E8A] shadow-sm backdrop-blur-md"
        >
          <Sun className="h-3.5 w-3.5 text-[#E3A02B] shrink-0" aria-hidden="true" />
          <span>{slide.eyebrow}</span>
        </motion.p>

        <h1 className="mt-3 font-display text-[1.75rem] min-[375px]:text-3xl sm:text-[2.75rem] lg:text-[3.45rem] xl:text-[3.8rem] font-extrabold leading-[1.1] tracking-tight text-balance text-[#0E294B]">
          {words.map((word, idx) => (
            <span
              key={`${slide.id}-${idx}`}
              className={`inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-1 ${
                idx >= splitAt ? 'text-[#184E8A]' : 'text-[#0E294B]'
              }`}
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
          className="mt-3 text-base sm:text-xl font-bold text-[#739A32]"
        >
          {slide.subtitle}
        </motion.p>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.46, delay: reducedMotion ? 0 : 0.22, ease: VIYA_EASE }}
          className="mt-3 text-sm sm:text-base max-w-lg lg:max-w-xl leading-relaxed font-semibold text-[#1E3650] drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]"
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
              className="group relative inline-flex min-h-[44px] items-center gap-2 overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 whitespace-nowrap viya-btn-primary"
            >
              <span>{slide.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : 0.36, ease: VIYA_EASE }}
          >
            <Link
              to={slide.secondaryCta.to}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D5E1EC] bg-white/95 hover:bg-white hover:border-[#184E8A] text-[#0E294B] shadow-sm backdrop-blur-md px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>{slide.secondaryCta.label}</span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

const VALUE_MEDIA = [
  {
    icon: ShieldCheck,
    badgeBg: 'from-[#EFF6FC] to-[#E2EFFB] border-[#CBE0F4] text-[#184E8A]',
    imageSrc: '/assets/mission_solar_precision-sm.webp',
    imageFullSrc: '/assets/mission_solar_precision.webp',
    imageAlt: 'Engineers collaborating side by side to uphold transparent solar partnerships and trust',
    imagePosition: 'object-[50%_22%]',
  },
  {
    icon: Lightbulb,
    badgeBg: 'from-[#F4FAEF] to-[#E6F2D9] border-[#D4E6C5] text-[#5C8424]',
    imageSrc: divisionSolarShowcaseImg,
    imageFullSrc: divisionSolarShowcaseImg,
    imageAlt: 'Modern integrated solar industrial facility and sweeping ground-mount array showcasing innovation',
    imagePosition: 'object-center',
  },
  {
    icon: Zap,
    badgeBg: 'from-[#FFF9EA] to-[#FCEFCD] border-[#F2DC9B] text-[#B87B14]',
    imageSrc: '/assets/vision_clean_horizon-sm.webp',
    imageFullSrc: '/assets/vision_clean_horizon.webp',
    imageAlt: 'Expansive solar farm stretching toward the bright horizon symbolizing relentless drive',
    imagePosition: 'object-center',
  },
  {
    icon: Users,
    badgeBg: 'from-[#EFF6FC] to-[#E2EFFB] border-[#CBE0F4] text-[#184E8A]',
    imageSrc: '/assets/solar/projects/indian-residential-rooftop.webp',
    imageFullSrc: '/assets/solar/projects/indian-residential-rooftop.webp',
    imageAlt: 'Diverse residential and community rooftop solar installations across India',
    imagePosition: 'object-[50%_38%]',
  },
  {
    icon: Award,
    badgeBg: 'from-[#F4FAEF] to-[#E6F2D9] border-[#D4E6C5] text-[#5C8424]',
    imageSrc: '/assets/solar/projects/nacof-oorja-detail.webp',
    imageFullSrc: '/assets/solar/projects/nacof-oorja-detail.webp',
    imageAlt: 'High-precision utility solar arrays reflecting engineering excellence',
    imagePosition: 'object-center',
  },
];

function SolarValuesShowcase({
  values,
  prefersReduced,
}: {
  values: { title: string; description: string }[];
  prefersReduced: boolean;
}) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const lightboxVal = lightboxIdx !== null ? values[lightboxIdx] : null;
  const lightboxMedia = lightboxIdx !== null ? VALUE_MEDIA[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev !== null ? (prev + 1) % values.length : null));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev !== null ? (prev - 1 + values.length) % values.length : null
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, values.length]);

  const renderValueCard = (
    val: { title: string; description: string },
    idx: number
  ) => {
    const media = VALUE_MEDIA[idx] ?? VALUE_MEDIA[0];
    const IconComp = media.icon;

    return (
      <motion.article
        key={val.title}
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0.7, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.36, delay: idx * 0.04, ease: VIYA_EASE }}
        className="group relative flex w-full flex-col-reverse overflow-hidden rounded-2xl border border-[#D5E1EC] bg-gradient-to-br from-[#FFFFFF] via-[#FCFBF6] to-[#F3F8FC] shadow-[0_18px_42px_-24px_rgba(14,41,75,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#739A32]/50 hover:shadow-[0_24px_54px_-22px_rgba(14,41,75,0.22)] sm:flex-row sm:items-stretch sm:min-h-[262px] md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
      >
        {/* Left: Icon Badge, Heading, Description & Bottom Accent Bar */}
        <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-between p-5 sm:p-5 lg:p-6">
          <div>
            <span
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border bg-gradient-to-br shadow-2xs ${media.badgeBg}`}
            >
              <IconComp className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 font-display text-lg sm:text-xl font-extrabold leading-snug tracking-tight text-[#0E294B] transition-colors group-hover:text-[#184E8A]">
              {val.title}
            </h3>
            <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#2D4560]">
              {val.description}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="mt-4 h-[2.5px] w-10 rounded-full bg-gradient-to-r from-[#739A32] via-[#184E8A] to-[#E3A02B] opacity-80 transition-all duration-300 group-hover:w-14 group-hover:opacity-100"
          />
        </div>

        {/* Right: Uniform Identical-Size Rectangular Value Image + Smooth Curve Blend */}
        <button
          type="button"
          onClick={() => setLightboxIdx(idx)}
          aria-label={`Enlarge ${val.title} image`}
          className="group/img relative w-full shrink-0 overflow-hidden bg-[#EAF3FA] aspect-[16/10] sm:aspect-auto sm:w-[44%] sm:self-stretch cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#184E8A] focus-visible:outline-offset-[-3px]"
        >
          <SafeImage
            src={media.imageSrc}
            alt={media.imageAlt}
            priority
            decoding="sync"
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 220px, 200px"
            className={`h-full w-full object-cover ${media.imagePosition} brightness-[1.05] contrast-[1.04] saturate-[1.08] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.05]`}
          />

          {/* Subtle organic left-edge curve transition blending white card into rectangular photo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 220"
            preserveAspectRatio="none"
            className="pointer-events-none hidden sm:block absolute inset-y-0 -left-px z-10 h-full w-6"
          >
            <path d="M0,0 C24,58 24,162 0,220 L0,0 Z" fill="#FCFDFC" />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E294B]/30 via-transparent to-transparent opacity-50 transition-opacity duration-300 group-hover/img:opacity-75"
          />

          {/* Bottom-right circular Enlarge trigger matching reference button placement */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4E6C5] bg-[#F3F9EB]/95 text-[#3F6316] shadow-sm transition-all duration-250 group-hover/img:scale-110 group-hover/img:bg-[#184E8A] group-hover/img:border-white/40 group-hover/img:text-white"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </button>
      </motion.article>
    );
  };

  return (
    <>
      {/* 3 Above, 2 Centered Below — All 5 Cards & Images Equal Size */}
      <div className="flex flex-wrap justify-center gap-6">
        {values.map((val, idx) => renderValueCard(val, idx))}
      </div>

      {/* Our Value Click-to-Enlarge Lightbox Modal (portaled to document.body) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxIdx !== null && lightboxVal && lightboxMedia && (
              <motion.div
                key="solar-value-lightbox"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: prefersReduced ? 0 : 0.22, ease: VIYA_EASE }}
                onClick={() => setLightboxIdx(null)}
                className="fixed inset-0 z-[200] flex items-center justify-center bg-[#091E38]/82 p-3 sm:p-6 md:p-10"
                role="presentation"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="solar-value-lightbox-title"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ duration: prefersReduced ? 0 : 0.26, ease: VIYA_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#D5E1EC] bg-white shadow-[0_32px_90px_-18px_rgba(9,30,56,0.55)]"
                >
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full shrink-0 bg-gradient-to-r from-[#184E8A] via-[#739A32] to-[#E3A02B]"
                  />

                  <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#D5E1EC] bg-gradient-to-r from-[#FCFBF6] via-[#FFFFFF] to-[#F2F7FC] px-5 py-3.5 sm:px-7">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D5E1EC] bg-[#EFF6FC] text-[#184E8A]">
                        <Sun className="h-4 w-4 text-[#E3A02B]" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#184E8A]">
                          Our Value · Solar Showcase
                        </p>
                        <h4
                          id="solar-value-lightbox-title"
                          className="truncate font-display text-lg font-extrabold text-[#0E294B] sm:text-xl"
                        >
                          {lightboxVal.title}
                        </h4>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxIdx(null)}
                      aria-label="Close enlarged image"
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#D5E1EC] bg-white text-[#0E294B] transition-colors hover:border-[#184E8A] hover:bg-[#184E8A] hover:text-white"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <div className="relative flex min-h-0 flex-1 items-center justify-center bg-gradient-to-b from-[#EAF3FA] via-[#F5FAFE] to-[#FCFBF6] p-3 sm:p-5">
                    <img
                      src={lightboxMedia.imageFullSrc}
                      alt={lightboxMedia.imageAlt}
                      className="max-h-[54dvh] w-auto max-w-full rounded-2xl object-contain shadow-md sm:max-h-[62dvh]"
                    />
                  </div>

                  <div className="flex shrink-0 flex-col justify-between gap-4 border-t border-[#D5E1EC] bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-7">
                    <p className="max-w-2xl text-xs leading-relaxed text-[#2D4560] sm:text-sm">
                      {lightboxVal.description}
                    </p>

                    <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIdx((prev) =>
                            prev !== null ? (prev - 1 + values.length) % values.length : 0
                          )
                        }
                        aria-label="Previous value image"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D5E1EC] bg-[#F7FAFD] text-[#0E294B] transition-colors hover:border-[#184E8A] hover:bg-[#184E8A] hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIdx((prev) => (prev !== null ? (prev + 1) % values.length : 0))
                        }
                        aria-label="Next value image"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D5E1EC] bg-[#F7FAFD] text-[#0E294B] transition-colors hover:border-[#184E8A] hover:bg-[#184E8A] hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

function SolarPartnerBanner() {
  const reducedMotion = !!useReducedMotion();
  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: VIYA_EASE }}
      className="relative overflow-hidden rounded-3xl border border-[#D5E1EC] bg-gradient-to-br from-[#F2F7FC] via-[#FCFBF6] to-[#EAF3FB] px-6 py-8 sm:px-10 sm:py-11 shadow-[0_22px_54px_-22px_rgba(14,41,75,0.16)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#184E8A] via-[#739A32] to-[#E3A02B]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F3C852]/20 blur-3xl"
      />
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-3xl xl:max-w-4xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D5E1EC] bg-white/95 px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase text-[#184E8A] shadow-2xs">
            <SafeImage
              src="/assets/solar/viya-solar-logo.webp"
              alt="Viya Solar Solution Logo"
              className="h-3.5 w-auto object-contain"
            />
            <span aria-hidden="true" className="h-3.5 w-px bg-[#D5E1EC]" />
            <span>Solar Partner Advisory</span>
          </div>
          <h2 className="mt-3.5 font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight text-[#0E294B] leading-[1.16]">
            Tailored residential, commercial, and ground-mount solar advisory across India
          </h2>
        </div>
        <div className="shrink-0">
          <Link
            to="/solar/contact-us/"
            className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full viya-btn-primary px-7 py-3 text-sm sm:text-base font-semibold whitespace-nowrap"
          >
            <span>Request Solar Quote</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function SolarHome() {
  const prefersReduced = !!useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      {/* Section 1: Hero Carousel (EV Hero Composition + Solar Palette & Sunrise Glow) */}
      <section
        aria-label="Viya Solar Solutions Hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="relative min-h-[76vh] sm:min-h-[82vh] w-full overflow-hidden border-b border-[#D5E1EC] bg-[#FFFFFF] flex items-center"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            {SOLAR_HERO_SLIDES.map((slide, idx) => {
              const active = idx === slideIdx;
              return (
                <motion.div
                  key={slide.id}
                  initial={false}
                  animate={
                    prefersReduced
                      ? { opacity: active ? 1 : 0 }
                      : active
                        ? {
                            opacity: 1,
                            scale: slide.to.scale,
                            x: slide.to.x,
                            y: slide.to.y,
                          }
                        : {
                            opacity: 0,
                            scale: slide.from.scale,
                            x: slide.from.x,
                            y: slide.from.y,
                          }
                  }
                  transition={{
                    opacity: { duration: 0.75, ease: VIYA_EASE },
                    scale: { duration: active ? 6.2 : 0.4, ease: 'linear' },
                    x: { duration: active ? 6.2 : 0.4, ease: 'linear' },
                    y: { duration: active ? 6.2 : 0.4, ease: 'linear' },
                  }}
                  aria-hidden={!active}
                  className="absolute inset-0 pointer-events-none"
                >
                  <SafeImage
                    src={slide.src}
                    srcSet={slide.srcSet}
                    sizes="100vw"
                    alt={slide.alt}
                    priority={idx === 0}
                    className={`h-full w-full object-cover object-center ${slide.imgToneClass}`}
                  />
                  {!prefersReduced && active && (
                    <div
                      aria-hidden="true"
                      style={{
                        background: `radial-gradient(ellipse 56% 50% at ${slide.sunriseOrigin}, rgba(255,222,120,0.34) 0%, rgba(115,154,50,0.12) 48%, transparent 80%)`,
                      }}
                      className="pointer-events-none absolute inset-0"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Soft sunlit left legibility veil that keeps solar panels bright and vibrant */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.88)_0%,rgba(252,251,246,0.72)_44%,rgba(255,248,225,0.34)_68%,rgba(243,200,82,0.08)_88%,transparent_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.90)_0%,rgba(252,251,246,0.74)_30%,rgba(255,248,225,0.28)_48%,rgba(115,154,50,0.06)_66%,transparent_84%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_18%,rgba(255,228,138,0.24),transparent_52%),radial-gradient(circle_at_72%_88%,rgba(115,154,50,0.12),transparent_48%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FFFFFF]/45 via-[#FCFBF6]/15 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FCFBF6]/55 via-[#FCFBF6]/15 to-transparent"
          />
        </div>

        <div className="relative z-10 viya-container py-10 sm:py-16 lg:py-24 w-full">
          <div className="min-h-[260px] sm:min-h-[300px] lg:min-h-[320px] flex flex-col justify-center">
            <SolarHeroSlideTypography slide={activeSlide} reducedMotion={prefersReduced} />
          </div>

          <div className="mt-8 sm:mt-10 flex items-center justify-between gap-4 border-t pt-5 border-[#184E8A]/16">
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
                    className={`group relative h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-12 bg-[#D5E1EC]'
                        : 'w-6 bg-[#D5E1EC] hover:bg-[#184E8A]/55'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="solarHeroSlideIndicator"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#184E8A] via-[#739A32] to-[#E3A02B]"
                        transition={{ duration: 0.35, ease: VIYA_EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D5E1EC] bg-white/95 text-[#0E294B] shadow-sm hover:border-[#184E8A] hover:bg-[#184E8A] hover:text-white backdrop-blur-md transition-all cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D5E1EC] bg-white/95 text-[#0E294B] shadow-sm hover:border-[#184E8A] hover:bg-[#184E8A] hover:text-white backdrop-blur-md transition-all cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: About Viya + Unified Mission & Vision */}
      <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-[#F6FAFE] via-[#FFFFFF] to-[#EFF7FC] overflow-hidden border-b border-[#D5E1EC]/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_44%_at_82%_26%,rgba(115,154,50,0.09),transparent_68%),radial-gradient(ellipse_52%_42%_at_18%_72%,rgba(227,160,43,0.08),transparent_65%),radial-gradient(ellipse_48%_38%_at_65%_78%,rgba(13,105,173,0.07),transparent_65%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-20 w-full opacity-55"
        >
          <path
            d="M0,74 C360,118 960,22 1440,68 L1440,120 L0,120 Z"
            fill="#E8F3FC"
          />
        </svg>

        <div className="relative z-10 viya-container">
          <div className="mx-auto w-full max-w-[1340px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <DirectionalReveal direction="left" className="lg:col-span-7">
              <div className="flex w-full flex-col items-start">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4E6C5] bg-[#F5FAEF] px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase text-[#184E8A] shadow-2xs">
                  <Sun className="h-3.5 w-3.5 text-[#E3A02B] shrink-0" aria-hidden="true" />
                  <span>Clean Energy Economy · Est. 2021</span>
                </div>
                <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.08] tracking-tight text-[#0E294B]">
                  About <span className="text-[#0D69AD]">Viya</span>
                </h2>
                <div
                  aria-hidden="true"
                  className="mt-3 h-[3px] w-14 rounded-full bg-gradient-to-r from-[#E3A02B] via-[#739A32] to-[#0D69AD]"
                />
                {(() => {
                  const parts = SOLAR_HOME_DATA.aboutBody.split('Founded in 2021,');
                  return parts.length === 2 ? (
                    <div className="mt-4 w-full space-y-3 text-sm sm:text-[16px] leading-[1.72] text-[#2D4560]">
                      <p>{parts[0].trim()}</p>
                      <p>Founded in 2021,{parts[1]}</p>
                    </div>
                  ) : (
                    <p className="mt-4 w-full text-sm sm:text-[16px] leading-[1.72] text-[#2D4560]">
                      {SOLAR_HOME_DATA.aboutBody}
                    </p>
                  );
                })()}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to="/solar/about-us/"
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full viya-btn-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
                  >
                    <span>Read More About Viya Solar</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/solar/projects/"
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full viya-btn-outline px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </DirectionalReveal>

            <div className="lg:col-span-5">
              <div className="relative w-full py-2 pl-2 pr-1">
                {/* Offset subtle outline accent frame behind compact image */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-3 top-4 bottom-0.5 rounded-2xl border-[1.5px] border-[#739A32]/35 bg-[#F4FAF0]/70 -rotate-[1.4deg] lg:[transform:perspective(1100px)_rotateY(-5deg)_rotate(-1deg)]"
                />

                {/* Subtle Solar botanical accent behind top-right edge */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 140"
                  className="pointer-events-none absolute -top-2 -right-2 z-10 h-24 w-20 opacity-75"
                  fill="none"
                >
                  <path
                    d="M36 92C22 52 54 14 106 10C102 58 76 92 36 92Z"
                    fill="#739A32"
                    fillOpacity="0.24"
                  />
                  <path
                    d="M44 126C36 90 66 56 114 54C108 98 82 126 44 126Z"
                    fill="#5C8424"
                    fillOpacity="0.2"
                  />
                </svg>

                {/* Medium Compact Landscape Photographic Frame */}
                <div className="relative z-20 aspect-[16/10] w-full overflow-hidden rounded-2xl border-[3px] border-white bg-[#EAF3FA] shadow-[0_20px_46px_-18px_rgba(14,41,75,0.26)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:[transform:perspective(1100px)_rotateY(-5.5deg)_rotate(-0.3deg)] lg:hover:[transform:perspective(1100px)_rotateY(-2.5deg)_rotate(0deg)]">
                  <SolarCinematicImage
                    direction="right"
                    className="h-full w-full rounded-xl"
                  >
                    <SafeImage
                      src="/assets/solar/solar-about-panels-sm.webp"
                      srcSet="/assets/solar/solar-about-panels-sm.webp 680w, /assets/solar/solar-about-panels.webp 1280w"
                      sizes="(max-width: 639px) 92vw, (max-width: 1023px) 84vw, 520px"
                      width={680}
                      height={425}
                      alt="Viya Solar Photovoltaic Panels"
                      priority
                      decoding="sync"
                      className="h-full w-full object-cover object-center brightness-[1.06] contrast-[1.06] saturate-[1.15]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0D69AD]/10 via-transparent to-[#F3C852]/20"
                    />
                  </SolarCinematicImage>
                </div>
              </div>
            </div>
          </div>

          {/* Two Symmetrical Side-by-Side Cards: Our Mission & Our Vision */}
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.06, ease: VIYA_EASE }}
            className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
          >
            <article className="group relative flex items-start gap-4 sm:gap-5 rounded-2xl border border-[#D5E1EC] bg-gradient-to-br from-[#FFFFFF] via-[#FCFBF6] to-[#F3F8FC] p-5 sm:p-6 shadow-[0_14px_34px_-20px_rgba(14,41,75,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#739A32]/55 hover:shadow-[0_18px_40px_-18px_rgba(14,41,75,0.2)]">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border border-[#D4E6C5] bg-gradient-to-br from-[#F3F9EB] to-[#E6F1D8] text-[#5C8424] shadow-2xs transition-transform duration-300 group-hover:scale-105">
                <Target className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0E294B]">
                  {SOLAR_HOME_DATA.missionHeading}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2D4560]">
                  {SOLAR_HOME_DATA.missionBody}
                </p>
              </div>
            </article>

            <article className="group relative flex items-start gap-4 sm:gap-5 rounded-2xl border border-[#D5E1EC] bg-gradient-to-br from-[#FFFFFF] via-[#FCFBF6] to-[#F3F8FC] p-5 sm:p-6 shadow-[0_14px_34px_-20px_rgba(14,41,75,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0D69AD]/55 hover:shadow-[0_18px_40px_-18px_rgba(14,41,75,0.2)]">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border border-[#CBE0F4] bg-gradient-to-br from-[#EDF5FC] to-[#DFEEFA] text-[#184E8A] shadow-2xs transition-transform duration-300 group-hover:scale-105">
                <Eye className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0E294B]">
                  {SOLAR_HOME_DATA.visionHeading}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2D4560]">
                  {SOLAR_HOME_DATA.visionBody}
                </p>
              </div>
            </article>
          </motion.div>
          </div>
        </div>
      </section>

      <EnergyDividerLine variant="solar" />

      {/* Section 3: Our Value (Balanced 5-Card Solar Value Grid with Click-to-Enlarge Lightbox) */}
      <section className="relative py-14 sm:py-18 lg:py-22 bg-gradient-to-b from-[#FFFFFF] via-[#FCFBF6] to-[#F4F9FD] border-b border-[#D5E1EC] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_80%_16%,rgba(227,160,43,0.08),transparent_70%),radial-gradient(ellipse_48%_42%_at_18%_82%,rgba(13,105,173,0.07),transparent_68%)]"
        />
        <div className="relative z-10 viya-container">
          <div className="mx-auto w-full max-w-[1340px]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 sm:mb-11">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4E6C5] bg-[#F5FAEF] px-3.5 py-1 text-xs font-bold tracking-[0.14em] uppercase text-[#184E8A] shadow-2xs">
                  <Sun className="h-3.5 w-3.5 text-[#E3A02B] shrink-0" aria-hidden="true" />
                  <span>Principles That Guide Us</span>
                </div>
                <motion.h2
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0.75, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.38, ease: VIYA_EASE }}
                  className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#0E294B]"
                >
                  Our Value
                </motion.h2>
                <div
                  aria-hidden="true"
                  className="mt-2.5 h-[3px] w-14 rounded-full bg-gradient-to-r from-[#E3A02B] via-[#739A32] to-[#0D69AD]"
                />
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#2D4560] max-w-md">
                Five core commitments powering every solar rooftop, commercial array, and utility partnership we deliver.
              </p>
            </div>

            <SolarValuesShowcase
              values={SOLAR_HOME_DATA.values}
              prefersReduced={prefersReduced}
            />
          </div>
        </div>
      </section>

      {/* Section 4: Our Projects (Frosted Dual-Card Solar Showcase) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B253A] via-[#133A3F] to-[#1C4843] py-14 sm:py-18 lg:py-22 text-white">
        {/* Atmospheric solar-green radial depth & gentle golden sunbeam arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_76%_18%,rgba(141,198,63,0.16),transparent_70%),radial-gradient(ellipse_48%_45%_at_16%_85%,rgba(24,78,138,0.34),transparent_72%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 sm:h-72 w-full opacity-55"
        >
          <defs>
            <linearGradient id="solarProjectsRibbon" x1="0%" y1="30%" x2="100%" y2="55%">
              <stop offset="0%" stopColor="#8DC63F" stopOpacity="0" />
              <stop offset="48%" stopColor="#D7EC7B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F3C852" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-60,42 C340,18 680,152 1500,82"
            stroke="url(#solarProjectsRibbon)"
            strokeWidth="2.2"
            fill="none"
          />
          <path
            d="M-40,118 C420,210 920,64 1480,174"
            stroke="url(#solarProjectsRibbon)"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            fill="none"
          />
        </svg>

        {/* Subtle botanical leaf silhouette accent on bottom-right corner matching reference */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 120"
          className="pointer-events-none absolute -bottom-3 -right-3 h-28 w-36 opacity-50"
          fill="none"
        >
          <path
            d="M34 114C46 58 94 24 154 22C136 78 92 110 34 114Z"
            fill="#8DC63F"
            fillOpacity="0.28"
          />
          <path
            d="M72 118C88 82 120 62 158 64C144 98 112 118 72 118Z"
            fill="#739A32"
            fillOpacity="0.34"
          />
        </svg>

        <div className="relative z-10 viya-container">
          <div className="mx-auto w-full max-w-[1340px]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] uppercase text-[#E9F5E3]">
                  <Sparkles className="h-3.5 w-3.5 text-[#A3E635]" aria-hidden="true" />
                  <span>Our Projects</span>
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-white">
                  Our Projects
                </h2>
              </div>

              <Link
                to="/solar/projects/"
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/28 bg-white/10 px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0E294B] self-start sm:self-auto whitespace-nowrap"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
              {SOLAR_PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0.15, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: VIYA_EASE }}
                  className="group relative flex flex-col sm:flex-row items-stretch sm:items-center gap-5 rounded-2xl border border-white/22 bg-white/[0.08] p-4 sm:p-5 backdrop-blur-xs shadow-[0_24px_56px_-22px_rgba(4,16,28,0.62)] transition-all duration-300 hover:-translate-y-1 hover:border-[#A3E635]/45 hover:bg-white/[0.12]"
                >
                  <Link
                    to={`/solar/projects/${project.slug}`}
                    className="relative w-full sm:w-[44%] shrink-0 overflow-hidden rounded-xl border border-white/15 bg-[#0C2436] aspect-[16/10.5]"
                  >
                    <SafeImage
                      src={project.cardImage}
                      alt={project.title}
                      loading="eager"
                      decoding="sync"
                      sizes="(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 280px"
                      className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                        project.id === 'indian-residential-solar-rooftop'
                          ? 'object-[50%_42%]'
                          : 'object-[52%_55%]'
                      }`}
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold leading-snug text-white transition-colors group-hover:text-[#F3C852]">
                      <Link to={`/solar/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#E2EDF2]/90 line-clamp-3">
                      {project.cardExcerpt}
                    </p>
                    <div className="mt-4">
                      <Link
                        to={`/solar/projects/${project.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/95 transition-colors hover:text-[#A3E635]"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Diving into the Numbers */}
      <NumbersSection variant="solar" />

      {/* Section 6: Frequently Asked Questions (Asymmetric 40/60 Open Editorial Layout) */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#F4F8FC] via-[#FCFBF6] to-[#FFFFFF] overflow-x-clip">
        <div
          aria-hidden="true"
          className="viya-solar-panel-grid pointer-events-none absolute inset-0 opacity-50"
        />
        <div className="relative z-10 viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <ClipReveal className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D5E1EC] bg-white px-3.5 py-1 text-xs font-bold tracking-wider uppercase text-[#184E8A] shadow-2xs">
                <Sun className="h-3.5 w-3.5 text-[#E3A02B]" aria-hidden="true" />
                <span>Common Solar Questions</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E294B]">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2D4560]">
                Clear answers on solar panel lifespan, net metering, savings, and rooftop installation.
              </p>
              <div className="mt-6">
                <Link
                  to="/solar/contact-us/"
                  className="group/faq viya-solar-link gap-2 text-sm font-bold text-[#184E8A] hover:text-[#739A32] whitespace-nowrap"
                >
                  <span>Ask our Solar engineers</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/faq:translate-x-1" />
                </Link>
              </div>
            </ClipReveal>

            <div className="lg:col-span-8 divide-y divide-[#D5E1EC] border-y border-[#D5E1EC]">
              {SOLAR_HOME_DATA.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`transition-colors duration-200 ${
                      isOpen ? 'bg-white/95' : 'hover:bg-white/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 py-5 px-2 sm:px-4 text-left cursor-pointer group"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                            isOpen
                              ? 'bg-gradient-to-br from-[#184E8A] to-[#739A32] text-white shadow-xs'
                              : 'bg-[#EFF6FC] text-[#184E8A] border border-[#D5E1EC] group-hover:border-[#184E8A]'
                          }`}
                        >
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-base sm:text-lg font-bold text-[#0E294B] leading-snug transition-colors duration-200 group-hover:text-[#184E8A]">
                          {faq.question}
                        </span>
                      </div>
                      <span
                        className={`viya-solar-icon-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'bg-gradient-to-br from-[#184E8A] to-[#739A32] border-[#184E8A] text-white rotate-180'
                            : 'border-[#D5E1EC] bg-white text-[#184E8A] group-hover:border-[#184E8A]'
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
                          <div className="pb-6 pt-1 pl-14 pr-4 sm:pl-16 text-sm sm:text-base leading-[1.75] text-[#2D4560]">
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
        </div>
      </section>

      {/* Section 7: Enquiry Form + Partner Advisory Banner (EV Spacing Rhythm) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#FCFBF6] via-[#FFFFFF] to-[#F2F7FC] border-t border-[#D5E1EC] overflow-x-clip">
        <div className="viya-container space-y-12 lg:space-y-16">
          <div className="mx-auto max-w-5xl">
            <InquiryForm division="solar" hideContactInfo />
          </div>
          <SolarPartnerBanner />
        </div>
      </section>
    </div>
  );
}
