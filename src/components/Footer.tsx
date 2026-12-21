import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, DivisionType } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { VIYA_EASE } from './MotionPrimitives';
import { useTheme } from '../context/ThemeContext';

interface FooterProps {
  section: DivisionType;
  onPortalLogoClick?: () => void;
  onSwitchDivision?: (target: DivisionType) => void;
}

interface FooterNavItem {
  label: string;
  to: string;
  divisionTrigger?: DivisionType;
}

interface FooterVisualTheme {
  bodyGradient: [string, string, string];
  waveBackGradient: [string, string, string];
  waveMidGradient: [string, string, string];
  crestGradient: [string, string, string];
  waveBackOpacity: number;
  waveMidOpacity: number;
  crestOpacity: number;
  rightCurve1: string;
  rightCurve2: string;
  glowStyle: string;
  isLightSurface: boolean;
}

function getFooterVisualTheme(section: DivisionType, isNight: boolean): FooterVisualTheme {
  if (section === 'ev') {
    return {
      bodyGradient: ['#062E1B', '#0A4428', '#0A4D3C'],
      waveBackGradient: ['#04783B', '#00A651', '#0D9488'],
      waveMidGradient: ['#083C23', '#0B5334', '#0E5D49'],
      crestGradient: ['#76C822', '#00A651', '#14B8A6'],
      waveBackOpacity: 0.62,
      waveMidOpacity: 0.84,
      crestOpacity: 0.78,
      rightCurve1: 'rgba(0, 166, 81, 0.24)',
      rightCurve2: 'rgba(118, 200, 34, 0.18)',
      glowStyle:
        'radial-gradient(620px circle at 10% 34%, rgba(118, 200, 34, 0.16), transparent 70%), radial-gradient(560px circle at 92% 86%, rgba(20, 184, 166, 0.16), transparent 68%)',
      isLightSurface: false,
    };
  }

  if (section === 'solar') {
    if (!isNight) {
      return {
        bodyGradient: ['#FFFDF6', '#FFF6DF', '#FDECC6'],
        waveBackGradient: ['#F8DE9C', '#E6E7C8', '#ECC060'],
        waveMidGradient: ['#FBEBC0', '#F5E7B8', '#F4CF7B'],
        crestGradient: ['#E5B84B', '#D9A441', '#87976A'],
        waveBackOpacity: 0.62,
        waveMidOpacity: 0.78,
        crestOpacity: 0.7,
        rightCurve1: 'rgba(247, 224, 170, 0.74)',
        rightCurve2: 'rgba(218, 226, 188, 0.56)',
        glowStyle:
          'radial-gradient(620px circle at 10% 34%, rgba(229, 184, 75, 0.14), transparent 70%), radial-gradient(560px circle at 92% 86%, rgba(135, 151, 106, 0.14), transparent 68%)',
        isLightSurface: true,
      };
    }
    return {
      bodyGradient: ['#263B50', '#2D455C', '#304B62'],
      waveBackGradient: ['#304B62', '#354F63', '#D9A441'],
      waveMidGradient: ['#263B50', '#2D455C', '#354F63'],
      crestGradient: ['#E8C77A', '#FFB900', '#F3D18B'],
      waveBackOpacity: 0.62,
      waveMidOpacity: 0.9,
      crestOpacity: 0.85,
      rightCurve1: 'rgba(53, 79, 99, 0.56)',
      rightCurve2: 'rgba(232, 199, 122, 0.14)',
      glowStyle:
        'radial-gradient(620px circle at 14% 28%, rgba(48, 75, 98, 0.35), transparent 70%), radial-gradient(540px circle at 90% 64%, rgba(232, 199, 122, 0.16), transparent 68%)',
      isLightSurface: false,
    };
  }

  // Main Portal: Dedicated Official Viya Logo Theme (Solar Panel Navy + Ocean Blue + Olive/Natural Green + Clean White)
  return {
    bodyGradient: ['#182C44', '#163B59', '#193C32'],
    waveBackGradient: ['#7A9B43', '#2E8E57', '#63C5EE'],
    waveMidGradient: ['#234463', '#165278', '#22523F'],
    crestGradient: ['#9BC155', '#63C5EE', '#85A34A'],
    waveBackOpacity: 0.56,
    waveMidOpacity: 0.78,
    crestOpacity: 0.76,
    rightCurve1: 'rgba(13, 105, 173, 0.26)',
    rightCurve2: 'rgba(122, 155, 67, 0.22)',
    glowStyle:
      'radial-gradient(620px circle at 10% 34%, rgba(122, 155, 67, 0.16), transparent 70%), radial-gradient(560px circle at 92% 86%, rgba(99, 197, 238, 0.16), transparent 68%)',
    isLightSurface: false,
  };
}

