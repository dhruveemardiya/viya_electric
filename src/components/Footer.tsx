import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, DivisionType } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { EnergyDividerLine, VIYA_EASE } from './MotionPrimitives';

interface FooterProps {
  section: DivisionType;
  onPortalLogoClick?: () => void;
  onSwitchDivision?: (target: DivisionType) => void;
}

export function Footer({ section, onPortalLogoClick, onSwitchDivision }: FooterProps) {
  const prefersReduced = useReducedMotion();
  const phone = section === 'solar' ? COMPANY_INFO.solarMobilePhone : COMPANY_INFO.evPhone;

  return (
    <footer className="relative border-t viya-border viya-surface-secondary overflow-hidden">
      <EnergyDividerLine variant={section} />
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.62, ease: VIYA_EASE }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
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
              className="group inline-flex items-center gap-3"
            >
              <div className="rounded-xl bg-white p-2 border border-[#D2E3F2] shadow-xs transition-transform duration-300 group-hover:scale-[1.03]">
                <SafeImage
                  src="/assets/viya/viya-logo-white-bg.png"
                  alt="Viya Electric Private Limited Logo"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </Link>
            <div>
              <h3 className="text-base font-bold viya-heading">
                {section === 'ev'
                  ? 'Viya EV Solutions'
                  : section === 'solar'
                    ? 'Viya Solar Solutions'
                    : COMPANY_INFO.legalName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed viya-muted">
                {section === 'solar'
                  ? 'Dedicated to harnessing the power of the sun to create sustainable, accessible, and scalable solar energy solutions across India.'
                  : 'Accelerating India’s transition to sustainable electric mobility and renewable solar energy under the Viya Group.'}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold viya-heading mb-4">Our Menu</h4>
            <ul className="space-y-2.5 text-sm">
              {section === 'portal' && (
                <>
                  <li>
                    <Link
                      to="/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Viya Electric Portal
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/"
                      onClick={(e) => {
                        if (onSwitchDivision) {
                          e.preventDefault();
                          onSwitchDivision('ev');
                        }
                      }}
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Viya EV Solutions
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solar/"
                      onClick={(e) => {
                        if (onSwitchDivision) {
                          e.preventDefault();
                          onSwitchDivision('solar');
                        }
                      }}
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Viya Solar Solutions
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/leadership/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Leadership
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/contact-us/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Contact Us
                    </Link>
                  </li>
                </>
              )}

              {section === 'ev' && (
                <>
                  <li>
                    <Link
                      to="/ev/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      EV Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/about-us/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/leadership/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Leadership
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/products/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/career/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Career
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/contact-us/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Contact Us
                    </Link>
                  </li>
                </>
              )}

              {section === 'solar' && (
                <>
                  <li>
                    <Link
                      to="/solar/"
                      className="viya-solar-link viya-body hover:text-[#9A6E1F] dark:hover:text-[#F3D18B] hover:translate-x-0.5"
                    >
                      <span>Solar Home</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solar/about-us/"
                      className="viya-solar-link viya-body hover:text-[#9A6E1F] dark:hover:text-[#F3D18B] hover:translate-x-0.5"
                    >
                      <span>About Us</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solar/leadership/"
                      className="viya-solar-link viya-body hover:text-[#9A6E1F] dark:hover:text-[#F3D18B] hover:translate-x-0.5"
                    >
                      <span>Leadership</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solar/projects/"
                      className="viya-solar-link viya-body hover:text-[#9A6E1F] dark:hover:text-[#F3D18B] hover:translate-x-0.5"
                    >
                      <span>Projects</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solar/career/"
                      className="viya-solar-link viya-body hover:text-[#9A6E1F] dark:hover:text-[#F3D18B] hover:translate-x-0.5"
                    >
                      <span>Career</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solar/contact-us/"
                      className="viya-solar-link viya-body hover:text-[#9A6E1F] dark:hover:text-[#F3D18B] hover:translate-x-0.5"
                    >
                      <span>Contact Us</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold viya-heading mb-4">
              {section === 'ev'
                ? 'Product List'
                : section === 'solar'
                  ? 'Solar Projects & Divisions'
                  : 'Our Divisions'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {section === 'ev' && (
                <>
                  <li>
                    <Link
                      to="/ev/products/ac-charger/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      AC Charger
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/products/ac-hybrid-charger/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      AC Hybrid Charger
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/products/ac-type-2-charger/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      AC Type-2 Charger
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/products/dc-charger/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      DC Charger
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/products/dc-ccs2-charger/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      DC CCS2 Charger
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/products/combo-charger/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Combo Charger
                    </Link>
                  </li>
                </>
              )}

              {section === 'solar' && (
                <>
                  <li>
                    <Link
                      to="/solar/projects/the-indian-residential-solar-rooftop"
                      className="viya-solar-link viya-body hover:text-[#9A6E1F] dark:hover:text-[#F3D18B] hover:translate-x-0.5"
                    >
                      <span>Indian Residential Solar Rooftop</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solar/projects/associate-partners-with-nacof-oorja-private-limited"
                      className="viya-solar-link viya-body hover:text-[#9A6E1F] dark:hover:text-[#F3D18B] hover:translate-x-0.5"
                    >
                      <span>NACOF OORJA Private Limited</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/"
                      onClick={(e) => {
                        if (onSwitchDivision) {
                          e.preventDefault();
                          onSwitchDivision('ev');
                        }
                      }}
                      className="viya-solar-link viya-body hover:text-[#9A6E1F] dark:hover:text-[#F3D18B] hover:translate-x-0.5"
                    >
                      <span>Switch to Viya EV Solutions</span>
                    </Link>
                  </li>
                </>
              )}

              {section === 'portal' && (
                <>
                  <li>
                    <Link
                      to="/ev/products/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      EV Charging Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ev/about-us/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      EV Advisory & CPO Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solar/projects/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Ground Mount & Rooftop Solar
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/solar/about-us/"
                      className="inline-block viya-body hover:text-[var(--viya-primary)] hover:translate-x-0.5 transition-all"
                    >
                      Solar Engineering & EPC
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold viya-heading mb-4">Headquarters & Contact</h4>
            <div className="space-y-3 text-sm viya-body">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-1 viya-primary-text" />
                <p className="leading-relaxed">
                  {COMPANY_INFO.addressLines.map((line, idx) => (
                    <span key={idx} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className={
                  section === 'solar'
                    ? 'group/flink viya-solar-link w-fit items-center gap-2.5 hover:text-[#9A6E1F] dark:hover:text-[#F3D18B]'
                    : 'flex items-center gap-2.5 hover:text-[var(--viya-primary)] transition-colors'
                }
              >
                <Mail
                  className={`h-4 w-4 shrink-0 viya-primary-text ${
                    section === 'solar' ? 'transition-transform duration-200 group-hover/flink:scale-110' : ''
                  }`}
                />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className={
                  section === 'solar'
                    ? 'group/flink viya-solar-link w-fit items-center gap-2.5 hover:text-[#9A6E1F] dark:hover:text-[#F3D18B]'
                    : 'flex items-center gap-2.5 hover:text-[var(--viya-primary)] transition-colors'
                }
              >
                <Phone
                  className={`h-4 w-4 shrink-0 viya-primary-text ${
                    section === 'solar' ? 'transition-transform duration-200 group-hover/flink:scale-110' : ''
                  }`}
                />
                <span className="font-mono-tech">{phone}</span>
              </a>
              {section === 'solar' && (
                <a
                  href={`tel:${COMPANY_INFO.solarOfficePhone.replace(/\s+/g, '')}`}
                  className="group/flink viya-solar-link w-fit items-center gap-2.5 hover:text-[#9A6E1F] dark:hover:text-[#F3D18B]"
                >
                  <Phone className="h-4 w-4 shrink-0 viya-primary-text transition-transform duration-200 group-hover/flink:scale-110" />
                  <span className="font-mono-tech">{COMPANY_INFO.solarOfficePhone}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t viya-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs viya-muted">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All Rights Reserved.
          </p>
          <p className="flex items-center gap-2">
            <span>{COMPANY_INFO.tagline}</span>
            <span aria-hidden="true">·</span>
            <span>Ahmedabad, Gujarat, India</span>
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
