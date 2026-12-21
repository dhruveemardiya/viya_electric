import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO, DivisionType } from '../data/siteData';
import { DirectionalReveal, VIYA_EASE } from './MotionPrimitives';

interface InquiryFormProps {
  division: DivisionType;
  compact?: boolean;
  heading?: string;
  hideContactInfo?: boolean;
}

export function InquiryForm({
  division,
  compact = false,
  heading = 'Send a Message',
  hideContactInfo = false,
}: InquiryFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    firstName?: string;
    email?: string;
    phone?: string;
    message?: string;
  }>({});
  const [submitted, setSubmitted] = useState<{
    name: string;
    email: string;
    phone: string;
    message: string;
  } | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = !!useReducedMotion();

  const maxMessageLen = division === 'solar' ? 180 : 1000;
  const showSolarSideCard = division === 'solar' && !hideContactInfo;
  const divisionName =
    division === 'ev'
      ? 'Viya EV Solutions'
      : division === 'solar'
        ? 'Viya Solar Solutions'
        : 'Viya Electric Private Limited';

  const accentBeamGradient =
    division === 'solar'
      ? 'from-[#D9A441] via-[#E8C77A] to-[#87976A]'
      : division === 'ev'
        ? 'from-[#04783B] via-[#00A651] to-[#76C822]'
        : 'from-[#1B314B] via-[#0D69AD] to-[#7A9B43]';

  const openSurfaceTint =
    division === 'solar'
      ? 'bg-gradient-to-br from-[#FFF9EE]/75 via-[#FFFAF0]/50 to-transparent dark:from-[#304B62]/55 dark:via-[#263B50]/35 dark:to-transparent'
      : division === 'ev'
        ? 'bg-gradient-to-br from-[#F4FBF6] via-[#EBF8EF] to-[#FFFFFF]'
        : 'bg-gradient-to-br from-[#F6FAF4] via-[#EFF7FC] to-[#FFFFFF]';

  const spotlightTint =
    division === 'solar'
      ? 'rgba(232, 199, 122, 0.14)'
      : division === 'portal'
        ? 'rgba(122, 155, 67, 0.13)'
        : 'rgba(0, 166, 81, 0.13)';

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || prefersReduced) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--inq-mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--inq-my', `${e.clientY - rect.top}px`);
  };

  const validate = () => {
    const next: typeof errors = {};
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
        `${divisionName} Enquiry from ${submitted.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submitted.name}\nEmail: ${submitted.email}\nPhone: ${submitted.phone || 'Not provided'}\n\nMessage:\n${submitted.message}`
      )}`
    : `mailto:${COMPANY_INFO.email}`;

  const contactItems = [
    { icon: MapPin, label: 'Address', value: COMPANY_INFO.addressSingleLine },
    {
      icon: Phone,
      label: 'Phone',
      value: `${COMPANY_INFO.solarOfficePhone} / ${COMPANY_INFO.solarMobilePhone}`,
      href: `tel:${COMPANY_INFO.solarOfficePhone.replace(/\s+/g, '')}`,
    },
    {
      icon: Mail,
      label: 'Email',
      value: COMPANY_INFO.email,
      href: `mailto:${COMPANY_INFO.email}`,
    },
  ];

  const focusRingClass =
    division === 'solar'
      ? 'focus:border-[#B8862D] dark:focus:border-[#E8C77A] focus:bg-[#FFF9EE]/90 dark:focus:bg-[#354F63]/75'
      : division === 'ev'
        ? 'focus:border-[#00A651] focus:bg-white'
        : 'focus:border-[#7A9B43] focus:bg-white';

  const inputBaseClass =
    division === 'portal'
      ? 'w-full rounded-t-2xl border-0 border-b-2 bg-[#F5F9F6] px-4 py-3.5 text-sm sm:text-[15px] viya-heading placeholder:text-[var(--viya-muted)] transition-all duration-200 focus:outline-none'
      : division === 'ev'
        ? 'w-full rounded-t-2xl border-0 border-b-2 bg-[#ECF8F0] px-4 py-3.5 text-sm sm:text-[15px] viya-heading placeholder:text-[var(--viya-muted)] transition-all duration-200 focus:outline-none'
        : 'w-full rounded-t-2xl border-0 border-b-2 bg-[var(--viya-bg-secondary)]/60 dark:bg-white/[0.04] px-4 py-3.5 text-sm sm:text-[15px] viya-heading placeholder:text-[var(--viya-muted)] transition-all duration-200 focus:outline-none';

  return (
    <div
      className={
        showSolarSideCard
          ? `grid grid-cols-1 lg:grid-cols-12 gap-8 ${compact ? '' : 'items-stretch'}`
          : 'w-full'
      }
    >
      <DirectionalReveal
        direction={showSolarSideCard ? 'left' : 'up'}
        className={showSolarSideCard ? 'lg:col-span-7' : 'w-full'}
      >
        <div
          ref={cardRef}
          onMouseMove={handleCardPointerMove}
          className={`group/form relative h-full overflow-hidden rounded-tl-[28px] sm:rounded-tl-[48px] rounded-br-[28px] sm:rounded-br-[48px] rounded-tr-[14px] sm:rounded-tr-[18px] rounded-bl-[14px] sm:rounded-bl-[18px] ${openSurfaceTint} px-4 py-6 sm:px-9 sm:py-9 lg:px-11 lg:py-10`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/form:opacity-100"
            style={{
              background: `radial-gradient(420px circle at var(--inq-mx, 50%) var(--inq-my, 20%), ${spotlightTint}, transparent 72%)`,
            }}
          />

          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: VIYA_EASE }}
            className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r ${accentBeamGradient}`}
          />

          <div className="relative z-10">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight viya-heading">
                  {heading}
                </h3>
                <p className="mt-1.5 text-sm viya-muted max-w-2xl">
                  {division === 'solar'
                    ? 'We are eager to assist you at any time. Share your project or solar rooftop requirements below.'
                    : division === 'portal'
                      ? 'Connect with Viya Electric Private Limited for EV charging infrastructure, rooftop or utility solar projects, dealerships, or corporate partnerships.'
                      : 'Connect with Viya EV Solutions for EV chargers, dealerships, or charging station partnerships.'}
                </p>
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: VIYA_EASE }}
                className="mt-6 rounded-xl border viya-border bg-[var(--viya-bg-secondary)] p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[var(--viya-primary)] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-base font-bold viya-heading">
                      Enquiry Ready for {divisionName}
                    </h4>
                    <p className="mt-1 text-sm viya-body">
                      Thank you, <span className="font-semibold">{submitted.name}</span>. Your
                      enquiry details have been validated and prepared below. Click below to open
                      it directly in your email client addressed to{' '}
                      <span className="font-semibold">{COMPANY_INFO.email}</span>, or call our
                      Ahmedabad office directly.
                    </p>
                  </div>
                </div>
                <div className="rounded-lg border viya-border bg-[var(--viya-card)] p-4 text-xs sm:text-sm space-y-1.5 viya-body">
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
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className={
                      division === 'solar'
                        ? 'group/mail inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg viya-btn-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap'
                        : 'inline-flex items-center gap-2 rounded-lg viya-btn-primary px-5 py-2.5 text-sm font-semibold'
                    }
                  >
                    <Mail
                      className={`h-4 w-4 ${
                        division === 'solar'
                          ? 'transition-transform duration-300 group-hover/mail:translate-x-0.5'
                          : ''
                      }`}
                    />
                    <span>Send via Email ({COMPANY_INFO.email})</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className={
                      division === 'solar'
                        ? 'inline-flex min-h-[44px] items-center justify-center rounded-lg viya-solar-btn-subtle px-4 py-2.5 text-sm font-semibold cursor-pointer whitespace-nowrap'
                        : 'rounded-lg border viya-border px-4 py-2.5 text-sm font-semibold viya-heading hover:border-[var(--viya-primary)] cursor-pointer transition-colors'
                    }
                  >
                    <span>Edit Enquiry</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${showSolarSideCard ? '' : 'lg:grid-cols-4'}`}
                >
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.42, delay: 0.04, ease: VIYA_EASE }}
                  >
                    <label
                      htmlFor={`first-name-${division}`}
                      className="block text-xs font-semibold viya-heading mb-1.5"
                    >
                      First Name <span className="text-rose-500 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id={`first-name-${division}`}
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (errors.firstName) setErrors((p) => ({ ...p, firstName: undefined }));
                      }}
                      placeholder="Enter first name"
                      className={`${inputBaseClass} ${
                        errors.firstName
                          ? 'border-rose-500/80 dark:border-rose-400/75'
                          : 'viya-border'
                      } ${focusRingClass}`}
                    />
                    <AnimatePresence>
                      {errors.firstName && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-300"
                        >
                          {errors.firstName}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.42, delay: 0.08, ease: VIYA_EASE }}
                  >
                    <label
                      htmlFor={`last-name-${division}`}
                      className="block text-xs font-semibold viya-heading mb-1.5"
                    >
                      Last Name
                    </label>
                    <input
                      id={`last-name-${division}`}
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Enter last name"
                      className={`${inputBaseClass} viya-border ${focusRingClass}`}
                    />
                  </motion.div>

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.42, delay: 0.12, ease: VIYA_EASE }}
                  >
                    <label
                      htmlFor={`email-${division}`}
                      className="block text-xs font-semibold viya-heading mb-1.5"
                    >
                      Email Address <span className="text-rose-500 dark:text-rose-400">*</span>
                    </label>
                    <input
                      id={`email-${division}`}
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="name@company.com"
                      className={`${inputBaseClass} ${
                        errors.email
                          ? 'border-rose-500/80 dark:border-rose-400/75'
                          : 'viya-border'
                      } ${focusRingClass}`}
                    />
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-300"
                        >
                          {errors.email}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.42, delay: 0.16, ease: VIYA_EASE }}
                  >
                    <label
                      htmlFor={`phone-${division}`}
                      className="block text-xs font-semibold viya-heading mb-1.5"
                    >
                      {division === 'solar' ? 'Phone Number' : 'Phone'}
                    </label>
                    <input
                      id={`phone-${division}`}
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+91 98200 00000"
                      className={`${inputBaseClass} ${
                        errors.phone
                          ? 'border-rose-500/80 dark:border-rose-400/75'
                          : 'viya-border'
                      } ${focusRingClass}`}
                    />
                    <AnimatePresence>
                      {errors.phone && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-300"
                        >
                          {errors.phone}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: 0.2, ease: VIYA_EASE }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor={`message-${division}`}
                      className="block text-xs font-semibold viya-heading"
                    >
                      Message <span className="text-rose-500 dark:text-rose-400">*</span>
                    </label>
                    {division === 'solar' && (
                      <span className="font-mono-tech text-xs viya-muted">
                        {message.length} / {maxMessageLen}
                      </span>
                    )}
                  </div>
                  <textarea
                    id={`message-${division}`}
                    rows={showSolarSideCard ? 4 : 3}
                    maxLength={maxMessageLen}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder="Write your enquiry regarding EV chargers, solar projects, or partnership..."
                    className={`${inputBaseClass} resize-y ${
                      errors.message
                        ? 'border-rose-500/80 dark:border-rose-400/75'
                        : 'viya-border'
                    } ${focusRingClass}`}
                  />
                  <AnimatePresence>
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-300"
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
                  <button
                    type="submit"
                    className={`group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full viya-btn-primary px-8 py-3.5 text-sm font-bold cursor-pointer whitespace-nowrap self-start ${
                      division === 'solar' ? 'min-h-[46px]' : ''
                    }`}
                  >
                    {division !== 'solar' && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
                      />
                    )}
                    <Send className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    <span className="relative">Make an Enquiry!</span>
                  </button>

                  {!showSolarSideCard && (
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm viya-muted">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className={
                          division === 'solar'
                            ? 'group/link viya-solar-link inline-flex items-center gap-1.5 font-semibold text-[#7A5212] dark:text-[#F3D18B] hover:text-[#242119] dark:hover:text-[#FFF8E8] break-all sm:break-normal'
                            : 'inline-flex items-center gap-1.5 font-medium transition-colors duration-200 hover:text-[var(--viya-primary)] break-all sm:break-normal'
                        }
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--viya-primary)] transition-transform duration-200 group-hover/link:scale-110" aria-hidden="true" />
                        <span>{COMPANY_INFO.email}</span>
                      </a>
                      <span aria-hidden="true" className="hidden sm:inline opacity-40">
                        ·
                      </span>
                      <a
                        href={`tel:${COMPANY_INFO.solarOfficePhone.replace(/\s+/g, '')}`}
                        className={
                          division === 'solar'
                            ? 'group/link viya-solar-link inline-flex items-center gap-1.5 font-semibold text-[#7A5212] dark:text-[#F3D18B] hover:text-[#242119] dark:hover:text-[#FFF8E8]'
                            : 'inline-flex items-center gap-1.5 font-medium transition-colors duration-200 hover:text-[var(--viya-primary)]'
                        }
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--viya-primary)] transition-transform duration-200 group-hover/link:scale-110" aria-hidden="true" />
                        <span>{COMPANY_INFO.solarOfficePhone}</span>
                      </a>
                    </div>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </DirectionalReveal>

      {showSolarSideCard && (
        <DirectionalReveal direction="right" className="lg:col-span-5">
          <div className="viya-card relative overflow-hidden rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between bg-gradient-to-br from-[var(--viya-card)] to-[var(--viya-bg-secondary)]">
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.1, ease: VIYA_EASE }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#F3D18B]"
            />
            <div>
              <h3 className="font-display text-2xl font-extrabold viya-heading">
                Let's connect with us
              </h3>
              <p className="mt-2 text-sm viya-muted">
                We are eager to assist you at any time at our Ahmedabad headquarters.
              </p>
              <div className="mt-6 space-y-5">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="group/item flex items-start gap-3.5 pb-4 border-b last:border-b-0 viya-border transition-transform duration-200 hover:translate-x-1"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--viya-bg-section)] text-[var(--viya-primary)] transition-transform duration-200 group-hover/item:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold viya-muted">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 viya-solar-link text-sm font-semibold viya-heading hover:text-[#8F641D] dark:hover:text-[#F3D18B] break-words"
                          >
                            <span>{item.value}</span>
                          </a>
                        ) : (
                          <p className="mt-0.5 text-sm font-medium viya-body leading-relaxed">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="mt-6 pt-5 border-t viya-border text-xs viya-muted">
              {COMPANY_INFO.legalName} · {COMPANY_INFO.tagline}
            </div>
          </div>
        </DirectionalReveal>
      )}
    </div>
  );
}