function FooterLinkRow({
  item,
  accent,
  section,
  isLightSurface,
  onPortalLogoClick,
  onSwitchDivision,
}: {
  item: FooterNavItem;
  accent: 'portal' | 'ev' | 'solar';
  section: DivisionType;
  isLightSurface: boolean;
  onPortalLogoClick?: () => void;
  onSwitchDivision?: (target: DivisionType) => void;
}) {
  const underlineClass =
    section === 'solar' && !isLightSurface
      ? 'from-[#FFB900] via-[#FF8A00] to-[#FFD15C]'
      : section === 'ev'
        ? 'from-[#76C822] via-[#00A651] to-[#14B8A6]'
        : section === 'portal'
          ? 'from-[#9BC155] via-[#63C5EE] to-[#2E8E57]'
          : accent === 'ev'
            ? 'from-[#38BDF8] via-[#34D399] to-[#A3E635]'
            : accent === 'solar'
              ? 'from-[#D9A441] via-[#F3D18B] to-[#34D399]'
              : 'from-[#38BDF8] via-[#34D399] to-[#F3D18B]';

  const dotClass =
    section === 'ev'
      ? accent === 'solar'
        ? 'bg-[#34D399] group-hover:bg-[#A3E635]'
        : 'bg-[#76C822] group-hover:bg-[#5EEAD4]'
      : accent === 'ev'
        ? isLightSurface
          ? 'bg-[#176EAD] group-hover:bg-[#00A859]'
          : section === 'solar'
            ? 'bg-[#38BDF8] group-hover:bg-[#FFB900]'
            : 'bg-[#34D399] group-hover:bg-[#7DD3FC]'
        : accent === 'solar'
          ? isLightSurface
            ? section === 'solar'
              ? 'bg-[#B8862D] group-hover:bg-[#6F8254]'
              : 'bg-[#B8862D] group-hover:bg-[#176EAD]'
            : 'bg-[#FFB900] group-hover:bg-[#FF8A00]'
          : isLightSurface
            ? section === 'solar'
              ? 'bg-[#8F641D] group-hover:bg-[#6F8254]'
              : 'bg-[#176EAD] group-hover:bg-[#00A859]'
            : section === 'solar'
              ? 'bg-[#FFB900] group-hover:bg-[#FF8A00]'
              : 'bg-[#86EFAC] group-hover:bg-[#FDE68A]';

  const linkTextClasses = isLightSurface
    ? section === 'solar'
      ? 'text-[#3F3626] hover:text-[#9A6814]'
      : 'text-[#284762] hover:text-[#0F5793]'
    : section === 'solar'
      ? 'text-white/95 hover:text-[#FFB900]'
      : section === 'ev'
        ? 'text-[#E3F8EA]/95 hover:text-[#BEF264]'
        : 'text-[#E3F1FB]/90 hover:text-[#FFF7E0]';

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (item.divisionTrigger === 'portal' && onPortalLogoClick) {
      e.preventDefault();
      onPortalLogoClick();
      return;
    }
    if (
      (item.divisionTrigger === 'ev' || item.divisionTrigger === 'solar') &&
      onSwitchDivision
    ) {
      e.preventDefault();
      onSwitchDivision(item.divisionTrigger);
    }
  };

  return (
    <li>
      <Link
        to={item.to}
        onClick={handleClick}
        className={`group relative inline-flex items-center gap-2 py-0.5 text-[13.5px] font-medium transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#38BDF8] focus-visible:outline-offset-2 rounded-sm ${linkTextClasses}`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full shrink-0 opacity-70 transition-all duration-300 group-hover:opacity-100 group-hover:scale-125 ${dotClass}`}
        />
        <span className="relative pb-0.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5">
          {item.label}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-gradient-to-r ${underlineClass} transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100`}
          />
        </span>
      </Link>
    </li>
  );
}

