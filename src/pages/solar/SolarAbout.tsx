import React, { useEffect, useRef } from 'react';
import { animate, motion, useReducedMotion } from 'framer-motion';
import {
  Eye,
  Handshake,
  Lightbulb,
  Settings,
  ShieldCheck,
  UserRound,
  Users,
  Wrench,
} from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { SOLAR_ABOUT_DATA } from '../../data/solarData';
import { useTheme } from '../../context/ThemeContext';
import {
  ClipReveal,
  DirectionalReveal,
  ImageMaskReveal,
  StaggerGroup,
  StaggerItem,
  VIYA_EASE,
} from '../../components/MotionPrimitives';

function CoreValueVector({
  id,
  isNight,
  className = '',
}: {
  id: string;
  isNight: boolean;
  className?: string;
}) {
  const inkPrimary = isNight ? '#E2EEF9' : '#153A59';
  const inkSecondary = isNight ? '#38BDF8' : '#1E5D9E';
  const inkMid = isNight ? '#7DD3FC' : '#3182CE';
  const inkSoft = isNight ? '#1E466E' : '#DCEEFF';
  const gold = '#FFB900';
  const goldSoft = '#F59E0B';
  const leafFill = isNight ? '#4ADE80' : '#489E38';
  const leafDark = isNight ? '#16A34A' : '#2E7D28';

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
            fillOpacity={isNight ? 0.25 : 0.22}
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
            <path d="M3 2 L28 4 L33 22 L0 20 Z" fill={isNight ? '#0F3D66' : inkPrimary} stroke="#FFFFFF" strokeWidth="1.2" />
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
            <path d="M16 48 L29 37 L37 49 L24 59 Z" fill={isNight ? '#0EA5E9' : '#0F365D'} />
            <path d="M104 48 L91 37 L83 49 L96 59 Z" fill={isNight ? '#38BDF8' : '#154A7B'} />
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
            <linearGradient id={`ent-bar-${isNight ? 'd' : 'l'}`} x1="20" y1="78" x2="96" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={inkMid} />
              <stop offset="100%" stopColor={isNight ? '#38BDF8' : '#103459'} />
            </linearGradient>
          </defs>
          <rect x="24" y="58" width="13" height="20" rx="2.5" fill={`url(#ent-bar-${isNight ? 'd' : 'l'})`} />
          <rect x="41" y="49" width="13" height="29" rx="2.5" fill={`url(#ent-bar-${isNight ? 'd' : 'l'})`} />
          <rect x="58" y="39" width="13" height="39" rx="2.5" fill={`url(#ent-bar-${isNight ? 'd' : 'l'})`} />
          <rect x="75" y="29" width="13" height="49" rx="2.5" fill={`url(#ent-bar-${isNight ? 'd' : 'l'})`} />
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
          <circle cx="60" cy="48" r="24" fill={isNight ? '#1D5E96' : '#DCEEFF'} stroke={inkSecondary} strokeWidth="1.8" />
          <clipPath id={`globe-clip-${isNight ? 'd' : 'l'}`}>
            <circle cx="60" cy="48" r="23.5" />
          </clipPath>
          <g clipPath={`url(#globe-clip-${isNight ? 'd' : 'l'})`} fill={isNight ? '#7DD3FC' : '#2566A8'}>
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
            stroke={isNight ? '#1E3348' : '#FFFDF7'}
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
            fill={isNight ? '#193552' : '#FFFFFF'}
            fillOpacity={isNight ? 0.65 : 0.85}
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
  isNight,
}: {
  id: string;
  title: string;
  isNight: boolean;
}) {
  return (
    <StaggerItem direction="up" className="h-full">
      <article
        className={`group relative flex h-full flex-col items-center justify-center text-center rounded-2xl border px-4 py-6 sm:px-5 sm:py-7 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 ${
          isNight
            ? 'border-[#3E5D7C] bg-gradient-to-br from-[#1E3348] via-[#263F57] to-[#2B4863] shadow-[0_12px_30px_-14px_rgba(6,18,32,0.6)] hover:border-[#E8C77A]/70 hover:shadow-[0_18px_36px_-14px_rgba(232,199,122,0.22)]'
            : 'border-[#EADAB4] bg-gradient-to-br from-[#FFFFFF] via-[#FFFBF2] to-[#FFF4DC] shadow-[0_10px_28px_-14px_rgba(184,134,45,0.2)] hover:border-[#D9A441] hover:shadow-[0_18px_38px_-14px_rgba(184,134,45,0.28)]'
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-6 top-4 bottom-12 rounded-xl opacity-75 ${
            isNight
              ? 'bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.12),transparent_72%)]'
              : 'bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.85),transparent_74%)]'
          }`}
        />

        <div className="relative z-10 flex h-[86px] w-[112px] sm:h-[94px] sm:w-[122px] items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
          <CoreValueVector id={id} isNight={isNight} className="h-full w-full" />
        </div>

        <h3
          className={`relative z-10 mt-3 font-display text-[16px] sm:text-[17.5px] font-bold leading-snug tracking-tight transition-colors duration-200 ${
            isNight
              ? 'text-[#FFF8E8] group-hover:text-[#F3D18B]'
              : 'text-[#153A59] group-hover:text-[#B8862D]'
          }`}
        >
          {title}
        </h3>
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
      className={`relative block ${aspectClass} w-full overflow-hidden rounded-2xl bg-[#F7F0E3] dark:bg-[#304B62] shadow-lg text-left cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#D9A441] focus-visible:outline-offset-4`}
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
  const { isNight } = useTheme();

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section
        id="about-us"
        className={`relative overflow-hidden border-b py-20 lg:py-24 transition-colors duration-300 ${
          isNight
            ? 'border-[#2C4E70] bg-[#12263C] text-white'
            : 'border-[#E6D3AA] bg-gradient-to-br from-[#FFFDF7] via-[#FFF8E8] to-[#FFF2D4] text-[#153A59]'
        }`}
      >
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? false : { scale: 1.07, opacity: isNight ? 0.2 : 0.72 }}
          animate={{ scale: 1.01, opacity: isNight ? 0.44 : 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.1, ease: VIYA_EASE }}
          style={{
            backgroundImage: `url(${SOLAR_ABOUT_DATA.heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 56%',
          }}
          className={`pointer-events-none absolute inset-0 bg-no-repeat will-change-transform ${
            isNight ? 'brightness-[0.96] contrast-[1.06]' : 'brightness-[1.03] contrast-[1.05] saturate-[1.08]'
          }`}
        />

        {!reducedMotion && (
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
          >
            <defs>
              <linearGradient id="solarAboutHeroBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D9A441" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFB900" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#F3D18B" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M-60,248 C260,185 580,268 920,204 C1180,156 1340,210 1500,180"
              fill="none"
              stroke="url(#solarAboutHeroBeam)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="190 1450"
              initial={{ strokeDashoffset: 1640 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            />
          </svg>
        )}

        {isNight ? (
          <>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(13,30,49,0.92)_0%,rgba(22,48,75,0.82)_48%,rgba(27,57,87,0.56)_78%,rgba(19,42,66,0.42)_100%)]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(560px_circle_at_88%_34%,rgba(255,185,0,0.18),transparent_68%)]" />
          </>
        ) : (
          <>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,248,232,0.95)_0%,rgba(255,243,217,0.88)_60%,rgba(251,234,192,0.72)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,248,232,0.93)_0%,rgba(255,243,217,0.82)_36%,rgba(250,232,188,0.42)_56%,rgba(246,220,158,0.08)_78%,transparent_94%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FFF9EE]/65 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FFF4DC]/65 to-transparent" />
          </>
        )}

        <div className="relative z-10 viya-container">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className={`text-sm font-semibold ${
              isNight ? 'text-[#F3D18B]' : 'text-[#9A6814]'
            }`}
          >
            {SOLAR_ABOUT_DATA.eyebrow}
          </motion.p>
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
            className={`mt-2.5 font-display text-3xl sm:text-5xl font-extrabold max-w-2xl lg:max-w-3xl leading-[1.12] tracking-tight ${
              isNight ? 'text-white' : 'text-[#153A59]'
            }`}
          >
            {SOLAR_ABOUT_DATA.heading}
          </motion.h1>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
            className={`mt-5 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r ${
              isNight
                ? 'from-[#E8C77A] via-[#FFB900] to-[#F3D18B]'
                : 'from-[#D9A441] via-[#FFB900] to-[#87976A]'
            }`}
          />
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: VIYA_EASE }}
            className={`mt-5 max-w-xl text-base leading-[1.72] sm:text-lg ${
              isNight ? 'text-[#FFF3D9]/95' : 'text-[#1E354D]'
            }`}
          >
            {SOLAR_ABOUT_DATA.intro}
          </motion.p>
        </div>
      </section>

      <section
        id="core-values"
        className="bg-gradient-to-b from-[#FFFDF7] via-[#FFF7E6] to-[#F7F0DF] dark:from-[#24374A] dark:via-[#263B50] dark:to-[#1F3244] py-16 sm:py-20 lg:py-24 overflow-x-clip transition-colors duration-300"
      >
        <div className="mx-auto w-full max-w-[1240px] px-6">
          <ClipReveal className="w-full max-w-[720px] flex flex-col gap-3 sm:gap-3.5 text-left">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2.5px] w-8 rounded-full bg-gradient-to-r from-[#D9A441] to-[#87976A] dark:from-[#E5B84B] dark:to-[#A6D189]" />
              <p className="text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#B8862D] dark:text-[#E8C77A]">
                {SOLAR_ABOUT_DATA.coreValuesHeading}
              </p>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight viya-heading sm:text-4xl">
              {SOLAR_ABOUT_DATA.coreValuesTitle}
            </h2>
            <p className="text-base leading-relaxed viya-body">
              {SOLAR_ABOUT_DATA.coreValuesIntro}
            </p>
          </ClipReveal>

          <StaggerGroup
            stagger={0.055}
            delayChildren={0.04}
            className="mt-10 sm:mt-12 grid grid-cols-1 min-[380px]:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 items-stretch"
          >
            {SOLAR_ABOUT_DATA.coreValuesDetailed.map((val) => (
              <CoreValueCard
                key={val.id}
                id={val.id}
                title={val.title}
                isNight={isNight}
              />
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section
        id="vision-mission"
        className="viya-surface-secondary py-16 sm:py-20 lg:py-24 overflow-x-clip"
      >
        <div className="viya-container">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:gap-10 md:grid-cols-2">
            {[
              {
                icon: Eye,
                heading: SOLAR_ABOUT_DATA.visionHeading,
                body: SOLAR_ABOUT_DATA.visionBody,
                src: SOLAR_ABOUT_DATA.visionImage,
                srcSet: '/assets/vision_clean_horizon-sm.webp 600w, /assets/vision_clean_horizon.webp 1000w',
                alt: 'Expansive utility-scale solar farm at golden hour representing Viya Solar vision',
                ariaLabel: 'Zoom out Our Vision image to reveal full view',
                objectPosition: 'object-center',
                revealDelay: 0.04,
              },
              {
                icon: ShieldCheck,
                heading: SOLAR_ABOUT_DATA.missionHeading,
                body: SOLAR_ABOUT_DATA.missionBody,
                src: SOLAR_ABOUT_DATA.missionImage,
                srcSet: '/assets/mission_solar_precision-sm.webp 600w, /assets/mission_solar_precision.webp 1000w',
                alt: 'Solar project engineers inspecting commercial rooftop panels representing Viya Solar mission',
                ariaLabel: 'Zoom out Our Mission image to reveal full view',
                objectPosition: 'object-[50%_25%]',
                revealDelay: 0.12,
              },
            ].map((item) => {
              const SectionIcon = item.icon;
              return (
                <article
                  key={item.heading}
                  className="group flex h-full flex-col items-center text-center p-2 sm:p-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
                >
                  <ImageMaskReveal
                    delay={item.revealDelay}
                    className="mx-auto w-full max-w-[300px] sm:max-w-[290px] rounded-2xl shadow-md transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                  >
                    <SolarClickZoomImage
                      src={item.src}
                      srcSet={item.srcSet}
                      sizes="(max-width: 639px) 92vw, 300px"
                      alt={item.alt}
                      fallbackLabel={item.heading}
                      ariaLabel={item.ariaLabel}
                      objectPosition={item.objectPosition}
                      aspectClass="aspect-square"
                    />
                  </ImageMaskReveal>

                  <DirectionalReveal direction="up" delay={item.revealDelay + 0.06} className="mt-6 flex flex-1 flex-col items-center">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF6E0] dark:bg-[#263B50] shadow-xs">
                      <SectionIcon className="h-4.5 w-4.5 text-[#9A6814] dark:text-[#F3D18B]" aria-hidden="true" />
                    </div>

                    <h2 className="mt-3.5 font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight viya-heading">
                      {item.heading}
                    </h2>

                    <div
                      aria-hidden="true"
                      className="mt-3 h-[2.5px] w-14 rounded-full bg-gradient-to-r from-[#D9A441] via-[#FFB900] to-[#87976A] dark:from-[#E8C77A] dark:to-[#F3D18B]"
                    />

                    <p className="mt-4 max-w-lg text-sm sm:text-[15.5px] leading-[1.75] viya-body">
                      {item.body}
                    </p>
                  </DirectionalReveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="capabilities" className="viya-surface py-16 sm:py-20 lg:py-24 overflow-x-clip">
        <div className="viya-container">
          <ClipReveal className="max-w-3xl">
            <p className="text-sm font-semibold viya-primary-text">
              {SOLAR_ABOUT_DATA.capabilitiesEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight viya-heading sm:text-4xl">
              {SOLAR_ABOUT_DATA.capabilitiesHeading}
            </h2>
          </ClipReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:gap-8 md:grid-cols-2">
            {SOLAR_ABOUT_DATA.capabilities.map((cap, idx) => {
              const IconComp = CAPABILITY_ICONS[cap.id] || Settings;
              return (
                <DirectionalReveal key={cap.id} direction="scale" delay={idx * 0.06} className="h-full">
                  <article className="group relative overflow-hidden flex h-full flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 rounded-2xl border border-[#E9DFC9]/95 dark:border-[#637487] bg-gradient-to-br from-[#FFFDF7] via-[#FFF9EE] to-[#FFF4DC]/75 dark:from-[#304B62]/90 dark:via-[#2B4358]/90 dark:to-[#263B50]/90 p-5 sm:p-6 shadow-[0_14px_34px_-16px_rgba(184,134,45,0.14)] dark:shadow-[0_18px_40px_-16px_rgba(14,26,38,0.58)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#D9A441] dark:hover:border-[#E8C77A] hover:shadow-[0_22px_46px_-16px_rgba(184,134,45,0.24)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A] opacity-75 transition-opacity group-hover:opacity-100"
                    />
                    <ImageMaskReveal
                      delay={idx * 0.05}
                      className="relative w-full max-w-[280px] sm:w-[196px] lg:w-[214px] aspect-[4/3] shrink-0 overflow-hidden rounded-xl border border-[#E6D3AA]/90 dark:border-[#637487] bg-[#F7F0E3] dark:bg-[#304B62] shadow-md"
                    >
                      <SafeImage
                        src={cap.image}
                        alt={cap.imageAlt}
                        fallbackLabel={cap.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </ImageMaskReveal>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2C88C]/80 dark:border-[#637487] bg-[#FFF8E6] dark:bg-[#304B62] text-[#B8862D] dark:text-[#E8C77A] shadow-xs">
                          <IconComp className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight viya-heading">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed viya-body sm:text-[15px]">
                        {cap.description}
                      </p>
                    </div>
                  </article>
                </DirectionalReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
