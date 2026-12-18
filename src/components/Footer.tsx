import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, DivisionType } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { VIYA_EASE } from './MotionPrimitives';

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

function FooterLinkRow({
  item,
  accent,
  onPortalLogoClick,
  onSwitchDivision,
}: {
  item: FooterNavItem;
  accent: 'portal' | 'ev' | 'solar';
  onPortalLogoClick?: () => void;
  onSwitchDivision?: (target: DivisionType) => void;
}) {
  const underlineClass =
    accent === 'ev'
      ? 'from-[#38BDF8] via-[#34D399] to-[#A3E635]'
      : accent === 'solar'
        ? 'from-[#FDE68A] via-[#F3D18B] to-[#34D399]'
        : 'from-[#38BDF8] via-[#34D399] to-[#F3D18B]';

  const dotClass =
    accent === 'ev'
      ? 'bg-[#34D399] group-hover:bg-[#7DD3FC]'
      : accent === 'solar'
        ? 'bg-[#F3D18B] group-hover:bg-[#FFF3D1]'
        : 'bg-[#86EFAC] group-hover:bg-[#FDE68A]';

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
        className="group relative inline-flex items-center gap-2 py-0.5 text-[13.5px] font-medium text-[#E3F1FB]/90 transition-all duration-300 ease-out hover:text-[#FFF7E0] focus-visible:outline-2 focus-visible:outline-[#FDE68A] focus-visible:outline-offset-2 rounded-sm"
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full shrink-0 opacity-65 transition-all duration-300 group-hover:opacity-100 group-hover:scale-125 ${dotClass}`}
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
  const primaryPhone =
    section === 'solar' ? COMPANY_INFO.solarMobilePhone : COMPANY_INFO.evPhone;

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

  return (
    <footer className="relative overflow-hidden border-t border-white/20 text-[#EAF4FC] bg-[linear-gradient(125deg,#12497A_0%,#145E79_48%,#0F6855_100%)] dark:bg-[linear-gradient(125deg,#0E3A62_0%,#114B65_48%,#0C5546_100%)]">
      {/* Top EV-to-Solar Energy Spectrum Bar */}
      <div
        aria-hidden="true"
        className="relative z-20 h-[3px] w-full bg-[linear-gradient(90deg,#38BDF8_0%,#22C55E_36%,#84CC16_58%,#F3D18B_82%,#FFF3D1_100%)]"
      />

      {/* Ambient EV Blue/Green & Solar Cream/Sunlight Radial Highlights (Zero Blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(640px circle at 8% 12%, rgba(56, 189, 248, 0.16), transparent 62%), radial-gradient(680px circle at 94% 14%, rgba(253, 230, 138, 0.16), transparent 64%), radial-gradient(560px circle at 52% 100%, rgba(52, 211, 153, 0.12), transparent 60%)',
        }}
      />

      {/* Subtle Solar Sun-Ray & Clean Energy Architectural Line Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
      >
        <defs>
          <linearGradient id="viyaFooterRay" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="50%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>
        <path
          d="M 1440 0 L 1060 360 M 1440 42 L 1180 360 M 1440 105 L 1285 360"
          stroke="#FDE68A"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M 0 320 Q 420 250 760 300 T 1440 270"
          stroke="url(#viyaFooterRay)"
          strokeWidth="1.1"
          fill="none"
        />
      </svg>

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.58, ease: VIYA_EASE }}
        className="relative z-10 viya-container pt-12 pb-8 sm:pt-14 sm:pb-9 lg:pt-16 lg:pb-10"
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
              className="group inline-flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-[#FDE68A] focus-visible:outline-offset-4"
            >
              <div className="rounded-xl bg-[#FFFDF7] px-3 py-2 border border-[#F3D18B]/75 shadow-[0_10px_24px_-10px_rgba(7,26,44,0.45)] transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:border-[#FFF3D1] group-hover:shadow-[0_14px_28px_-10px_rgba(243,209,139,0.4)]">
                <SafeImage
                  src="/assets/viya/viya-logo-white-bg.png"
                  alt="Viya Electric Private Limited Logo"
                  className="h-11 sm:h-12 w-auto object-contain"
                />
              </div>
            </Link>

            <div>
              <h3 className="font-display text-base font-bold tracking-tight text-[#FFFDF7]">
                {section === 'ev'
                  ? 'Viya EV Solutions'
                  : section === 'solar'
                    ? 'Viya Solar Solutions'
                    : COMPANY_INFO.legalName}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#D8ECF8]/90 max-w-sm">
                {brandDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`https://${COMPANY_INFO.website}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Viya Electric Website"
                className="group inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-[#FFF7E0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F3D18B]/70 hover:bg-white/[0.15] focus-visible:outline-2 focus-visible:outline-[#FDE68A]"
              >
                <Globe className="h-3.5 w-3.5 text-[#7DD3FC] transition-colors duration-300 group-hover:text-[#FDE68A]" />
                <span>{COMPANY_INFO.website}</span>
                <ArrowUpRight className="h-3 w-3 opacity-75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                aria-label="Email Viya Electric"
                className="group inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/[0.08] text-[#E6F4FD] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F3D18B]/70 hover:bg-white/[0.15] hover:text-[#FFF7E0] focus-visible:outline-2 focus-visible:outline-[#FDE68A]"
              >
                <Mail className="h-3.5 w-3.5 text-[#FDE68A] transition-transform duration-300 group-hover:scale-110" />
              </a>

              <a
                href={`tel:${primaryPhone.replace(/\s+/g, '')}`}
                aria-label="Call Viya Electric"
                className="group inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/[0.08] text-[#E6F4FD] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#34D399]/75 hover:bg-white/[0.15] hover:text-[#FFF7E0] focus-visible:outline-2 focus-visible:outline-[#FDE68A]"
              >
                <Phone className="h-3.5 w-3.5 text-[#6EE7B7] transition-transform duration-300 group-hover:scale-110" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#FFF7E0] mb-4">
              <span
                aria-hidden="true"
                className="h-3 w-1 rounded-full bg-gradient-to-b from-[#7DD3FC] via-[#34D399] to-[#F3D18B]"
              />
              <span>Quick Links</span>
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <FooterLinkRow
                  key={item.label}
                  item={item}
                  accent="portal"
                  onPortalLogoClick={onPortalLogoClick}
                  onSwitchDivision={onSwitchDivision}
                />
              ))}
            </ul>
          </div>

          {/* Column 3: EV Solutions */}
          <div className="lg:col-span-2">
            <h4 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#D8F3FF] mb-4">
              <span
                aria-hidden="true"
                className="h-3 w-1 rounded-full bg-gradient-to-b from-[#38BDF8] to-[#22C55E]"
              />
              <span>EV Solutions</span>
            </h4>
            <ul className="space-y-2.5">
              {evLinks.map((item) => (
                <FooterLinkRow
                  key={item.to}
                  item={item}
                  accent="ev"
                  onSwitchDivision={onSwitchDivision}
                />
              ))}
            </ul>
          </div>

          {/* Column 4: Solar Solutions */}
          <div className="lg:col-span-2">
            <h4 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#FFF2CF] mb-4">
              <span
                aria-hidden="true"
                className="h-3 w-1 rounded-full bg-gradient-to-b from-[#FDE68A] to-[#4ADE80]"
              />
              <span>Solar Solutions</span>
            </h4>
            <ul className="space-y-2.5">
              {solarLinks.map((item) => (
                <FooterLinkRow
                  key={item.to}
                  item={item}
                  accent="solar"
                  onSwitchDivision={onSwitchDivision}
                />
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Information */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-3">
            <h4 className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#FFF7E0] mb-4">
              <span
                aria-hidden="true"
                className="h-3 w-1 rounded-full bg-gradient-to-b from-[#F3D18B] to-[#34D399]"
              />
              <span>Contact Information</span>
            </h4>

            <div className="space-y-3 text-[13.5px] text-[#E3F1FB]/95">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-[#FDE68A]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <address className="not-italic leading-relaxed text-[#E0EFFA]/90">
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
                  className="group flex items-center gap-2.5 w-fit text-[#E3F1FB] transition-colors duration-300 hover:text-[#FFF7E0] focus-visible:outline-2 focus-visible:outline-[#FDE68A] rounded-sm"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-[#7DD3FC] transition-colors duration-300 group-hover:border-[#7DD3FC]/60 group-hover:bg-white/[0.14]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-[13px]">
                    <span className="font-sans text-[11px] uppercase tracking-wider text-[#9BD9F9] mr-1.5">
                      EV
                    </span>
                    {COMPANY_INFO.evPhone}
                  </span>
                </a>

                <a
                  href={`tel:${COMPANY_INFO.solarMobilePhone.replace(/\s+/g, '')}`}
                  className="group flex items-center gap-2.5 w-fit text-[#E3F1FB] transition-colors duration-300 hover:text-[#FFF7E0] focus-visible:outline-2 focus-visible:outline-[#FDE68A] rounded-sm"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-[#FDE68A] transition-colors duration-300 group-hover:border-[#FDE68A]/60 group-hover:bg-white/[0.14]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-[13px]">
                    <span className="font-sans text-[11px] uppercase tracking-wider text-[#F6D992] mr-1.5">
                      Solar
                    </span>
                    {COMPANY_INFO.solarMobilePhone}
                  </span>
                </a>

                <a
                  href={`tel:${COMPANY_INFO.solarOfficePhone.replace(/\s+/g, '')}`}
                  className="group flex items-center gap-2.5 w-fit text-[#E3F1FB] transition-colors duration-300 hover:text-[#FFF7E0] focus-visible:outline-2 focus-visible:outline-[#FDE68A] rounded-sm"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-[#6EE7B7] transition-colors duration-300 group-hover:border-[#6EE7B7]/60 group-hover:bg-white/[0.14]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono-tech text-[13px]">
                    <span className="font-sans text-[11px] uppercase tracking-wider text-[#86EFAC] mr-1.5">
                      Office
                    </span>
                    {COMPANY_INFO.solarOfficePhone}
                  </span>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="group flex items-center gap-2.5 w-fit text-[#E3F1FB] transition-colors duration-300 hover:text-[#FFF7E0] focus-visible:outline-2 focus-visible:outline-[#FDE68A] rounded-sm"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-[#FDE68A] transition-colors duration-300 group-hover:border-[#FDE68A]/60 group-hover:bg-white/[0.14]">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="relative pb-0.5 break-all sm:break-normal">
                    {COMPANY_INFO.email}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#34D399] to-[#F3D18B] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    />
                  </span>
                </a>

                <div className="flex items-center gap-2.5 text-[#D8ECF8]/85 pt-0.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-[#86EFAC]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[12.5px] leading-snug">{COMPANY_INFO.openHours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Credit Bar */}
        <div className="mt-11 pt-6 pb-12 sm:pb-0 sm:pr-16 2xl:pr-0 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D9ECF9]/85">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All Rights Reserved.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-1.5 text-center sm:text-right">
            <span>Developed &amp; Maintained by</span>
            <a
              href="https://technoadviser.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center pb-0.5 font-semibold tracking-[0.04em] text-[#FDE68A] transition-colors duration-300 hover:text-[#FFF7E0] focus-visible:outline-2 focus-visible:outline-[#FDE68A] rounded-sm"
            >
              <span>TechnoAdviser</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#34D399] to-[#F3D18B] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
            </a>
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