export function Footer({ section, onPortalLogoClick, onSwitchDivision }: FooterProps) {
  const prefersReduced = useReducedMotion();
  const { isNight } = useTheme();
  const primaryPhone =
    section === 'solar' ? COMPANY_INFO.solarMobilePhone : COMPANY_INFO.evPhone;

  const theme = getFooterVisualTheme(section, isNight);
  const isLight = theme.isLightSurface;
  const isEvFooter = section === 'ev';
  const isSolarLight = section === 'solar' && isLight;
  const isSolarDark = section === 'solar' && !isLight;
  const isCoolLight = section !== 'solar' && isLight;

  const quickLinks: FooterNavItem[] = [
    { label: 'Home', to: '/', divisionTrigger: 'portal' },
    {
      label: 'About Us',
      to: section === 'solar' ? '/solar/about-us/' : '/ev/about-us/',
    },
    {
      label: 'Leadership',
      to: section === 'solar' ? '/solar/leadership/' : '/ev/leadership/',
    },
    {
      label: 'Career',
      to: section === 'solar' ? '/solar/career/' : '/ev/career/',
    },
    {
      label: 'Contact Us',
      to: section === 'solar' ? '/solar/contact-us/' : '/ev/contact-us/',
    },
  ];

  const evLinks: FooterNavItem[] = [
    { label: 'EV Home', to: '/ev/', divisionTrigger: 'ev' },
    { label: 'EV About Us', to: '/ev/about-us/' },
    { label: 'EV Products', to: '/ev/products/' },
    { label: 'EV Leadership', to: '/ev/leadership/' },
    { label: 'EV Career', to: '/ev/career/' },
    { label: 'EV Contact', to: '/ev/contact-us/' },
  ];

  const solarLinks: FooterNavItem[] = [
    { label: 'Solar Home', to: '/solar/', divisionTrigger: 'solar' },
    { label: 'Solar About Us', to: '/solar/about-us/' },
    { label: 'Solar Projects', to: '/solar/projects/' },
    { label: 'Solar Leadership', to: '/solar/leadership/' },
    { label: 'Solar Career', to: '/solar/career/' },
    { label: 'Solar Contact', to: '/solar/contact-us/' },
  ];

  const brandDescription =
    section === 'solar'
      ? 'Dedicated to harnessing the power of the sun to create sustainable, accessible, and scalable solar energy solutions across India.'
      : 'Accelerating India’s transition to sustainable electric mobility and renewable solar energy under the Viya Group.';

  const iconChipClasses = isSolarLight
    ? 'border-[#DFC58D] bg-white/80'
    : isSolarDark
      ? 'border-[#E8C77A]/35 bg-[#304B62]/80 backdrop-blur-sm'
      : isCoolLight
        ? 'border-[#BEE0F7] bg-white/85 shadow-[0_4px_12px_-6px_rgba(14,116,194,0.2)]'
        : isEvFooter
          ? 'border-[#76C822]/30 bg-white/[0.08]'
          : 'border-white/15 bg-white/[0.08]';

  return (
    <footer
      className={`relative overflow-hidden bg-transparent ${
        isSolarLight
          ? 'text-[#3A3222]'
          : isSolarDark
            ? 'text-white'
            : isCoolLight
              ? 'text-[#203F5A]'
              : isEvFooter
                ? 'text-[#EDFCF2]'
                : 'text-[#EAF4FC]'
      }`}
    >
      {/* Top Curved Multi-Layer Wave Transition (Zero Straight Top Border) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-20 h-[28px] sm:h-[38px] lg:h-[46px] w-full select-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="block h-full w-full"
        >
          <defs>
            <linearGradient id="viyaFooterTopBack" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={theme.waveBackGradient[0]} />
              <stop offset="52%" stopColor={theme.waveBackGradient[1]} />
              <stop offset="100%" stopColor={theme.waveBackGradient[2]} />
            </linearGradient>
            <linearGradient id="viyaFooterTopMid" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={theme.waveMidGradient[0]} />
              <stop offset="52%" stopColor={theme.waveMidGradient[1]} />
              <stop offset="100%" stopColor={theme.waveMidGradient[2]} />
            </linearGradient>
            <linearGradient id="viyaFooterTopMain" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={theme.bodyGradient[0]} />
              <stop offset="50%" stopColor={theme.bodyGradient[1]} />
              <stop offset="100%" stopColor={theme.bodyGradient[2]} />
            </linearGradient>
            <linearGradient id="viyaFooterTopCrest" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={theme.crestGradient[0]} />
              <stop offset="50%" stopColor={theme.crestGradient[1]} />
              <stop offset="100%" stopColor={theme.crestGradient[2]} />
            </linearGradient>
          </defs>

          {/* Subtle upper translucent curve 1 */}
          <path
            d="M0,26 C260,6 540,36 880,14 C1130,-2 1310,16 1440,26 L1440,48 L0,48 Z"
            fill="url(#viyaFooterTopBack)"
            fillOpacity={theme.waveBackOpacity}
          />

          {/* Counter-flowing mid curve 2 */}
          <path
            d="M0,18 C320,40 680,10 1040,32 C1230,42 1355,26 1440,16 L1440,48 L0,48 Z"
            fill="url(#viyaFooterTopMid)"
            fillOpacity={theme.waveMidOpacity}
          />

          {/* Seamless foreground footer body edge (bit-for-bit match with footer body below) */}
          <path
            d="M0,34 C310,16 670,44 1010,22 C1215,9 1350,22 1440,32 L1440,50 L0,50 Z"
            fill="url(#viyaFooterTopMain)"
          />

          {/* Refined luminous gradient highlight along the top curve */}
          <path
            d="M0,34 C310,16 670,44 1010,22 C1215,9 1350,22 1440,32"
            fill="none"
            stroke="url(#viyaFooterTopCrest)"
            strokeWidth="1.6"
            strokeOpacity={theme.crestOpacity}
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Main Footer Body Surface (Seamless Connection Below Wave) */}
      <div
        className="relative -mt-px"
        style={{
          backgroundImage: `linear-gradient(90deg, ${theme.bodyGradient[0]} 0%, ${theme.bodyGradient[1]} 50%, ${theme.bodyGradient[2]} 100%)`,
        }}
      >
        {isSolarDark && (
          <>
            <img
              src="/assets/solar/solar-footer-sunset-bg.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_78%] opacity-38"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(38, 59, 80, 0.90) 0%, rgba(45, 69, 92, 0.78) 48%, rgba(48, 75, 98, 0.56) 80%, rgba(53, 79, 99, 0.42) 100%), linear-gradient(180deg, rgba(38, 59, 80, 0.88) 0%, rgba(48, 75, 98, 0.46) 44%, rgba(38, 59, 80, 0.68) 100%)',
              }}
            />
          </>
        )}

        {/* Right-side sweeping master curves matching EV Partner Network design */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 380"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M910,380 C1025,220 1190,128 1440,102 L1440,380 Z"
            fill={theme.rightCurve1}
          />
          <path
            d="M1060,380 C1155,262 1285,186 1440,164 L1440,380 Z"
            fill={theme.rightCurve2}
          />
        </svg>

        {/* Soft division-tuned atmospheric lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: theme.glowStyle }}
        />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.58, ease: VIYA_EASE }}
          className="relative z-10 viya-container pt-9 pb-8 sm:pt-11 sm:pb-9 lg:pt-12 lg:pb-10"
        >
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12">
            {/* Column 1: Viya Electric Brand */}
            <div className="sm:col-span-2 md:col-span-3 lg:col-span-3 space-y-4">
              <Link
                to="/"
                onClick={(e) => {
                  if (onPortalLogoClick) {
                    e.preventDefault();
                    onPortalLogoClick();
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                aria-label="Viya Electric Private Limited — Go to Main Portal"
                className="group inline-flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-[#38BDF8] focus-visible:outline-offset-4"
              >
                <div
                  className={`rounded-xl px-3 py-2 border transition-all duration-300 ease-out group-hover:-translate-y-0.5 ${
                    isSolarLight
                      ? 'bg-[#FFFDF7] border-[#E0C78E] shadow-[0_10px_24px_-10px_rgba(180,140,68,0.22)] group-hover:border-[#B8862D]'
                      : isSolarDark
                        ? 'bg-[#FFFDF7] border-[#FFB900]/80 shadow-[0_10px_24px_-10px_rgba(3,26,56,0.65)] group-hover:border-[#FFB900]'
                        : isCoolLight
                          ? 'bg-white border-[#C4E2F9] shadow-[0_10px_24px_-10px_rgba(14,116,194,0.18)] group-hover:border-[#38BDF8]'
                          : isEvFooter
                            ? 'bg-white border-[#76C822]/55 shadow-[0_10px_24px_-10px_rgba(4,40,22,0.5)] group-hover:border-[#A3E635]'
                            : 'bg-[#FFFDF7] border-[#F3D18B]/75 shadow-[0_10px_24px_-10px_rgba(7,26,44,0.45)] group-hover:border-[#FFF3D1] group-hover:shadow-[0_14px_28px_-10px_rgba(243,209,139,0.4)]'
                  }`}
                >
                  <SafeImage
                    src="/assets/viya/viya-logo-white-bg.png"
                    alt="Viya Electric Private Limited Logo"
                    className="h-11 sm:h-12 w-auto object-contain"
                  />
                </div>
              </Link>

              <div>
                <h3
                  className={`font-display text-base font-bold tracking-tight ${
                    isSolarLight
                      ? 'text-[#241E14]'
                      : isSolarDark
                        ? 'text-[#FFB900]'
                        : isCoolLight
                          ? 'text-[#0F375C]'
                          : isEvFooter
                            ? 'text-[#A3E635]'
                            : 'text-[#FFFDF7]'
                  }`}
                >
                  {section === 'ev'
                    ? 'Viya EV Solutions'
                    : section === 'solar'
                      ? 'Viya Solar Solutions'
                      : COMPANY_INFO.legalName}
                </h3>
                <p
                  className={`mt-2 text-[13.5px] leading-relaxed max-w-sm ${
                    isSolarLight
                      ? 'text-[#4D4331]'
                      : isSolarDark
                        ? 'text-white/90'
                        : isCoolLight
                          ? 'text-[#34546E]'
                          : isEvFooter
                            ? 'text-[#D8F3E2]/92'
                            : 'text-[#D8ECF8]/90'
                  }`}
                >
                  {brandDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`https://${COMPANY_INFO.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Viya Electric Website"
                  className={`group inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                    isSolarLight
                      ? 'border-[#DEC388] bg-white/85 text-[#5B3E0E] hover:border-[#B8862D] hover:bg-white'
                      : isSolarDark
                        ? 'border-[#E8C77A]/38 bg-[#304B62]/80 text-[#FFF8E8] hover:border-[#F3D18B] hover:bg-[#354F63] hover:text-[#F3D18B]'
                        : isCoolLight
                          ? 'border-[#BDE0F7] bg-white/85 text-[#0F375C] shadow-[0_4px_12px_-6px_rgba(14,116,194,0.16)] hover:border-[#38BDF8] hover:bg-white'
                          : isEvFooter
                            ? 'border-[#76C822]/30 bg-white/[0.08] text-[#ECFDF3] hover:border-[#76C822]/75 hover:bg-white/[0.15]'
                            : 'border-white/20 bg-white/[0.08] text-[#FFF7E0] hover:border-[#F3D18B]/70 hover:bg-white/[0.15]'
                  }`}
                >
                  <Globe
                    className={`h-3.5 w-3.5 transition-colors duration-300 ${
                      isSolarLight
                        ? 'text-[#B8862D] group-hover:text-[#8F641D]'
                        : isSolarDark
                          ? 'text-[#F3D18B] group-hover:text-[#FFB900]'
                          : isCoolLight
                            ? 'text-[#176EAD] group-hover:text-[#0EA5E9]'
                            : isEvFooter
                              ? 'text-[#76C822] group-hover:text-[#BEF264]'
                              : 'text-[#7DD3FC] group-hover:text-[#FDE68A]'
                    }`}
                  />
                  <span>{COMPANY_INFO.website}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  aria-label="Email Viya Electric"
                  className={`group inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                    isSolarLight
                      ? 'border-[#DEC388] bg-white/85 text-[#7A5312] hover:border-[#B8862D] hover:bg-white'
                      : isSolarDark
                        ? 'border-[#E8C77A]/38 bg-[#304B62]/80 text-[#F3D18B] hover:border-[#F3D18B] hover:bg-[#354F63] hover:text-white'
                        : isCoolLight
                          ? 'border-[#BDE0F7] bg-white/85 text-[#0F5793] shadow-[0_4px_12px_-6px_rgba(14,116,194,0.16)] hover:border-[#38BDF8] hover:bg-white'
                          : isEvFooter
                            ? 'border-[#76C822]/30 bg-white/[0.08] text-[#E6FAEE] hover:border-[#76C822]/75 hover:bg-white/[0.15] hover:text-white'
                            : 'border-white/20 bg-white/[0.08] text-[#E6F4FD] hover:border-[#F3D18B]/70 hover:bg-white/[0.15] hover:text-[#FFF7E0]'
                  }`}
                >
                  <Mail
                    className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110 ${
                      isSolarLight
                        ? 'text-[#B8862D]'
                        : isSolarDark
                          ? 'text-[#F3D18B]'
                          : isCoolLight
                            ? 'text-[#176EAD]'
                            : isEvFooter
                              ? 'text-[#86EFAC]'
                              : 'text-[#FDE68A]'
                    }`}
                  />
                </a>

                <a
                  href={`tel:${primaryPhone.replace(/\s+/g, '')}`}
                  aria-label="Call Viya Electric"
                  className={`group inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                    isSolarLight
                      ? 'border-[#DEC388] bg-white/85 text-[#4F6B36] hover:border-[#6F8254] hover:bg-white'
                      : isSolarDark
                        ? 'border-[#E8C77A]/38 bg-[#304B62]/80 text-[#F3D18B] hover:border-[#F3D18B] hover:bg-[#354F63] hover:text-white'
                        : isCoolLight
                          ? 'border-[#BDE0F7] bg-white/85 text-[#007A40] shadow-[0_4px_12px_-6px_rgba(14,116,194,0.16)] hover:border-[#00A859] hover:bg-white'
                          : isEvFooter
                            ? 'border-[#76C822]/30 bg-white/[0.08] text-[#E6FAEE] hover:border-[#5EEAD4]/75 hover:bg-white/[0.15] hover:text-white'
                            : 'border-white/20 bg-white/[0.08] text-[#E6F4FD] hover:border-[#34D399]/75 hover:bg-white/[0.15] hover:text-[#FFF7E0]'
                  }`}
                >
                  <Phone
                    className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110 ${
                      isSolarLight
                        ? 'text-[#5A7542]'
                        : isSolarDark
                          ? 'text-[#FFB900]'
                          : isCoolLight
                            ? 'text-[#008A48]'
                            : isEvFooter
                              ? 'text-[#5EEAD4]'
                              : 'text-[#6EE7B7]'
                    }`}
                  />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h4
                className={`flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] mb-4 ${
                  isSolarLight
                    ? 'text-[#7A5312]'
                    : isSolarDark
                      ? 'text-[#FFB900]'
                      : isCoolLight
                        ? 'text-[#0F375C]'
                        : isEvFooter
                          ? 'text-[#BEF264]'
                          : 'text-[#FFF7E0]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-1 rounded-full ${
                    section === 'solar'
                      ? 'bg-gradient-to-b from-[#FFB900] to-[#FF8A00]'
                      : section === 'ev'
                        ? 'bg-gradient-to-b from-[#76C822] via-[#00A651] to-[#14B8A6]'
                        : section === 'portal'
                          ? 'bg-gradient-to-b from-[#9BC155] via-[#63C5EE] to-[#2E8E57]'
                          : 'bg-gradient-to-b from-[#38BDF8] via-[#34D399] to-[#F3D18B]'
                  }`}
                />
                <span>Quick Links</span>
              </h4>
              <ul className="space-y-2.5">
                {quickLinks.map((item) => (
                  <FooterLinkRow
                    key={item.label}
                    item={item}
                    accent="portal"
                    section={section}
                    isLightSurface={isLight}
                    onPortalLogoClick={onPortalLogoClick}
                    onSwitchDivision={onSwitchDivision}
                  />
                ))}
              </ul>
            </div>

            {/* Column 3: EV Solutions */}
            <div className="lg:col-span-2">
              <h4
                className={`flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] mb-4 ${
                  isSolarLight
                    ? 'text-[#135688]'
                    : isSolarDark
                      ? 'text-[#FFB900]'
                      : isCoolLight
                        ? 'text-[#0F5793]'
                        : isEvFooter
                          ? 'text-[#86EFAC]'
                          : 'text-[#D8F3FF]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-1 rounded-full ${
                    isSolarDark
                      ? 'bg-gradient-to-b from-[#38BDF8] to-[#FFB900]'
                      : isEvFooter
                        ? 'bg-gradient-to-b from-[#76C822] to-[#00A651]'
                        : 'bg-gradient-to-b from-[#38BDF8] to-[#22C55E]'
                  }`}
                />
                <span>EV Solutions</span>
              </h4>
              <ul className="space-y-2.5">
                {evLinks.map((item) => (
                  <FooterLinkRow
                    key={item.to}
                    item={item}
                    accent="ev"
                    section={section}
                    isLightSurface={isLight}
                    onSwitchDivision={onSwitchDivision}
                  />
                ))}
              </ul>
            </div>

            {/* Column 4: Solar Solutions */}
            <div className="lg:col-span-2">
              <h4
                className={`flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] mb-4 ${
                  isSolarLight
                    ? 'text-[#8F641D]'
                    : isSolarDark
                      ? 'text-[#FFB900]'
                      : isCoolLight
                        ? 'text-[#8F641D]'
                        : isEvFooter
                          ? 'text-[#5EEAD4]'
                          : 'text-[#FFF2CF]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-1 rounded-full ${
                    isSolarDark
                      ? 'bg-gradient-to-b from-[#FFB900] to-[#FF8A00]'
                      : isEvFooter
                        ? 'bg-gradient-to-b from-[#34D399] to-[#14B8A6]'
                        : 'bg-gradient-to-b from-[#FDE68A] to-[#4ADE80]'
                  }`}
                />
                <span>Solar Solutions</span>
              </h4>
              <ul className="space-y-2.5">
                {solarLinks.map((item) => (
                  <FooterLinkRow
                    key={item.to}
                    item={item}
                    accent="solar"
                    section={section}
                    isLightSurface={isLight}
                    onSwitchDivision={onSwitchDivision}
                  />
                ))}
              </ul>
            </div>

            {/* Column 5: Contact Information */}
            <div className="sm:col-span-2 md:col-span-3 lg:col-span-3">
              <h4
                className={`flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] mb-4 ${
                  isSolarLight
                    ? 'text-[#7A5312]'
                    : isSolarDark
                      ? 'text-[#FFB900]'
                      : isCoolLight
                        ? 'text-[#0F375C]'
                        : isEvFooter
                          ? 'text-[#BEF264]'
                          : 'text-[#FFF7E0]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-1 rounded-full ${
                    isSolarDark
                      ? 'bg-gradient-to-b from-[#FFB900] to-[#FF8A00]'
                      : isEvFooter
                        ? 'bg-gradient-to-b from-[#76C822] via-[#00A651] to-[#14B8A6]'
                        : section === 'portal'
                          ? 'bg-gradient-to-b from-[#9BC155] via-[#2E8E57] to-[#63C5EE]'
                          : 'bg-gradient-to-b from-[#F3D18B] to-[#34D399]'
                  }`}
                />
                <span>Contact Information</span>
              </h4>

              <div
                className={`space-y-3 text-[13.5px] ${
                  isSolarLight
                    ? 'text-[#3F3626]'
                    : isSolarDark
                      ? 'text-white/95'
                      : isCoolLight
                        ? 'text-[#284762]'
                        : isEvFooter
                          ? 'text-[#E3F8EA]/95'
                          : 'text-[#E3F1FB]/95'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${iconChipClasses} ${
                      isSolarLight
                        ? 'text-[#B8862D]'
                        : isSolarDark
                          ? 'text-[#FFB900]'
                          : isCoolLight
                            ? 'text-[#176EAD]'
                            : isEvFooter
                              ? 'text-[#86EFAC]'
                              : 'text-[#FDE68A]'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <address
                    className={`not-italic leading-relaxed ${
                      isSolarLight
                        ? 'text-[#4D4331]'
                        : isSolarDark
                          ? 'text-white/90'
                          : isCoolLight
                            ? 'text-[#34546E]'
                            : isEvFooter
                              ? 'text-[#D8F3E2]/92'
                              : 'text-[#E0EFFA]/90'
                    }`}
                  >
                    {COMPANY_INFO.addressLines.map((line, idx) => (
                      <span key={idx} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div className="space-y-2 pt-0.5">
                  <a
                    href={`tel:${COMPANY_INFO.evPhone.replace(/\s+/g, '')}`}
                    className={`group flex items-center gap-2.5 w-fit transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded-sm ${
                      isSolarLight
                        ? 'text-[#3F3626] hover:text-[#135688]'
                        : isSolarDark
                          ? 'text-white/95 hover:text-[#FFB900]'
                          : isCoolLight
                            ? 'text-[#284762] hover:text-[#0F5793]'
                            : isEvFooter
                              ? 'text-[#ECFDF3] hover:text-[#BEF264]'
                              : 'text-[#E3F1FB] hover:text-[#FFF7E0]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${iconChipClasses} ${
                        isLight
                          ? 'text-[#176EAD] group-hover:border-[#38BDF8] group-hover:bg-white'
                          : isSolarDark
                            ? 'text-[#7DD3FC] group-hover:border-[#F3D18B]/75 group-hover:bg-[#354F63]'
                            : isEvFooter
                              ? 'text-[#76C822] group-hover:border-[#76C822]/65 group-hover:bg-white/[0.14]'
                              : 'text-[#7DD3FC] group-hover:border-[#7DD3FC]/60 group-hover:bg-white/[0.14]'
                      }`}
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech text-[13px]">
                      <span
                        className={`font-sans text-[11px] uppercase tracking-wider mr-1.5 ${
                          isLight
                            ? 'text-[#176EAD]'
                            : isSolarDark
                              ? 'text-[#F3D18B]'
                              : isEvFooter
                                ? 'text-[#86EFAC]'
                                : 'text-[#9BD9F9]'
                        }`}
                      >
                        EV
                      </span>
                      {COMPANY_INFO.evPhone}
                    </span>
                  </a>

                  <a
                    href={`tel:${COMPANY_INFO.solarMobilePhone.replace(/\s+/g, '')}`}
                    className={`group flex items-center gap-2.5 w-fit transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded-sm ${
                      isSolarLight
                        ? 'text-[#3F3626] hover:text-[#8F641D]'
                        : isSolarDark
                          ? 'text-white/95 hover:text-[#F3D18B]'
                          : isCoolLight
                            ? 'text-[#284762] hover:text-[#8F641D]'
                            : isEvFooter
                              ? 'text-[#ECFDF3] hover:text-[#5EEAD4]'
                              : 'text-[#E3F1FB] hover:text-[#FFF7E0]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${iconChipClasses} ${
                        isLight
                          ? 'text-[#B8862D] group-hover:border-[#D9A441] group-hover:bg-white'
                          : isSolarDark
                            ? 'text-[#F3D18B] group-hover:border-[#F3D18B] group-hover:bg-[#354F63]'
                            : isEvFooter
                              ? 'text-[#5EEAD4] group-hover:border-[#5EEAD4]/70 group-hover:bg-white/[0.14]'
                              : 'text-[#E5B84B] group-hover:border-[#E5B84B]/70 group-hover:bg-white/[0.14]'
                      }`}
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech text-[13px]">
                      <span
                        className={`font-sans text-[11px] uppercase tracking-wider mr-1.5 ${
                          isLight
                            ? 'text-[#9A6814]'
                            : isSolarDark
                              ? 'text-[#F3D18B]'
                              : isEvFooter
                                ? 'text-[#5EEAD4]'
                                : 'text-[#E5B84B]'
                        }`}
                      >
                        Solar
                      </span>
                      {COMPANY_INFO.solarMobilePhone}
                    </span>
                  </a>

                  <a
                    href={`tel:${COMPANY_INFO.solarOfficePhone.replace(/\s+/g, '')}`}
                    className={`group flex items-center gap-2.5 w-fit transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded-sm ${
                      isSolarLight
                        ? 'text-[#3F3626] hover:text-[#4F6B36]'
                        : isSolarDark
                          ? 'text-white/95 hover:text-[#F3D18B]'
                          : isCoolLight
                            ? 'text-[#284762] hover:text-[#007A40]'
                            : isEvFooter
                              ? 'text-[#ECFDF3] hover:text-[#A3E635]'
                              : 'text-[#E3F1FB] hover:text-[#FFF7E0]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${iconChipClasses} ${
                        isSolarLight
                          ? 'text-[#5A7542] group-hover:border-[#6F8254] group-hover:bg-white'
                          : isSolarDark
                            ? 'text-[#E8C77A] group-hover:border-[#F3D18B]/75 group-hover:bg-[#354F63]'
                            : isCoolLight
                              ? 'text-[#008A48] group-hover:border-[#00A859] group-hover:bg-white'
                              : 'text-[#6EE7B7] group-hover:border-[#6EE7B7]/60 group-hover:bg-white/[0.14]'
                      }`}
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech text-[13px]">
                      <span
                        className={`font-sans text-[11px] uppercase tracking-wider mr-1.5 ${
                          isSolarLight
                            ? 'text-[#5A7542]'
                            : isSolarDark
                              ? 'text-[#F3D18B]'
                              : isCoolLight
                                ? 'text-[#008A48]'
                                : 'text-[#86EFAC]'
                        }`}
                      >
                        Office
                      </span>
                      {COMPANY_INFO.solarOfficePhone}
                    </span>
                  </a>

                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className={`group flex items-center gap-2.5 w-fit transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded-sm ${
                      isSolarLight
                        ? 'text-[#3F3626] hover:text-[#8F641D]'
                        : isSolarDark
                          ? 'text-white/95 hover:text-[#F3D18B]'
                          : isCoolLight
                            ? 'text-[#284762] hover:text-[#0F5793]'
                            : isEvFooter
                              ? 'text-[#ECFDF3] hover:text-[#BEF264]'
                              : 'text-[#E3F1FB] hover:text-[#FFF7E0]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${iconChipClasses} ${
                        isSolarLight
                          ? 'text-[#B8862D] group-hover:border-[#B8862D] group-hover:bg-white'
                          : isSolarDark
                            ? 'text-[#F3D18B] group-hover:border-[#F3D18B] group-hover:bg-[#354F63]'
                            : isCoolLight
                              ? 'text-[#176EAD] group-hover:border-[#38BDF8] group-hover:bg-white'
                              : isEvFooter
                                ? 'text-[#86EFAC] group-hover:border-[#76C822]/65 group-hover:bg-white/[0.14]'
                                : 'text-[#FDE68A] group-hover:border-[#FDE68A]/60 group-hover:bg-white/[0.14]'
                      }`}
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="relative pb-0.5 break-all sm:break-normal">
                      {COMPANY_INFO.email}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-gradient-to-r ${
                          isSolarDark
                            ? 'from-[#FFB900] via-[#FF8A00] to-[#FFD15C]'
                            : isEvFooter
                              ? 'from-[#76C822] via-[#00A651] to-[#14B8A6]'
                              : 'from-[#38BDF8] via-[#34D399] to-[#F3D18B]'
                        } transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100`}
                      />
                    </span>
                  </a>

                  <div
                    className={`flex items-center gap-2.5 pt-0.5 ${
                      isSolarLight
                        ? 'text-[#5A4F3A]'
                        : isSolarDark
                          ? 'text-white/90'
                          : isCoolLight
                            ? 'text-[#4B6880]'
                            : isEvFooter
                              ? 'text-[#D8F3E2]/88'
                              : 'text-[#D8ECF8]/85'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${iconChipClasses} ${
                        isSolarLight
                          ? 'text-[#5A7542]'
                          : isSolarDark
                            ? 'text-[#FFB900]'
                            : isCoolLight
                              ? 'text-[#008A48]'
                              : 'text-[#86EFAC]'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] leading-snug">{COMPANY_INFO.openHours}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & Credit Bar */}
          <div
            className={`mt-11 pt-6 pb-12 sm:pb-0 sm:pr-16 2xl:pr-0 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
              isSolarLight
                ? 'border-[#E0C790] text-[#5A4F3A]'
                : isSolarDark
                  ? 'border-[#FFB900]/28 text-white/90'
                  : isCoolLight
                    ? 'border-[#CBE3F7] text-[#45647D]'
                    : isEvFooter
                      ? 'border-[#76C822]/22 text-[#D5F2DF]/88'
                      : 'border-white/15 text-[#D9ECF9]/85'
            }`}
          >
            <p className="text-center sm:text-left">
              © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All Rights Reserved.
            </p>
            <p className="flex flex-wrap items-center justify-center gap-1.5 text-center sm:text-right">
              <span>Developed &amp; Maintained by</span>
              <a
                href="https://technoadviser.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative inline-flex items-center pb-0.5 font-semibold tracking-[0.04em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded-sm ${
                  isSolarLight
                    ? 'text-[#8F641D] hover:text-[#5B3E0E]'
                    : isSolarDark
                      ? 'text-[#FFB900] hover:text-white'
                      : isCoolLight
                        ? 'text-[#0F5793] hover:text-[#176EAD]'
                        : isEvFooter
                          ? 'text-[#BEF264] hover:text-white'
                          : 'text-[#FDE68A] hover:text-[#FFF7E0]'
                }`}
              >
                <span>TechnoAdviser</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-gradient-to-r ${
                    isSolarDark
                      ? 'from-[#FFB900] via-[#FF8A00] to-[#FFD15C]'
                      : isEvFooter
                        ? 'from-[#76C822] via-[#00A651] to-[#14B8A6]'
                        : 'from-[#38BDF8] via-[#34D399] to-[#F3D18B]'
                  } transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100`}
                />
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
