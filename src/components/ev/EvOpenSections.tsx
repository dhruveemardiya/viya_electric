import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { EV_STATS } from '../../data/evData';
import { COMPANY_INFO } from '../../data/siteData';
import { VIYA_EASE } from '../MotionPrimitives';

const METRIC_RING_PALETTES = [
  { start: '#176EAD', end: '#3199D5' },
  { start: '#00A859', end: '#4ADE80' },
  { start: '#0EA5E9', end: '#38BDF8' },
  { start: '#0F5793', end: '#00A859' },
];

const RING_SIZE = 152;
const RING_CENTER = RING_SIZE / 2;
const RING_RADIUS = 58;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function OpenAnimatedCounter({
  value,
  active,
  delayMs,
  reducedMotion,
}: {
  value: number;
  active: boolean;
  delayMs: number;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const timeout = window.setTimeout(() => {
      const start = performance.now();
      const durationMs = 1550;
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        const eased =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        if (progress >= 1) {
          setDisplay(value);
        } else {
          setDisplay(Math.round(eased * value));
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [active, value, delayMs, reducedMotion]);

  return <span className="font-mono-tech tabular-nums">{display.toLocaleString('en-US')}</span>;
}

export function EvOpenMetricsStrip({ idPrefix = 'ev-open' }: { idPrefix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reducedMotion = !!useReducedMotion();
  const fillRatios = [0.78, 0.68, 0.92, 0.82];

  return (
    <div ref={ref} className="w-full">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00A859] dark:text-[#1FD17A]">
          Network Footprint
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#153A59] dark:text-[#F2F7FC]">
          Diving into the Numbers
        </h2>
        <div
          aria-hidden="true"
          className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00A859]"
        />
      </div>

      <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 min-[375px]:gap-6 sm:gap-8 lg:gap-10">
        {EV_STATS.map((stat, idx) => {
          const palette = METRIC_RING_PALETTES[idx % METRIC_RING_PALETTES.length];
          const ratio = fillRatios[idx % fillRatios.length];
          const targetOffset = RING_CIRCUMFERENCE * (1 - ratio);
          const gradId = `${idPrefix}-ring-${idx}`;

          return (
            <motion.div
              key={stat.label}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, delay: idx * 0.09, ease: VIYA_EASE }}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative flex h-[126px] w-[126px] min-[375px]:h-[144px] min-[375px]:w-[144px] sm:h-[152px] sm:w-[152px] items-center justify-center transition-transform duration-300 group-hover:scale-[1.04]">
                <svg
                  viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
                  aria-hidden="true"
                  className="h-full w-full overflow-visible"
                >
                  <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={palette.start} />
                      <stop offset="100%" stopColor={palette.end} />
                    </linearGradient>
                  </defs>
                  <circle
                    cx={RING_CENTER}
                    cy={RING_CENTER}
                    r={RING_RADIUS}
                    fill="none"
                    className="stroke-[#D5E7F6] dark:stroke-[#2D4F72]"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx={RING_CENTER}
                    cy={RING_CENTER}
                    r={RING_RADIUS}
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    initial={{ strokeDashoffset: reducedMotion ? targetOffset : RING_CIRCUMFERENCE }}
                    animate={inView ? { strokeDashoffset: targetOffset } : undefined}
                    transition={{
                      duration: reducedMotion ? 0 : 1.5,
                      delay: reducedMotion ? 0 : idx * 0.1 + 0.08,
                      ease: VIYA_EASE,
                    }}
                    transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}
                  />
                </svg>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl sm:text-[1.85rem] font-extrabold tracking-tight text-[#12304D] dark:text-[#F2F7FC]">
                    <OpenAnimatedCounter
                      value={stat.value}
                      active={inView}
                      delayMs={idx * 100}
                      reducedMotion={reducedMotion}
                    />
                  </span>
                </div>
              </div>

              <div className="mt-4 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#176EAD] to-[#00A859] opacity-55 transition-all duration-300 group-hover:w-16 group-hover:opacity-100" />
              <p className="mt-3 text-sm sm:text-base font-semibold text-[#1E3B58] dark:text-[#DCEAF7]">
                {stat.label}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function EvOpenEnquiryForm({
  heading = 'Send a Message',
  subheading = 'Connect with Viya EV Solutions for EV chargers, dealerships, or charging station partnerships.',
  firstNameInputRef,
}: {
  heading?: string;
  subheading?: string;
  firstNameInputRef?: React.RefObject<HTMLInputElement | null>;
}) {
  const reducedMotion = !!useReducedMotion();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    phone: string;
    message: string;
  } | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!firstName.trim()) next.firstName = 'Please enter your first name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!message.trim()) next.message = 'Please enter your enquiry message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({
      name: `${firstName.trim()} ${lastName.trim()}`.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
    });
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmitted(null);
  };

  const mailtoHref = submitted
    ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        `Viya EV Solutions Enquiry from ${submitted.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submitted.name}\nEmail: ${submitted.email}\nPhone: ${
          submitted.phone || 'Not provided'
        }\n\nMessage:\n${submitted.message}`
      )}`
    : `mailto:${COMPANY_INFO.email}`;

  const underlineFieldClass =
    'w-full border-0 border-b-2 border-[#C7E3DE] dark:border-[#4A6D8C] bg-transparent px-1 py-3 text-sm sm:text-base viya-heading placeholder:text-[var(--viya-muted)] transition-colors duration-200 focus:border-[#00A859] dark:focus:border-[#1FD17A] focus:outline-none';

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#00A859] dark:text-[#1FD17A]">
            Direct EV Enquiry · {COMPANY_INFO.email}
          </p>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight viya-heading">
            {heading}
          </h3>
          <div
            aria-hidden="true"
            className="mt-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#0F5793] via-[#176EAD] to-[#00A859]"
          />
          <p className="mt-4 text-sm sm:text-base leading-relaxed viya-body">{subheading}</p>
          <p className="mt-5 text-xs font-medium viya-muted">{COMPANY_INFO.openHours}</p>
        </div>

        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="ev-open-submitted"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: VIYA_EASE }}
                className="border-t-2 border-[#00A859] pt-6 space-y-5"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="h-6 w-6 text-[#00A859] dark:text-[#1FD17A] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-lg font-bold viya-heading">
                      Enquiry Ready for Viya EV Solutions
                    </h4>
                    <p className="mt-1 text-sm viya-body leading-relaxed">
                      Thank you, <span className="font-semibold">{submitted.name}</span>. Your
                      enquiry details have been validated and prepared below. Click below to open
                      it directly in your email client addressed to{' '}
                      <span className="font-semibold">{COMPANY_INFO.email}</span>, or call our
                      Ahmedabad office directly.
                    </p>
                  </div>
                </div>
                <div className="border-l-2 border-[#3199D5] pl-4 py-1 text-sm space-y-1.5 viya-body">
                  <p>
                    <strong className="viya-heading">Email:</strong> {submitted.email}
                  </p>
                  {submitted.phone && (
                    <p>
                      <strong className="viya-heading">Phone:</strong> {submitted.phone}
                    </p>
                  )}
                  <p>
                    <strong className="viya-heading">Message:</strong> {submitted.message}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full viya-btn-primary px-6 py-3 text-sm font-semibold whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send via Email ({COMPANY_INFO.email})</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-sm font-semibold viya-heading hover:text-[var(--viya-primary)] underline underline-offset-4 cursor-pointer"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="ev-open-form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="ev-open-first-name"
                      className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                    >
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      ref={firstNameInputRef}
                      id="ev-open-first-name"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (errors.firstName) setErrors((p) => ({ ...p, firstName: '' }));
                      }}
                      placeholder="Enter first name"
                      className={underlineFieldClass}
                    />
                    {errors.firstName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.firstName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ev-open-last-name"
                      className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                    >
                      Last Name
                    </label>
                    <input
                      id="ev-open-last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Enter last name"
                      className={underlineFieldClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ev-open-email"
                      className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="ev-open-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder="name@company.com"
                      className={underlineFieldClass}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ev-open-phone"
                      className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                    >
                      Phone
                    </label>
                    <input
                      id="ev-open-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                      }}
                      placeholder="+91 98200 00000"
                      className={underlineFieldClass}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ev-open-message"
                    className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="ev-open-message"
                    rows={3}
                    maxLength={1000}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                    }}
                    placeholder="Write your enquiry regarding EV chargers, dealership, or charging station partnerships..."
                    className={`${underlineFieldClass} resize-y`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full viya-btn-primary px-7 py-3.5 text-sm font-semibold cursor-pointer whitespace-nowrap shadow-md shadow-[#176EAD]/20"
                  >
                    <Send className="h-4 w-4" />
                    <span>Make an Enquiry!</span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
