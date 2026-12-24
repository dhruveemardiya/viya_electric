import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  animate,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Eye,
  Handshake,
  Leaf,
  Lightbulb,
  Settings,
  ShieldCheck,
  Sun,
  UserRound,
  Users,
  Wrench,
} from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { SOLAR_ABOUT_DATA } from '../../data/solarData';
import {
  ClipReveal,
  DirectionalReveal,
  ImageMaskReveal,
  ParallaxFrame,
  SolarCinematicImage,
  StaggerGroup,
  StaggerItem,
  VIYA_EASE,
} from '../../components/MotionPrimitives';

function CoreValueVector({
  id,
  className = '',
}: {
  id: string;
  className?: string;
}) {
  const inkPrimary = '#0E294B';
  const inkSecondary = '#184E8A';
  const inkMid = '#2E7D63';
  const inkSoft = '#EFF6FC';
  const gold = '#E3A02B';
  const goldSoft = '#184E8A';
  const leafFill = '#739A32';
  const leafDark = '#567622';

  switch (id) {
    case 'safety':
      return (
        <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <path
            d="M25 58 A36 36 0 1 1 95 54"
            stroke={gold}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M60 19 L84 28 V47 C84 62 73 72 60 77 C47 72 36 62 36 47 V28 L60 19 Z"
            fill={inkSecondary}
          />
          <path
            d="M60 19 L84 28 V47 C84 62 73 72 60 77 V19 Z"
            fill={inkPrimary}
            fillOpacity={0.22}
          />
          <path
            d="M60 23.5 L80 31 V46.5 C80 59.5 70.8 68.5 60 72.8 C49.2 68.5 40 59.5 40 46.5 V31 L60 23.5 Z"
            stroke="#FFFFFF"
            strokeOpacity={0.35}
            strokeWidth="1.2"
          />
          <path
            d="M50 47 L57 54 L71 39"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="origin-[33px_68px] transition-transform duration-300 group-hover:scale-105">
            <path d="M22 61 C31 59 38 64 41 73 C31 75 24 70 22 61 Z" fill={leafFill} />
            <path d="M22 61 C28 65 34 69 41 73" stroke={leafDark} strokeWidth="1.3" strokeLinecap="round" />
          </g>
          <g transform="translate(70 55)">
            <path d="M3 2 L28 4 L33 22 L0 20 Z" fill={inkPrimary} stroke="#FFFFFF" strokeWidth="1.2" />
            <line x1="11.5" y1="2.7" x2="11" y2="20.7" stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="1" />
            <line x1="20" y1="3.4" x2="22" y2="21.4" stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="1" />
            <line x1="1.8" y1="11" x2="30.5" y2="13" stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="1" />
          </g>
        </svg>
      );

    case 'quality':
      return (
        <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <g className="origin-[90px_24px] transition-transform duration-500 group-hover:rotate-12">
            <circle cx="90" cy="24" r="9.5" fill={gold} />
            <g stroke={gold} strokeWidth="2.2" strokeLinecap="round">
              <line x1="90" y1="8" x2="90" y2="11.5" />
              <line x1="90" y1="36.5" x2="90" y2="40" />
              <line x1="74" y1="24" x2="77.5" y2="24" />
              <line x1="102.5" y1="24" x2="106" y2="24" />
              <line x1="78.8" y1="12.8" x2="81.4" y2="15.4" />
              <line x1="98.6" y1="32.6" x2="101.2" y2="35.2" />
              <line x1="78.8" y1="35.2" x2="81.4" y2="32.6" />
              <line x1="98.6" y1="15.4" x2="101.2" y2="12.8" />
            </g>
          </g>
          <path d="M22 76 Q58 72 92 76" stroke={inkMid} strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="44" y="64" width="6" height="11" fill={inkPrimary} />
          <rect x="66" y="64" width="6" height="10" fill={inkPrimary} />
          <path
            d="M18 32 L78 36 L88 67 L26 65 Z"
            fill={inkSecondary}
            stroke={inkPrimary}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <g stroke="#FFFFFF" strokeOpacity="0.72" strokeWidth="1.4">
            <line x1="20.6" y1="43" x2="81.4" y2="46.5" />
            <line x1="23.3" y1="54" x2="84.7" y2="57" />
            <line x1="38" y1="33.3" x2="46.5" y2="65.7" />
            <line x1="58" y1="34.7" x2="67" y2="66.3" />
          </g>
        </svg>
      );

    case 'respect':
      return (
        <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <path
            d="M28 42 A34 30 0 0 1 92 42"
            stroke={gold}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <g className="origin-center transition-transform duration-300 group-hover:scale-[1.04]">
            <path d="M16 48 L29 37 L37 49 L24 59 Z" fill="#0F365D" />
            <path d="M104 48 L91 37 L83 49 L96 59 Z" fill="#154A7B" />
            <path
              d="M34 45 L49 36 C54 34 59 35 64 38 L78 46 C81 48 80 53 76 55 L58 67 C53 70 46 69 41 64 L31 53 C29 50 31 47 34 45 Z"
              fill={inkMid}
            />
            <path
              d="M84 46 L68 37 C63 34 57 35 52 38 L42 46 C39 48 41 53 45 53 C48 53 52 50 56 47 L73 59 C76 61 81 59 83 55 L86 50 C87 48 86 46.8 84 46 Z"
              fill={inkSecondary}
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <g fill={inkPrimary}>
              <rect x="43" y="59" width="5" height="9" rx="2.5" transform="rotate(-35 45.5 63.5)" />
              <rect x="48.5" y="62" width="5" height="9" rx="2.5" transform="rotate(-35 51 66.5)" />
              <rect x="54" y="64.5" width="5" height="8.5" rx="2.5" transform="rotate(-35 56.5 68.7)" />
            </g>
          </g>
        </svg>
      );

    case 'entrepreneurship':
      return (
        <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ent-bar-l" x1="20" y1="78" x2="96" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={inkMid} />
              <stop offset="100%" stopColor="#103459" />
            </linearGradient>
          </defs>
          <rect x="24" y="58" width="13" height="20" rx="2.5" fill="url(#ent-bar-l)" />
          <rect x="41" y="49" width="13" height="29" rx="2.5" fill="url(#ent-bar-l)" />
          <rect x="58" y="39" width="13" height="39" rx="2.5" fill="url(#ent-bar-l)" />
          <rect x="75" y="29" width="13" height="49" rx="2.5" fill="url(#ent-bar-l)" />
          <g className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <path
              d="M22 44 Q57 38 87 18"
              stroke={gold}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <path d="M77 16 L93 13.5 L88 28 Z" fill={gold} />
          </g>
          <g className="origin-[91px_72px] transition-transform duration-300 group-hover:scale-105">
            <path d="M84 78 C85 68 92 63 102 64 C101 74 94 79 84 78 Z" fill={leafFill} />
            <path d="M84 78 C89 73 95 69 102 64" stroke={leafDark} strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'innovation':
      return (
        <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <g stroke={gold} strokeWidth="2.5" strokeLinecap="round">
            <line x1="60" y1="10" x2="60" y2="16" />
            <line x1="36" y1="18" x2="41" y2="23" />
            <line x1="84" y1="18" x2="79" y2="23" />
            <line x1="25" y1="40" x2="32" y2="40" />
            <line x1="95" y1="40" x2="88" y2="40" />
          </g>
          <path
            d="M60 22 C46.5 22 38 31.5 38 43.5 C38 51.5 42.8 57.2 46.8 62.2 C48.2 64 49 66.2 49 68.5 H71 C71 66.2 71.8 64 73.2 62.2 C77.2 57.2 82 51.5 82 43.5 C82 31.5 73.5 22 60 22 Z"
            fill={inkSoft}
            stroke={inkPrimary}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <g stroke={inkPrimary} strokeWidth="2.6" strokeLinecap="round">
            <line x1="51" y1="73" x2="69" y2="73" />
            <line x1="52.5" y1="78" x2="67.5" y2="78" />
            <line x1="55.5" y1="82.5" x2="64.5" y2="82.5" />
          </g>
          <g className="origin-[60px_54px] transition-transform duration-300 group-hover:scale-105">
            <path d="M59.5 64 V51" stroke={leafDark} strokeWidth="2" strokeLinecap="round" />
            <path d="M60 54 C52 50 51 40 60 33 C69 40 68 50 60 54 Z" fill={leafFill} />
            <path d="M60 35 V54" stroke={leafDark} strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'sustainability':
      return (
        <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <path
            d="M59 17 A31 31 0 0 0 59 79"
            stroke={gold}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="60" cy="48" r="24" fill="#DCEEFF" stroke={inkSecondary} strokeWidth="1.8" />
          <clipPath id="globe-clip-l">
            <circle cx="60" cy="48" r="23.5" />
          </clipPath>
          <g clipPath="url(#globe-clip-l)" fill="#2566A8">
            <path d="M40 31 C47 28 53 33 52 40 C51 46 44 49 47 56 C50 63 45 71 39 69 C35 60 34 41 40 31 Z" />
            <path d="M61 27 C69 25 79 30 82 39 C79 44 73 43 70 48 C68 52 75 56 76 62 C72 67 64 66 61 58 C59 52 63 45 58 41 C55 37 57 29 61 27 Z" />
          </g>
          <circle cx="60" cy="48" r="24" stroke={inkPrimary} strokeOpacity="0.22" strokeWidth="1.2" />
          <g className="origin-[81px_67px] transition-transform duration-300 group-hover:scale-105">
            <path d="M71 75 C72 60 81 53 93 55 C91 68 83 76 71 75 Z" fill={leafFill} />
            <path d="M71 75 C78 68 85 62 93 55" stroke={leafDark} strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'working-together':
      return (
        <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <path
            d="M28 42 A34 30 0 0 1 92 42"
            stroke={gold}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <g className="transition-transform duration-300 group-hover:-translate-x-0.5">
            <circle cx="32" cy="46" r="7" fill={inkMid} />
            <path d="M18 72 C18 61.5 24 56 32 56 C40 56 46 61.5 46 72 Z" fill={inkMid} />
          </g>
          <g className="transition-transform duration-300 group-hover:translate-x-0.5">
            <circle cx="88" cy="46" r="7" fill={inkMid} />
            <path d="M74 72 C74 61.5 80 56 88 56 C96 56 102 61.5 102 72 Z" fill={inkMid} />
          </g>
          <circle cx="60" cy="40" r="9.5" fill={inkPrimary} />
          <path
            d="M39 76 C39 61.5 48 53.5 60 53.5 C72 53.5 81 61.5 81 76 Z"
            fill={inkSecondary}
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
        </svg>
      );

    case 'integrity':
    default:
      return (
        <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <path
            d="M60 19 L84 28 V47 C84 62 73 72 60 77 C47 72 36 62 36 47 V28 L60 19 Z"
            fill="#FFFFFF"
            fillOpacity={0.85}
          />
          <path
            d="M60 19 L36 28 V47 C36 62 47 72 60 77"
            stroke={inkPrimary}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M60 19 L84 28 V47 C84 62 73 72 60 77"
            stroke={goldSoft}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M49 47 L57 55 L72 38"
            stroke={inkPrimary}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 origin-center group-hover:scale-105"
          />
          <g className="origin-[81px_67px] transition-transform duration-300 group-hover:scale-105">
            <path d="M70 76 C71 62 80 56 91 58 C89 70 81 77 70 76 Z" fill={leafFill} />
            <path d="M70 76 C77 69 83 64 91 58" stroke={leafDark} strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
}

function CoreValueCard({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  return (
    <StaggerItem direction="up" className="h-full">
      <article className="group relative flex h-full flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#D5E1EC] bg-white/95 px-3.5 py-6 sm:px-6 sm:py-8 text-center shadow-[0_14px_34px_-20px_rgba(14,41,75,0.12)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#184E8A]/45 hover:bg-gradient-to-b hover:from-[#FFFFFF] hover:to-[#F3F9FF] hover:shadow-[0_24px_54px_-20px_rgba(24,78,138,0.22)]">
        {/* Top subtle blue-green-yellow highlight rule */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-center scale-x-0 bg-gradient-to-r from-[#184E8A] via-[#739A32] to-[#E3A02B] transition-transform duration-300 group-hover:scale-x-100"
        />

        {/* Soft ambient sky-blue glow behind icon on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18)_0%,transparent_72%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Framed Custom Solar Vector Icon Showcase */}
        <div className="relative z-10 flex h-[80px] w-[104px] sm:h-[96px] sm:w-[124px] items-center justify-center rounded-2xl border border-[#E2ECF5] bg-gradient-to-br from-[#F4FAFF] via-[#FFFFFF] to-[#F1F8EC] p-2 sm:p-2.5 shadow-2xs transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:border-[#CBE0F4]">
          <CoreValueVector id={id} className="h-full w-full" />
        </div>

        {/* Value Heading & Minimal Solar Accent */}
        <div className="relative z-10 mt-4 sm:mt-5 flex w-full flex-col items-center">
          <h3 className="font-display text-[13.5px] min-[420px]:text-[15px] sm:text-[18px] font-extrabold leading-snug tracking-tight text-[#0E294B] transition-colors duration-200 group-hover:text-[#184E8A]">
            {title}
          </h3>

          <div aria-hidden="true" className="mt-3.5 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#739A32] opacity-80" />
            <span className="h-[2.5px] w-10 rounded-full bg-gradient-to-r from-[#184E8A] via-[#38BDF8] to-[#E3A02B] transition-all duration-400 ease-out group-hover:w-16" />
          </div>
        </div>
      </article>
    </StaggerItem>
  );
}

const CAPABILITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'project-management': Settings,
  communication: UserRound,
  'problem-solving': Lightbulb,
  'construction-knowledge': Wrench,
  'team-leadership': Users,
  'client-relations': Handshake,
};

function SolarClickZoomImage({
  src,
  srcSet,
  sizes,
  alt,
  fallbackLabel,
  ariaLabel,
  priority = false,
  objectPosition = 'object-center',
  aspectClass = 'aspect-[4/3]',
}: {
  src: string;
  srcSet?: string;
  sizes: string;
  alt: string;
  fallbackLabel: string;
  ariaLabel: string;
  priority?: boolean;
  objectPosition?: string;
  aspectClass?: string;
}) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const animCleanupRef = useRef<ReturnType<typeof animate> | null>(null);
  const prefersReduced = !!useReducedMotion();

  useEffect(() => {
    return () => {
      animCleanupRef.current?.stop();
    };
  }, []);

  const handleTrigger = () => {
    if (prefersReduced || !mediaRef.current) return;
    animCleanupRef.current?.stop();
    animCleanupRef.current = animate(
      mediaRef.current,
      { scale: [1.08, 1] },
      { duration: 0.72, ease: VIYA_EASE }
    );
  };

  return (
    <button
      type="button"
      onClick={handleTrigger}
      aria-label={ariaLabel}
      className={`relative block ${aspectClass} w-full overflow-hidden rounded-2xl bg-[#EEF4FA] border border-[#D5E1EC] shadow-lg text-left cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#184E8A] focus-visible:outline-offset-4`}
    >
      <motion.div
        ref={mediaRef}
        initial={prefersReduced ? { scale: 1 } : { scale: 1.08 }}
        className="h-full w-full origin-center will-change-transform"
      >
        <SafeImage
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          priority={priority}
          loading={priority ? undefined : 'eager'}
          fallbackLabel={fallbackLabel}
          className={`h-full w-full object-cover ${objectPosition}`}
        />
      </motion.div>
    </button>
  );
}

export function SolarAbout() {
  const reducedMotion = !!useReducedMotion();
  const capRef = useRef<HTMLElement>(null);

  const { scrollYProgress: capProgress } = useScroll({
    target: capRef,
    offset: ['start end', 'end start'],
  });
  const capBgY = useTransform(capProgress, [0, 1], ['-6%', '6%']);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      {/* Section 1: Hero Banner (Matching EvAbout Composition + Solar Brand Palette) */}
      <section
        id="about-us"
        className="relative overflow-hidden border-b py-20 lg:py-24 border-[#D5E1EC] bg-gradient-to-br from-[#FFFFFF] via-[#FCFBF6] to-[#EEF5FC]"
      >
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? false : { scale: 1.07, opacity: 0.72 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.1, ease: VIYA_EASE }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <SafeImage
            src={SOLAR_ABOUT_DATA.heroImage}
            alt="Utility-scale solar array powered by Viya Solar Solutions"
            priority
            className="h-full w-full object-cover object-center brightness-[1.03] contrast-[1.05] saturate-[1.08]"
          />
        </motion.div>

        {!reducedMotion && (
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          >
            <defs>
              <linearGradient id="solarAboutHeroBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#184E8A" stopOpacity="0" />
                <stop offset="50%" stopColor="#739A32" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#E3A02B" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M-60,250 C260,185 580,270 920,205 C1180,155 1340,210 1500,180"
              fill="none"
              stroke="url(#solarAboutHeroBeam)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.75 }}
              transition={{ duration: 1.6, ease: VIYA_EASE }}
            />
          </svg>
        )}

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.95)_0%,rgba(252,251,246,0.88)_44%,rgba(238,245,252,0.56)_68%,rgba(243,200,82,0.16)_90%,rgba(238,245,252,0.06)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(252,251,246,0.84)_34%,rgba(238,245,252,0.40)_54%,rgba(243,200,82,0.06)_74%,transparent_90%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FFFFFF]/65 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FCFBF6]/65 to-transparent" />

        <div className="relative z-10 viya-container">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#184E8A]/25 bg-white/92 px-3.5 py-1 text-xs sm:text-sm font-semibold text-[#184E8A] shadow-xs backdrop-blur-md"
          >
            <Sun className="h-3.5 w-3.5 text-[#E3A02B]" aria-hidden="true" />
            <span>{SOLAR_ABOUT_DATA.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
            className="mt-2.5 font-display text-3xl sm:text-5xl font-extrabold max-w-2xl lg:max-w-3xl leading-[1.12] tracking-tight text-[#0E294B]"
          >
            Viya Solar <span className="text-[#184E8A]">Solution</span>
          </motion.h1>

          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
            className="mt-5 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r from-[#184E8A] via-[#739A32] to-[#E3A02B]"
          />
        </div>
      </section>

      {/* Section 2: Who We Are + Twin Staggered Arched Parallax Frames (Matching EvAbout Pattern) */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-b from-[#FFFFFF] via-[#FAFBFD] to-[#F2F7FC] overflow-hidden">
        <div
          aria-hidden="true"
          className="viya-solar-sunrays pointer-events-none absolute inset-0 opacity-60"
        />
        <div className="relative z-10 viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <DirectionalReveal direction="left" className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex self-start items-center gap-2 rounded-full border border-[#D5E1EC] bg-white px-3 py-1 shadow-2xs">
                <SafeImage
                  src="/assets/solar/viya-solar-logo.webp"
                  alt="Viya Solar Solution"
                  className="h-3.5 w-auto object-contain"
                />
                <span aria-hidden="true" className="h-3 w-px bg-[#D5E1EC]" />
                <span className="text-xs font-semibold text-[#184E8A]">Viya Group</span>
              </div>

              <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-[#0E294B] leading-tight tracking-tight">
                {SOLAR_ABOUT_DATA.eyebrow}
              </h2>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed viya-body">
                {SOLAR_ABOUT_DATA.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/solar/projects/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg viya-btn-primary px-6 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Explore Solar Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/solar/leadership/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg viya-btn-outline px-5 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Our Leadership</span>
                </Link>
              </div>
            </DirectionalReveal>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
                <ImageMaskReveal
                  direction="left"
                  delay={0.05}
                  className="group relative h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[360px] rounded-t-[84px] sm:rounded-t-[120px] rounded-b-[18px] overflow-hidden bg-[#0D2F59] shadow-lg border border-[#D5E1EC]"
                >
                  <ParallaxFrame offset={14} className="h-full w-full">
                    <SafeImage
                      src="/assets/solar/solar-about-panels.webp"
                      srcSet="/assets/solar/solar-about-panels-sm.webp 680w, /assets/solar/solar-about-panels.webp 1280w"
                      sizes="(max-width: 639px) 95vw, 25vw"
                      alt="Viya Solar Photovoltaic Array Engineering"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </ParallaxFrame>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D2F59]/90 via-[#0D2F59]/45 to-transparent p-5">
                    <p className="text-xs font-semibold text-[#F3C852]">Clean Power</p>
                    <p className="text-sm font-bold text-white">Scalable Solar EPC</p>
                  </div>
                </ImageMaskReveal>

                <ImageMaskReveal
                  direction="right"
                  delay={0.14}
                  className="group relative h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[360px] rounded-t-[84px] sm:rounded-t-[120px] rounded-b-[18px] overflow-hidden bg-[#0D2F59] shadow-lg border border-[#D5E1EC] sm:mt-8"
                >
                  <ParallaxFrame offset={14} className="h-full w-full">
                    <SafeImage
                      src="/assets/solar/solar-panels-banner.webp"
                      alt="Solar Panels Clean Energy Harvest"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </ParallaxFrame>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D2F59]/90 via-[#0D2F59]/45 to-transparent p-5">
                    <p className="text-xs font-semibold text-[#A8CF5A]">Pan-India Impact</p>
                    <p className="text-sm font-bold text-white">Rooftop &amp; Utility Solar</p>
                  </div>
                </ImageMaskReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core Capabilities with Scroll Parallax Background (Matching EvAbout Pattern) */}
      <section
        id="capabilities"
        ref={capRef}
        aria-labelledby="solar-capabilities-heading"
        className="relative w-full overflow-hidden border-y py-20 lg:py-28 border-[#D5E1EC] bg-[#F2F7FC]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={reducedMotion ? undefined : { y: capBgY }}
            className="h-[114%] w-full -mt-[7%] will-change-transform"
          >
            <SafeImage
              src="/assets/solar/solar-hero-ground-mount.webp"
              srcSet="/assets/solar/solar-hero-ground-mount-sm.webp 760w, /assets/solar/solar-hero-ground-mount.webp 1440w"
              sizes="100vw"
              alt="Viya Solar Engineering and Project Capabilities"
              className="h-full w-full object-cover object-center brightness-[1.1] contrast-[1.04] saturate-[1.05]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/84 via-[#FCFBF6]/76 to-[#F2F7FC]/86" />
        </div>

        <div className="relative z-10 viya-container">
          <div className="mx-auto max-w-2xl text-center">
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: VIYA_EASE }}
              className="text-sm font-semibold text-[#184E8A]"
            >
              {SOLAR_ABOUT_DATA.capabilitiesEyebrow}
            </motion.p>
            <motion.h2
              id="solar-capabilities-heading"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
              className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E294B] [text-shadow:0_1px_14px_rgba(255,255,255,0.85)]"
            >
              {SOLAR_ABOUT_DATA.capabilitiesHeading}
            </motion.h2>
            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
              className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#184E8A] via-[#739A32] to-[#E3A02B]"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {SOLAR_ABOUT_DATA.capabilities.map((cap, idx) => {
              const IconComp = CAPABILITY_ICONS[cap.id] || Settings;
              return (
                <motion.article
                  key={cap.id}
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: VIYA_EASE }}
                  className="group flex items-start gap-5 pb-8 border-b border-[#184E8A]/20"
                >
                  <div className="shrink-0">
                    <div className="relative flex h-[68px] w-[68px] sm:h-[74px] sm:w-[74px] items-center justify-center rounded-full border-[1.75px] border-[#184E8A] bg-white shadow-[0_10px_24px_-8px_rgba(24,78,138,0.28)] transition-transform duration-300 ease-out group-hover:scale-108 group-hover:-translate-y-1 group-hover:border-[#739A32]">
                      <IconComp className="h-7 w-7 sm:h-8 sm:w-8 text-[#184E8A] transition-colors duration-300 group-hover:text-[#739A32]" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#739A32]">
                      Capability
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-[#0E294B] [text-shadow:0_1px_10px_rgba(255,255,255,0.85)]">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed font-medium text-[#233E5C] [text-shadow:0_1px_12px_rgba(255,255,255,0.92)]">
                      {cap.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Vision & Mission (Symmetrical Dual Solar Showcase Cards) */}
      <section
        id="vision-mission"
        className="relative overflow-hidden py-16 sm:py-20 lg:py-24 border-b border-[#D5E1EC] bg-gradient-to-b from-[#FCFBF6] via-[#F7FBFF] to-[#EEF6FD]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_20%_22%,rgba(24,78,138,0.06),transparent_68%),radial-gradient(ellipse_55%_42%_at_80%_78%,rgba(115,154,50,0.07),transparent_68%)]"
        />
        <div className="relative z-10 viya-container">
          <div className="mx-auto w-full max-w-[1340px]">
            <ClipReveal className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4E6C5] bg-[#F5FAEF] px-3.5 py-1 text-xs font-bold tracking-[0.14em] uppercase text-[#184E8A] shadow-2xs">
                <Sun className="h-3.5 w-3.5 text-[#E3A02B] shrink-0" aria-hidden="true" />
                <span>Purpose &amp; Direction</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#0E294B]">
                Our Vision &amp; Mission
              </h2>
              <div
                aria-hidden="true"
                className="mx-auto mt-3.5 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#184E8A] via-[#739A32] to-[#E3A02B]"
              />
            </ClipReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {[
                {
                  icon: Eye,
                  footerIcon: Sun,
                  heading: SOLAR_ABOUT_DATA.visionHeading,
                  body: SOLAR_ABOUT_DATA.visionBody,
                  footerLabel: 'Sustainable Living · Solar & EV Innovation',
                  src: SOLAR_ABOUT_DATA.visionImage,
                  srcSet: '/assets/vision_clean_horizon-sm.webp 600w, /assets/vision_clean_horizon.webp 1000w',
                  alt: 'Expansive utility-scale solar farm at golden hour representing Viya Solar vision',
                  ariaLabel: 'Zoom out Our Vision image to reveal full view',
                  objectPosition: 'object-center',
                  revealDelay: 0.04,
                  iconBg: 'from-[#184E8A] via-[#2669AF] to-[#4BB2E8]',
                  barGradient: 'from-[#184E8A] via-[#4BB2E8] to-[#739A32]',
                  footerIconColor: 'text-[#E3A02B]',
                  cardAccentHover: 'hover:border-[#184E8A]/45',
                },
                {
                  icon: ShieldCheck,
                  footerIcon: Leaf,
                  heading: SOLAR_ABOUT_DATA.missionHeading,
                  body: SOLAR_ABOUT_DATA.missionBody,
                  footerLabel: 'Trust · Ethics · Accessible Clean Energy',
                  src: SOLAR_ABOUT_DATA.missionImage,
                  srcSet: '/assets/mission_solar_precision-sm.webp 600w, /assets/mission_solar_precision.webp 1000w',
                  alt: 'Solar project engineers inspecting commercial rooftop panels representing Viya Solar mission',
                  ariaLabel: 'Zoom out Our Mission image to reveal full view',
                  objectPosition: 'object-[50%_22%]',
                  revealDelay: 0.1,
                  iconBg: 'from-[#628626] via-[#739A32] to-[#97C24B]',
                  barGradient: 'from-[#739A32] via-[#97C24B] to-[#E3A02B]',
                  footerIconColor: 'text-[#739A32]',
                  cardAccentHover: 'hover:border-[#739A32]/55',
                },
              ].map((item) => {
                const SectionIcon = item.icon;
                const FooterIcon = item.footerIcon;
                return (
                  <motion.article
                    key={item.heading}
                    initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0.7, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.42, delay: item.revealDelay, ease: VIYA_EASE }}
                    className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#D5E1EC] bg-gradient-to-b from-[#FFFFFF] via-[#FCFBF6] to-[#F3F8FC] shadow-[0_22px_54px_-22px_rgba(14,41,75,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_64px_-20px_rgba(14,41,75,0.22)] ${item.cardAccentHover}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`h-[3.5px] w-full shrink-0 bg-gradient-to-r ${item.barGradient}`}
                    />

                    <div className="p-4 sm:p-5 pb-0">
                      <SolarClickZoomImage
                        src={item.src}
                        srcSet={item.srcSet}
                        sizes="(max-width: 1023px) 92vw, 600px"
                        alt={item.alt}
                        priority
                        fallbackLabel={item.heading}
                        ariaLabel={item.ariaLabel}
                        objectPosition={item.objectPosition}
                        aspectClass="aspect-[16/10]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.iconBg} text-white shadow-sm`}
                          >
                            <SectionIcon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <h3 className="font-display text-2xl sm:text-[1.65rem] font-extrabold tracking-tight text-[#0E294B]">
                            {item.heading}
                          </h3>
                        </div>

                        <div
                          aria-hidden="true"
                          className={`mt-4 h-[3px] w-16 rounded-full bg-gradient-to-r ${item.barGradient}`}
                        />

                        <p className="mt-4 text-sm sm:text-[16px] leading-[1.76] text-[#2D4560]">
                          {item.body}
                        </p>
                      </div>

                      <div className="mt-6 self-start inline-flex items-center gap-2 rounded-full border border-[#D5E1EC] bg-white px-4 py-1.5 text-xs font-semibold text-[#184E8A] shadow-2xs">
                        <FooterIcon className={`h-3.5 w-3.5 ${item.footerIconColor} shrink-0`} aria-hidden="true" />
                        <span>{item.footerLabel}</span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Eight Values That Unite Our Team (4x2 Corporate Solar Grid) */}
      <section
        id="core-values"
        className="relative overflow-x-clip bg-gradient-to-b from-[#F4FAFF] via-[#FFFFFF] to-[#EAF4FD] py-16 sm:py-20 lg:py-24"
      >
        {/* Subtle Solar-Panel Architectural Lattice & Sunlit Gradient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_18%_18%,rgba(24,78,138,0.06),transparent_68%),radial-gradient(ellipse_52%_44%_at_84%_82%,rgba(243,200,82,0.10),transparent_70%)]"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.28]"
        >
          <defs>
            <pattern id="solarLatticeCoreValues" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M72 0H0V72" fill="none" stroke="#CBE0F4" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#solarLatticeCoreValues)" />
        </svg>

        <div className="relative z-10 viya-container">
          <div className="mx-auto w-full max-w-[1340px]">
            <div className="mx-auto max-w-2xl text-center">
              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0.25, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, ease: VIYA_EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-[#CBE0F4] bg-[#EFF6FC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#184E8A] shadow-2xs"
              >
                <Sun className="h-3.5 w-3.5 text-[#E3A02B] shrink-0" aria-hidden="true" />
                <span>OUR CORE VALUES</span>
              </motion.div>

              <motion.h2
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0.25, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.52, delay: 0.05, ease: VIYA_EASE }}
                className="mt-3.5 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#0E294B]"
              >
                {SOLAR_ABOUT_DATA.coreValuesTitle}
              </motion.h2>

              <motion.div
                aria-hidden="true"
                initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0.3 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.58, delay: 0.1, ease: VIYA_EASE }}
                className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#184E8A] via-[#38BDF8] to-[#E3A02B]"
              />

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#2D4560]">
                {SOLAR_ABOUT_DATA.coreValuesIntro}
              </p>
            </div>

            <StaggerGroup
              stagger={0.05}
              delayChildren={0.04}
              className="mt-10 sm:mt-12 grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
            >
              {SOLAR_ABOUT_DATA.coreValuesDetailed.map((val) => (
                <CoreValueCard
                  key={val.id}
                  id={val.id}
                  title={val.title}
                />
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>
    </div>
  );
}
