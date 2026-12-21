import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { VIYA_EASE } from './MotionPrimitives';
import { useTheme } from '../context/ThemeContext';

export type CareerDivision = 'ev' | 'solar';

export interface NormalizedVacancy {
  id: string;
  title: string;
  department: string;
  organization: string;
  employmentType: string;
  experience: string;
  location: string;
  remoteNote?: string;
  datePosted: string;
  description: string;
  responsibilities: string[];
  requirementsHeading?: string;
  requirements: string[];
  softSkills?: string[];
  experienceDetails?: string[];
  benefits?: string[];
  qualifications?: string;
  includeCtcFields?: boolean;
}

interface ViewVacancyButtonProps {
  onClick: () => void;
  division: CareerDivision;
  isActive?: boolean;
  label?: string;
}

export function ViewVacancyButton({
  onClick,
  division,
  isActive = false,
  label = 'View Vacancy',
}: ViewVacancyButtonProps) {
  const isEv = division === 'ev';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={isActive}
      className={`group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        isEv
          ? 'min-h-[42px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] bg-gradient-to-r from-[#0F5793] via-[#176EAD] to-[#00A859] text-white shadow-[0_10px_24px_-8px_rgba(23,110,173,0.52)] hover:shadow-[0_16px_32px_-8px_rgba(23,110,173,0.65)] focus-visible:ring-[#3199D5]'
          : 'min-h-[44px] viya-btn-primary focus-visible:ring-[#D9A441]'
      }`}
    >
      {isEv && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
        />
      )}
      <span className="relative">{label}</span>
      <ArrowRight className="relative h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1" />
    </button>
  );
}

interface VacancyOpeningCardProps {
  vacancy: NormalizedVacancy;
  division: CareerDivision;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}

export function VacancyOpeningCard({
  vacancy,
  division,
  index,
  isSelected,
  onSelect,
}: VacancyOpeningCardProps) {
  const reducedMotion = !!useReducedMotion();
  const isEv = division === 'ev';

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: reducedMotion ? 0 : 0.44,
        delay: reducedMotion ? 0 : index * 0.06,
        ease: VIYA_EASE,
      }}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-xl viya-card p-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isSelected
          ? 'border-[var(--viya-primary)] ring-2 ring-[var(--viya-primary)]/25 -translate-y-0.5'
          : 'hover:-translate-y-1 hover:border-[var(--viya-primary)]/70'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r transition-opacity duration-300 ${
          isEv
            ? 'from-[#176EAD] via-[#3199D5] to-[#00A859]'
            : 'from-[#B8862D] via-[#D9A441] to-[#E8C77A]'
        } ${isSelected ? 'opacity-100' : 'opacity-45 group-hover:opacity-100'}`}
      />

      <div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold viya-primary-text">
          <span>{vacancy.department}</span>
          <span aria-hidden="true" className="opacity-45">
            ·
          </span>
          <span className="viya-muted font-medium">{vacancy.employmentType}</span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-extrabold viya-heading leading-snug tracking-tight">
          {vacancy.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed viya-body line-clamp-3">
          {vacancy.description}
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs viya-muted">
          <div className="flex items-center gap-2">
            {vacancy.qualifications ? (
              <GraduationCap className="h-3.5 w-3.5 viya-primary-text shrink-0" />
            ) : (
              <Clock className="h-3.5 w-3.5 viya-primary-text shrink-0" />
            )}
            <span className="truncate">
              {vacancy.qualifications ? `Qual: ${vacancy.qualifications}` : `Exp: ${vacancy.experience}`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 viya-primary-text shrink-0" />
            <span className="truncate">{vacancy.location}</span>
          </div>

          <div className="flex items-center gap-2 sm:col-span-2">
            <Calendar className="h-3.5 w-3.5 viya-primary-text shrink-0" />
            <span>Posted: {vacancy.datePosted}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t viya-border flex items-center justify-between gap-3">
        <span className="text-xs font-medium viya-muted truncate">{vacancy.organization}</span>
        <ViewVacancyButton onClick={onSelect} division={division} isActive={isSelected} />
      </div>
    </motion.article>
  );
}

interface VacancyDialogProps {
  vacancy: NormalizedVacancy | null;
  division: CareerDivision;
  onClose: () => void;
}

export function VacancyDialog({ vacancy, division, onClose }: VacancyDialogProps) {
  const reducedMotion = !!useReducedMotion();
  const { isNight } = useTheme();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [viewMode, setViewMode] = useState<'details' | 'apply'>('details');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [currentCtc, setCurrentCtc] = useState('');
  const [expectedCtc, setExpectedCtc] = useState('');
  const [letter, setLetter] = useState('');
  const [cvFile, setCvFile] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const isOpen = vacancy !== null;
  const isEv = division === 'ev';
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!vacancy) return;
    setViewMode('details');
    setSubmitted(false);
    setErrors({});
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [vacancy?.id]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
      previousFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  const switchToApply = () => {
    setViewMode('apply');
    setErrors({});
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const switchToDetails = () => {
    setViewMode('details');
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const mailtoUrl = vacancy
    ? isEv
      ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
          `EV Career Application — ${vacancy.title}`
        )}&body=${encodeURIComponent(
          `Position: ${vacancy.title}\nName: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim()}\nAttached CV: ${cvFile || 'Will attach directly'}\n\nCover Letter:\n${letter.trim()}`
        )}`
      : `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
          `Solar Career Application: ${vacancy.title} — ${name.trim()}`
        )}&body=${encodeURIComponent(
          `Position Applied For: ${vacancy.title}\nDepartment / Industry: ${vacancy.department}\nName: ${name.trim()}\nEmail: ${email.trim()}\nPhone/Mobile: ${phone.trim()}\nCurrent CTC: ${currentCtc.trim() || 'N/A'}\nExpected CTC: ${expectedCtc.trim() || 'N/A'}\nResume File: ${cvFile || 'Attach resume in email'}\n\nComment/Suggestion:\n${letter.trim()}`
        )}`
    : `mailto:${COMPANY_INFO.email}`;

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {vacancy && (
        <motion.div
          key="vacancy-dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#071320]/65 dark:bg-[#030A13]/78 backdrop-blur-md p-2.5 sm:p-6"
          data-viya-division={division}
        >
          <motion.div
            key={vacancy.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="vacancy-dialog-title"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: reducedMotion ? 0 : 0.34, ease: VIYA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] w-full max-w-3xl flex-col overflow-hidden rounded-xl border shadow-[0_28px_80px_-16px_rgba(7,20,36,0.48)] ${
              isEv
                ? 'border-[#CBE0F3] dark:border-[#2C5378] bg-[#FFFFFF] dark:bg-[#102A43]'
                : isNight
                  ? 'border-[#4A637B] bg-[#1E3145]'
                  : 'border-[#E6D3AA] bg-[#FFFDF8]'
            }`}
          >
            <div
              aria-hidden="true"
              className={`h-1 w-full shrink-0 bg-gradient-to-r ${
                isEv
                  ? 'from-[#1677C8] via-[#36BCEB] to-[#16A58A]'
                  : 'from-[#B8862D] via-[#E8C77A] to-[#87976A]'
              }`}
            />

            <header
              className={`relative shrink-0 overflow-hidden px-5 py-5 sm:px-8 sm:py-6 ${
                isEv
                  ? 'border-b border-[#CBE0F3] dark:border-[#2C5378] bg-gradient-to-br from-[#FFFFFF] via-[#F3FAFF] to-[#EAF6FF] dark:from-[#0F2C4A] dark:via-[#154A79] dark:to-[#176EAD] text-[#17324D] dark:text-white'
                  : isNight
                    ? 'border-b border-[#3D5770] bg-gradient-to-br from-[#233242] via-[#2D3E4F] to-[#3A4A59] text-white'
                    : 'border-b border-[#E9DFC9] bg-gradient-to-br from-[#FFFDF7] via-[#FFF7E4] to-[#FCEFD2] text-[#2F2A1F]'
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl ${
                  isEv
                    ? 'bg-[#36BCEB]/20 dark:bg-[#16A58A]/25'
                    : isNight
                      ? 'bg-[#E8C77A]/22'
                      : 'bg-[#E8C77A]/35'
                }`}
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p
                    className={`text-xs font-semibold tracking-wide ${
                      isEv
                        ? 'text-[#1677C8] dark:text-sky-200'
                        : isNight
                          ? 'text-[#F3D18B]'
                          : 'text-[#9A6814]'
                    }`}
                  >
                    {vacancy.organization} · {vacancy.department}
                  </p>
                  <h2
                    id="vacancy-dialog-title"
                    className={`mt-1.5 font-display text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold leading-snug tracking-tight text-balance ${
                      isEv
                        ? 'text-[#17324D] dark:text-white'
                        : isNight
                          ? 'text-white'
                          : 'text-[#2B271E]'
                    }`}
                  >
                    {vacancy.title}
                  </h2>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close vacancy details"
                  className={
                    isEv
                      ? 'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CBE0F3] dark:border-white/20 bg-white dark:bg-white/10 text-[#17324D] dark:text-white shadow-xs transition-colors duration-200 hover:border-[#1677C8] hover:bg-[#EAF6FF] dark:hover:bg-white/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1677C8] dark:focus-visible:ring-white/60 cursor-pointer'
                      : isNight
                        ? 'group/close viya-solar-icon-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white hover:border-[#F3D18B]/75 hover:bg-[#F3D18B]/20 hover:text-[#FFF8E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D18B] cursor-pointer'
                        : 'group/close viya-solar-icon-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2CFA3] bg-white text-[#2F2A1F] shadow-xs hover:border-[#B8862D] hover:bg-[#FFF3D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D] cursor-pointer'
                  }
                >
                  <X
                    className={`h-4 w-4 ${
                      isEv ? '' : 'transition-transform duration-300 group-hover/close:rotate-90'
                    }`}
                  />
                </button>
              </div>

              <div className="relative z-10 mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                <div
                  className={`rounded-xl border px-3 py-2.5 backdrop-blur-sm ${
                    isEv
                      ? 'border-[#CBE0F3] dark:border-white/15 bg-white/95 dark:bg-white/10'
                      : isNight
                        ? 'border-white/15 bg-white/10'
                        : 'border-[#E6D3AA] bg-white/90 shadow-xs'
                  }`}
                >
                  <p
                    className={`flex items-center gap-1.5 ${
                      isEv
                        ? 'text-[#4B6B86] dark:text-white/75'
                        : isNight
                          ? 'text-white/75'
                          : 'text-[#6E5C3E]'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>Location</span>
                  </p>
                  <p
                    className={`mt-1 font-semibold leading-snug ${
                      isEv
                        ? 'text-[#17324D] dark:text-white'
                        : isNight
                          ? 'text-white'
                          : 'text-[#2B271E]'
                    }`}
                  >
                    {vacancy.location}
                  </p>
                </div>

                <div
                  className={`rounded-xl border px-3 py-2.5 backdrop-blur-sm ${
                    isEv
                      ? 'border-[#CBE0F3] dark:border-white/15 bg-white/95 dark:bg-white/10'
                      : isNight
                        ? 'border-white/15 bg-white/10'
                        : 'border-[#E6D3AA] bg-white/90 shadow-xs'
                  }`}
                >
                  <p
                    className={`flex items-center gap-1.5 ${
                      isEv
                        ? 'text-[#4B6B86] dark:text-white/75'
                        : isNight
                          ? 'text-white/75'
                          : 'text-[#6E5C3E]'
                    }`}
                  >
                    <Briefcase className="h-3.5 w-3.5 shrink-0" />
                    <span>Employment Type</span>
                  </p>
                  <p
                    className={`mt-1 font-semibold leading-snug ${
                      isEv
                        ? 'text-[#17324D] dark:text-white'
                        : isNight
                          ? 'text-white'
                          : 'text-[#2B271E]'
                    }`}
                  >
                    {vacancy.employmentType}
                  </p>
                </div>

                <div
                  className={`rounded-xl border px-3 py-2.5 backdrop-blur-sm ${
                    isEv
                      ? 'border-[#CBE0F3] dark:border-white/15 bg-white/95 dark:bg-white/10'
                      : isNight
                        ? 'border-white/15 bg-white/10'
                        : 'border-[#E6D3AA] bg-white/90 shadow-xs'
                  }`}
                >
                  <p
                    className={`flex items-center gap-1.5 ${
                      isEv
                        ? 'text-[#4B6B86] dark:text-white/75'
                        : isNight
                          ? 'text-white/75'
                          : 'text-[#6E5C3E]'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>Experience</span>
                  </p>
                  <p
                    className={`mt-1 font-semibold leading-snug ${
                      isEv
                        ? 'text-[#17324D] dark:text-white'
                        : isNight
                          ? 'text-white'
                          : 'text-[#2B271E]'
                    }`}
                  >
                    {vacancy.experience}
                  </p>
                </div>

                <div
                  className={`rounded-xl border px-3 py-2.5 backdrop-blur-sm ${
                    isEv
                      ? 'border-[#CBE0F3] dark:border-white/15 bg-white/95 dark:bg-white/10'
                      : isNight
                        ? 'border-white/15 bg-white/10'
                        : 'border-[#E6D3AA] bg-white/90 shadow-xs'
                  }`}
                >
                  <p
                    className={`flex items-center gap-1.5 ${
                      isEv
                        ? 'text-[#4B6B86] dark:text-white/75'
                        : isNight
                          ? 'text-white/75'
                          : 'text-[#6E5C3E]'
                    }`}
                  >
                    {vacancy.qualifications ? (
                      <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <Calendar className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{vacancy.qualifications ? 'Qualification' : 'Posted'}</span>
                  </p>
                  <p
                    className={`mt-1 font-semibold leading-snug ${
                      isEv
                        ? 'text-[#17324D] dark:text-white'
                        : isNight
                          ? 'text-white'
                          : 'text-[#2B271E]'
                    }`}
                  >
                    {vacancy.qualifications || vacancy.datePosted}
                  </p>
                </div>
              </div>
            </header>

            <div
              ref={bodyScrollRef}
              className={`flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7 ${
                isEv
                  ? 'bg-[#FFFFFF] dark:bg-[#102A43]'
                  : isNight
                    ? 'bg-[#1E3145]'
                    : 'bg-[#FFFDF8]'
              }`}
            >
              <AnimatePresence mode="wait">
                {viewMode === 'details' ? (
                  <motion.div
                    key="vacancy-details-view"
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: reducedMotion ? 0 : 0.24, ease: VIYA_EASE }}
                    className="space-y-6"
                  >
                    <section>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base sm:text-lg font-bold viya-heading">
                          Job Description
                        </h3>
                        <span className="text-xs font-medium viya-muted">
                          Posted {vacancy.datePosted}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed viya-body">
                        {vacancy.description}
                      </p>
                      {vacancy.remoteNote && (
                        <p className="mt-2.5 flex items-center gap-2 text-xs font-medium viya-muted">
                          <Building2 className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                          <span>{vacancy.remoteNote}</span>
                        </p>
                      )}
                    </section>

                    <div className="h-px bg-[var(--viya-border)] opacity-70" />

                    <section>
                      <h3 className="font-display text-base sm:text-lg font-bold viya-heading">
                        Key Responsibilities
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm sm:text-[15px] leading-relaxed viya-body">
                        {vacancy.responsibilities.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-4 w-4 viya-primary-text shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <div className="h-px bg-[var(--viya-border)] opacity-70" />

                    <section>
                      <h3 className="font-display text-base sm:text-lg font-bold viya-heading">
                        {vacancy.requirementsHeading || 'Required Skills & Qualifications'}
                      </h3>

                      {vacancy.qualifications && (
                        <p className="mt-2 text-xs sm:text-sm font-semibold viya-primary-text">
                          Required Qualification: {vacancy.qualifications}
                        </p>
                      )}

                      <ul className="mt-3 space-y-2.5 text-sm sm:text-[15px] leading-relaxed viya-body">
                        {vacancy.requirements.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-4 w-4 viya-primary-text shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {vacancy.softSkills && vacancy.softSkills.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-[var(--viya-border)]/70">
                          <h4 className="text-sm font-bold viya-heading">Soft Skills</h4>
                          <ul className="mt-2.5 space-y-2 text-sm viya-body">
                            {vacancy.softSkills.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <CheckCircle2 className="h-4 w-4 viya-primary-text shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </section>

                    {(vacancy.experienceDetails?.length || vacancy.benefits?.length) && (
                      <>
                        <div className="h-px bg-[var(--viya-border)] opacity-70" />
                        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {vacancy.experienceDetails && vacancy.experienceDetails.length > 0 && (
                            <div>
                              <h3 className="font-display text-sm sm:text-base font-bold viya-heading">
                                Experience &amp; Role Summary
                              </h3>
                              <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm viya-body">
                                {vacancy.experienceDetails.map((item, idx) => (
                                  <li key={idx}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {vacancy.benefits && vacancy.benefits.length > 0 && (
                            <div>
                              <h3 className="font-display text-sm sm:text-base font-bold viya-heading">
                                Benefits &amp; Perks
                              </h3>
                              <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm viya-body">
                                {vacancy.benefits.map((item, idx) => (
                                  <li key={idx} className="flex items-center gap-2">
                                    <Sparkles className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </section>
                      </>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="vacancy-apply-view"
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: reducedMotion ? 0 : 0.24, ease: VIYA_EASE }}
                  >
                    <div
                      className={`flex items-center gap-3 pb-4 border-b ${
                        isEv
                          ? 'border-[#CBE0F3] dark:border-[#2C5378]'
                          : 'border-[var(--viya-border)]/70'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border shrink-0 ${
                          isEv
                            ? 'border-[#CBE0F3] dark:border-[#2C5378] bg-[#EAF6FF] dark:bg-[#173B5E] text-[#1677C8] dark:text-[#36BCEB]'
                            : isNight
                              ? 'border-[#4A637B] bg-[#263B50] text-[#F3D18B]'
                              : 'border-[#E6D3AA] bg-[#FFF4DA] text-[#B8862D]'
                        }`}
                      >
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div>
                        <h3
                          className={`font-display text-base sm:text-lg font-extrabold ${
                            isEv
                              ? 'text-[#17324D] dark:text-white'
                              : isNight
                                ? 'text-[#FFF8E8]'
                                : 'text-[#2B271E]'
                          }`}
                        >
                          Apply for {vacancy.title}
                        </h3>
                        <p
                          className={`text-xs ${
                            isEv
                              ? 'text-[#4B6B86] dark:text-[#D5E2EC]'
                              : isNight
                                ? 'text-[#D6DFE8]'
                                : 'text-[#6A5D46]'
                          }`}
                        >
                          Complete your details below to prepare a direct application to HR.
                        </p>
                      </div>
                    </div>

                    {submitted ? (
                      <div
                        className={`mt-6 rounded-2xl border p-6 space-y-4 ${
                          isEv
                            ? 'border-[#CBE0F3] dark:border-[#2C5378] bg-[#F3FAFF] dark:bg-[#173B5E]'
                            : isNight
                              ? 'border-[#4A637B] bg-[#263B50]'
                              : 'border-[#E6D3AA] bg-[#FFF9EE]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle2
                            className={`h-6 w-6 shrink-0 mt-0.5 ${
                              isEv ? 'text-[#16A58A]' : 'viya-primary-text'
                            }`}
                          />
                          <div>
                            <h4
                              className={`font-display text-base font-bold ${
                                isEv
                                  ? 'text-[#17324D] dark:text-white'
                                  : isNight
                                    ? 'text-[#FFF8E8]'
                                    : 'text-[#2B271E]'
                              }`}
                            >
                              Application Ready to Send
                            </h4>
                            <p
                              className={`mt-1.5 text-sm leading-relaxed ${
                                isEv
                                  ? 'text-[#35526B] dark:text-[#D5E2EC]'
                                  : isNight
                                    ? 'text-[#DCE3EA]'
                                    : 'text-[#4A4234]'
                              }`}
                            >
                              Your details for <span className="font-semibold">{vacancy.title}</span>{' '}
                              have been validated. Click below to open your email client and send
                              your application with your CV attached directly to{' '}
                              <span className="font-semibold">{COMPANY_INFO.email}</span>.
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <a
                            href={mailtoUrl}
                            className={
                              isEv
                                ? 'inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#1677C8] via-[#1784BD] to-[#16A58A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105'
                                : 'group/mail inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl viya-btn-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap'
                            }
                          >
                            <Mail
                              className={`h-4 w-4 ${
                                isEv ? '' : 'transition-transform duration-300 group-hover/mail:translate-x-0.5'
                              }`}
                            />
                            <span>Email Application to {COMPANY_INFO.email}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className={
                              isEv
                                ? 'min-h-[42px] rounded-xl border border-[#CBE0F3] dark:border-[#36BCEB]/40 bg-white dark:bg-[#102A43] px-4 py-2.5 text-sm font-semibold text-[#17324D] dark:text-white hover:border-[#1677C8] dark:hover:border-[#36BCEB] transition-colors cursor-pointer'
                                : 'inline-flex min-h-[44px] items-center justify-center rounded-xl viya-solar-btn-subtle px-4.5 py-2.5 text-sm font-semibold cursor-pointer whitespace-nowrap'
                            }
                          >
                            <span>Edit Details</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form
                        id="vacancy-apply-form"
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-5 space-y-4"
                      >
                        <div>
                          <label
                            htmlFor="vacancy-app-name"
                            className={`block text-xs font-semibold mb-1.5 ${
                              isEv
                                ? 'text-[#17324D] dark:text-white'
                                : isNight
                                  ? 'text-[#FFF8E8]'
                                  : 'text-[#2B271E]'
                            }`}
                          >
                            Name <span className="text-rose-600 dark:text-rose-400">*</span>
                          </label>
                          <input
                            id="vacancy-app-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm transition-colors focus:outline-none ${
                              isEv
                                ? 'border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#173B5E] text-[#17324D] dark:text-white placeholder:text-[#6A88A2] dark:placeholder:text-[#9BB6CE] hover:border-[#8DC4EC] dark:hover:border-[#36BCEB]/60 focus:border-[#1677C8] dark:focus:border-[#36BCEB] focus:ring-2 focus:ring-[#36BCEB]/20'
                                : isNight
                                  ? 'border-[#4A637B] bg-[#263B50] text-[#FFF8E8] placeholder:text-[#AFC0D0] focus:border-[#E8C77A] focus:ring-2 focus:ring-[#E8C77A]/20'
                                  : 'border-[#DFC896] bg-white text-[#2B271E] placeholder:text-[#7A6F5A] hover:border-[#C9A44E] focus:border-[#B8862D] focus:ring-2 focus:ring-[#D9A441]/25'
                            }`}
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-rose-600 dark:text-rose-300">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="vacancy-app-email"
                              className={`block text-xs font-semibold mb-1.5 ${
                                isEv
                                  ? 'text-[#17324D] dark:text-white'
                                  : isNight
                                    ? 'text-[#FFF8E8]'
                                    : 'text-[#2B271E]'
                              }`}
                            >
                              E-Mail <span className="text-rose-600 dark:text-rose-400">*</span>
                            </label>
                            <input
                              id="vacancy-app-email"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@example.com"
                              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm transition-colors focus:outline-none ${
                                isEv
                                  ? 'border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#173B5E] text-[#17324D] dark:text-white placeholder:text-[#6A88A2] dark:placeholder:text-[#9BB6CE] hover:border-[#8DC4EC] dark:hover:border-[#36BCEB]/60 focus:border-[#1677C8] dark:focus:border-[#36BCEB] focus:ring-2 focus:ring-[#36BCEB]/20'
                                  : isNight
                                    ? 'border-[#4A637B] bg-[#263B50] text-[#FFF8E8] placeholder:text-[#AFC0D0] focus:border-[#E8C77A] focus:ring-2 focus:ring-[#E8C77A]/20'
                                    : 'border-[#DFC896] bg-white text-[#2B271E] placeholder:text-[#7A6F5A] hover:border-[#C9A44E] focus:border-[#B8862D] focus:ring-2 focus:ring-[#D9A441]/25'
                              }`}
                            />
                            {errors.email && (
                              <p className="mt-1 text-xs text-rose-600 dark:text-rose-300">
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="vacancy-app-phone"
                              className={`block text-xs font-semibold mb-1.5 ${
                                isEv
                                  ? 'text-[#17324D] dark:text-white'
                                  : isNight
                                    ? 'text-[#FFF8E8]'
                                    : 'text-[#2B271E]'
                              }`}
                            >
                              {vacancy.includeCtcFields ? 'Phone/Mobile No.' : 'Phone'}{' '}
                              <span className="text-rose-600 dark:text-rose-400">*</span>
                            </label>
                            <input
                              id="vacancy-app-phone"
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+91 98200 00000"
                              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm transition-colors focus:outline-none ${
                                isEv
                                  ? 'border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#173B5E] text-[#17324D] dark:text-white placeholder:text-[#6A88A2] dark:placeholder:text-[#9BB6CE] hover:border-[#8DC4EC] dark:hover:border-[#36BCEB]/60 focus:border-[#1677C8] dark:focus:border-[#36BCEB] focus:ring-2 focus:ring-[#36BCEB]/20'
                                  : isNight
                                    ? 'border-[#4A637B] bg-[#263B50] text-[#FFF8E8] placeholder:text-[#AFC0D0] focus:border-[#E8C77A] focus:ring-2 focus:ring-[#E8C77A]/20'
                                    : 'border-[#DFC896] bg-white text-[#2B271E] placeholder:text-[#7A6F5A] hover:border-[#C9A44E] focus:border-[#B8862D] focus:ring-2 focus:ring-[#D9A441]/25'
                              }`}
                            />
                            {errors.phone && (
                              <p className="mt-1 text-xs text-rose-600 dark:text-rose-300">
                                {errors.phone}
                              </p>
                            )}
                          </div>
                        </div>

                        {vacancy.includeCtcFields && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="vacancy-app-current-ctc"
                                className={`block text-xs font-semibold mb-1.5 ${
                                  isEv
                                    ? 'text-[#17324D] dark:text-white'
                                    : isNight
                                      ? 'text-[#FFF8E8]'
                                      : 'text-[#2B271E]'
                                }`}
                              >
                                Current CTC
                              </label>
                              <input
                                id="vacancy-app-current-ctc"
                                type="text"
                                value={currentCtc}
                                onChange={(e) => setCurrentCtc(e.target.value)}
                                placeholder="e.g., 4.5 LPA"
                                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm transition-colors focus:outline-none ${
                                  isEv
                                    ? 'border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#173B5E] text-[#17324D] dark:text-white placeholder:text-[#6A88A2] dark:placeholder:text-[#9BB6CE] focus:border-[#1677C8] dark:focus:border-[#36BCEB]'
                                    : isNight
                                      ? 'border-[#4A637B] bg-[#263B50] text-[#FFF8E8] placeholder:text-[#AFC0D0] focus:border-[#E8C77A] focus:ring-2 focus:ring-[#E8C77A]/20'
                                      : 'border-[#DFC896] bg-white text-[#2B271E] placeholder:text-[#7A6F5A] hover:border-[#C9A44E] focus:border-[#B8862D] focus:ring-2 focus:ring-[#D9A441]/25'
                                }`}
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="vacancy-app-expected-ctc"
                                className={`block text-xs font-semibold mb-1.5 ${
                                  isEv
                                    ? 'text-[#17324D] dark:text-white'
                                    : isNight
                                      ? 'text-[#FFF8E8]'
                                      : 'text-[#2B271E]'
                                }`}
                              >
                                Expected CTC
                              </label>
                              <input
                                id="vacancy-app-expected-ctc"
                                type="text"
                                value={expectedCtc}
                                onChange={(e) => setExpectedCtc(e.target.value)}
                                placeholder="e.g., 6.0 LPA"
                                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm transition-colors focus:outline-none ${
                                  isEv
                                    ? 'border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#173B5E] text-[#17324D] dark:text-white placeholder:text-[#6A88A2] dark:placeholder:text-[#9BB6CE] focus:border-[#1677C8] dark:focus:border-[#36BCEB]'
                                    : isNight
                                      ? 'border-[#4A637B] bg-[#263B50] text-[#FFF8E8] placeholder:text-[#AFC0D0] focus:border-[#E8C77A] focus:ring-2 focus:ring-[#E8C77A]/20'
                                      : 'border-[#DFC896] bg-white text-[#2B271E] placeholder:text-[#7A6F5A] hover:border-[#C9A44E] focus:border-[#B8862D] focus:ring-2 focus:ring-[#D9A441]/25'
                                }`}
                              />
                            </div>
                          </div>
                        )}

                        <div>
                          <label
                            htmlFor="vacancy-app-letter"
                            className={`block text-xs font-semibold mb-1.5 ${
                              isEv
                                ? 'text-[#17324D] dark:text-white'
                                : isNight
                                  ? 'text-[#FFF8E8]'
                                  : 'text-[#2B271E]'
                            }`}
                          >
                            {vacancy.includeCtcFields
                              ? 'Comment / Suggestion'
                              : 'Cover Letter / Inquiry Message'}
                          </label>
                          <textarea
                            id="vacancy-app-letter"
                            rows={4}
                            value={letter}
                            onChange={(e) => setLetter(e.target.value)}
                            placeholder={`Introduce yourself and highlight relevant experience for ${vacancy.title}...`}
                            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm transition-colors focus:outline-none resize-y ${
                              isEv
                                ? 'border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#173B5E] text-[#17324D] dark:text-white placeholder:text-[#6A88A2] dark:placeholder:text-[#9BB6CE] hover:border-[#8DC4EC] dark:hover:border-[#36BCEB]/60 focus:border-[#1677C8] dark:focus:border-[#36BCEB] focus:ring-2 focus:ring-[#36BCEB]/20'
                                : isNight
                                  ? 'border-[#4A637B] bg-[#263B50] text-[#FFF8E8] placeholder:text-[#AFC0D0] focus:border-[#E8C77A] focus:ring-2 focus:ring-[#E8C77A]/20'
                                  : 'border-[#DFC896] bg-white text-[#2B271E] placeholder:text-[#7A6F5A] hover:border-[#C9A44E] focus:border-[#B8862D] focus:ring-2 focus:ring-[#D9A441]/25'
                            }`}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="vacancy-app-cv"
                            className={`block text-xs font-semibold mb-1.5 ${
                              isEv
                                ? 'text-[#17324D] dark:text-white'
                                : isNight
                                  ? 'text-[#FFF8E8]'
                                  : 'text-[#2B271E]'
                            }`}
                          >
                            Add CV &amp; Documents
                          </label>
                          <label
                            htmlFor="vacancy-app-cv"
                            className={
                              isEv
                                ? 'flex items-center justify-between gap-3 rounded-xl border border-dashed border-[#9AC7EB] dark:border-[#38638D] bg-[#F3FAFF] dark:bg-[#173B5E] px-4 py-3 text-sm cursor-pointer hover:border-[#1677C8] dark:hover:border-[#36BCEB] hover:bg-[#EAF6FF] dark:hover:bg-[#1D466E] transition-colors'
                                : isNight
                                  ? 'group/cv flex min-h-[46px] items-center justify-between gap-3 rounded-xl border border-dashed border-[#4A637B] bg-[#263B50] px-4 py-3 text-sm cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#E8C77A] hover:bg-[#2F4860] active:scale-[0.99]'
                                  : 'group/cv flex min-h-[46px] items-center justify-between gap-3 rounded-xl border border-dashed border-[#D8BF84] bg-[#FFF8E8] px-4 py-3 text-sm cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#B8862D] hover:bg-[#FFF2D4] active:scale-[0.99]'
                            }
                          >
                            <span
                              className={`flex items-center gap-2.5 min-w-0 truncate ${
                                isEv
                                  ? 'text-[#35526B] dark:text-[#D5E2EC]'
                                  : isNight
                                    ? 'text-[#DCE3EA]'
                                    : 'text-[#4A4234]'
                              }`}
                            >
                              {cvFile ? (
                                <>
                                  <FileCheck2 className="h-4 w-4 text-[#16A58A] shrink-0" />
                                  <span
                                    className={`truncate font-medium ${
                                      isEv
                                        ? 'text-[#17324D] dark:text-white'
                                        : isNight
                                          ? 'text-white'
                                          : 'text-[#2B271E]'
                                    }`}
                                  >
                                    {cvFile}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Upload
                                    className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover/cv:-translate-y-0.5 ${
                                      isEv
                                        ? 'text-[#1677C8] dark:text-[#36BCEB]'
                                        : 'text-[#B8862D] dark:text-[#E8C77A]'
                                    }`}
                                  />
                                  <span>Select CV / Resume (PDF, DOC, DOCX)</span>
                                </>
                              )}
                            </span>
                            <span
                              className={`text-xs font-semibold shrink-0 ${
                                isEv
                                  ? 'rounded-lg border border-[#CBE0F3] dark:border-[#36BCEB]/40 bg-white dark:bg-[#102A43] px-3 py-1 text-[#1677C8] dark:text-[#36BCEB]'
                                  : isNight
                                    ? 'rounded-lg border border-[#637487] bg-[#1E3145] px-3 py-1 text-[#F3D18B] transition-colors duration-200 group-hover/cv:border-[#E8C77A] group-hover/cv:bg-[#354F63]'
                                    : 'rounded-lg border border-[#DFC896] bg-white px-3 py-1 text-[#7A5212] transition-colors duration-200 group-hover/cv:border-[#B8862D] group-hover/cv:bg-[#FCE8BC]'
                              }`}
                            >
                              Browse
                            </span>
                          </label>
                          <input
                            id="vacancy-app-cv"
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) => setCvFile(e.target.files?.[0]?.name || '')}
                            className="sr-only"
                          />
                        </div>
                      </form>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <footer
              className={`shrink-0 border-t px-5 py-3.5 sm:px-8 sm:py-4 ${
                isEv
                  ? 'border-[#D3E7F7] dark:border-[#2C5378] bg-[#F3FAFF] dark:bg-[#13324F]'
                  : isNight
                    ? 'border-[#3D5770] bg-[#233548]'
                    : 'border-[#E9DFC9] bg-[#FFF8E8]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                {viewMode === 'details' ? (
                  <>
                    <p
                      className={`hidden sm:block text-xs ${
                        isEv
                          ? 'text-[#4B6B86] dark:text-[#AFC6DB]'
                          : isNight
                            ? 'text-[#C8D4E0]'
                            : 'text-[#6A5D46]'
                      }`}
                    >
                      Direct recruitment · {COMPANY_INFO.email}
                    </p>
                    <div className="flex items-center justify-end gap-3 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={onClose}
                        className={
                          isEv
                            ? 'inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#102A43] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#17324D] dark:text-white transition-colors hover:border-[#1677C8] dark:hover:border-[#36BCEB] cursor-pointer whitespace-nowrap'
                            : 'inline-flex min-h-[44px] items-center justify-center rounded-xl viya-solar-btn-subtle px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap'
                        }
                      >
                        <span>Close</span>
                      </button>
                      <button
                        type="button"
                        onClick={switchToApply}
                        className={`group/apply inline-flex items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap ${
                          isEv
                            ? 'min-h-[42px] bg-gradient-to-r from-[#1677C8] via-[#1784BD] to-[#16A58A] text-white shadow-[0_10px_24px_-8px_rgba(22,119,200,0.45)] hover:brightness-105'
                            : 'min-h-[44px] viya-btn-primary'
                        }`}
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/apply:translate-x-1" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={switchToDetails}
                      className={
                        isEv
                          ? 'inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1677C8] dark:text-[#36BCEB] hover:underline cursor-pointer whitespace-nowrap'
                          : 'group/back viya-solar-link inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8F641D] dark:text-[#F3D18B] hover:text-[#6D490F] dark:hover:text-[#FFF3D9] cursor-pointer whitespace-nowrap'
                      }
                    >
                      <ArrowLeft
                        className={`h-4 w-4 ${
                          isEv
                            ? ''
                            : 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/back:-translate-x-1'
                        }`}
                      />
                      <span>Back to Details</span>
                    </button>

                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={onClose}
                        className={
                          isEv
                            ? 'inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#CBE0F3] dark:border-[#2C5378] bg-white dark:bg-[#102A43] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#17324D] dark:text-white transition-colors hover:border-[#1677C8] dark:hover:border-[#36BCEB] cursor-pointer whitespace-nowrap'
                            : 'inline-flex min-h-[44px] items-center justify-center rounded-xl viya-solar-btn-subtle px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap'
                        }
                      >
                        <span>Close</span>
                      </button>
                      {!submitted && (
                        <button
                          type="submit"
                          form="vacancy-apply-form"
                          className={`group/send inline-flex items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap ${
                            isEv
                              ? 'min-h-[42px] bg-gradient-to-r from-[#1677C8] via-[#1784BD] to-[#16A58A] text-white shadow-[0_10px_24px_-8px_rgba(22,119,200,0.45)] hover:brightness-105'
                              : 'min-h-[44px] viya-btn-primary'
                          }`}
                        >
                          <Send
                            className={`h-4 w-4 ${
                              isEv
                                ? ''
                                : 'transition-transform duration-300 group-hover/send:translate-x-0.5 group-hover/send:-translate-y-0.5'
                            }`}
                          />
                          <span>Send Application</span>
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
