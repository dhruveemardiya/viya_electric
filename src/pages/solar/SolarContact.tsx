import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/siteData';
import { VIYA_EASE } from '../../components/MotionPrimitives';

export function SolarContact() {
  const prefersReduced = !!useReducedMotion();
  const formSectionRef = useRef<HTMLElement>(null);
  const firstNameInputRef = useRef<HTMLInputElement>(null);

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
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    phone: string;
    message: string;
  } | null>(null);

  const contactItems = [
    {
      id: 'location',
      title: 'Location',
      value: '9th Floor, Shivoham Salister, Bodakdev',
      detail: 'Ahmedabad – 380054, Gujarat',
      actionLabel: 'Open in Maps',
      icon: MapPin,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        COMPANY_INFO.addressSingleLine
      )}`,
      external: true,
    },
    {
      id: 'email',
      title: 'Email',
      value: COMPANY_INFO.email,
      detail: 'Official Solar Enquiries & Support',
      actionLabel: 'Send an Email',
      icon: Mail,
      href: `mailto:${COMPANY_INFO.email}`,
    },
    {
      id: 'website',
      title: 'Website',
      value: COMPANY_INFO.website,
      detail: COMPANY_INFO.legalName,
      actionLabel: 'Visit Website',
      icon: Globe,
      href: `https://${COMPANY_INFO.website}`,
      external: true,
    },
    {
      id: 'call',
      title: 'Call Us',
      value: COMPANY_INFO.solarMobilePhone,
      detail: `Office: ${COMPANY_INFO.solarOfficePhone}`,
      actionLabel: 'Call Now',
      icon: Phone,
      href: `tel:${COMPANY_INFO.solarMobilePhone.replace(/\s+/g, '')}`,
    },
    {
      id: 'message',
      title: 'Message Us',
      value: 'Direct Solar Enquiry Form',
      detail: COMPANY_INFO.openHours,
      actionLabel: 'Write a Message',
      icon: MessageCircle,
      onClick: () => {
        if (formSectionRef.current) {
          formSectionRef.current.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start',
          });
          window.setTimeout(() => {
            firstNameInputRef.current?.focus({ preventScroll: true });
          }, prefersReduced ? 0 : 450);
        }
      },
    },
  ];

  const validate = () => {
    const next: {
      firstName?: string;
      email?: string;
      phone?: string;
      message?: string;
    } = {};
    if (!firstName.trim()) {
      next.firstName = 'Please enter your first name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!message.trim()) {
      next.message = 'Please enter your enquiry message.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData({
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
    setSubmittedData(null);
  };

  const mailtoHref = submittedData
    ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        `Viya Solar Solutions Enquiry from ${submittedData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nPhone: ${submittedData.phone || 'Not provided'}\n\nMessage:\n${submittedData.message}`
      )}`
    : `mailto:${COMPANY_INFO.email}`;

  const underlineFieldClass =
    'w-full border-0 border-b-2 border-[#E9DFC9] dark:border-[#637487] bg-transparent px-1 py-3 text-sm sm:text-base viya-heading placeholder:text-[var(--viya-muted)] transition-colors duration-200 focus:border-[#B8862D] dark:focus:border-[#E8C77A] focus:outline-none';

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px] overflow-x-clip">
      <section className="relative pt-14 sm:pt-16 lg:pt-20 pb-12 sm:pb-14 lg:pb-16 bg-gradient-to-b from-[#FFF3D9] via-[var(--viya-bg)] to-[var(--viya-bg)] dark:from-[#304B62] dark:via-[#263B50] dark:to-[#263B50] border-b viya-border">
        <div className="relative z-10 viya-container">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.45, ease: VIYA_EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center rounded-full border border-[#D9A441]/35 dark:border-[#E8C77A]/35 bg-[#FFFDF7]/85 dark:bg-[#263B50]/75 px-3.5 py-1 text-xs sm:text-sm font-semibold viya-primary-text shadow-xs">
              Viya Solar Solutions · Ahmedabad Headquarters
            </div>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight viya-heading">
              Contact Us
            </h1>
            <p className="mt-4 text-base sm:text-lg viya-body leading-relaxed">
              Reach out to our Solar EPC, residential rooftop (PM Surya Ghar), and utility
              ground-mount project advisory team across India.
            </p>
          </motion.div>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-5">
            {contactItems.map((card, idx) => {
              const IconComp = card.icon;
              const content = (
                <div className="group flex h-full w-full flex-col items-center text-center rounded-2xl border border-[#E9DFC9]/95 dark:border-[#637487] bg-[#FFFDF7]/92 dark:bg-[#304B62]/88 px-4 py-6 shadow-[0_14px_34px_-18px_rgba(184,134,45,0.18)] dark:shadow-[0_18px_40px_-18px_rgba(14,26,38,0.62)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#D9A441] dark:hover:border-[#E8C77A] hover:shadow-[0_22px_46px_-16px_rgba(184,134,45,0.26)]">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#D9A441] via-[#E8C77A] to-[#87976A] text-[#292A26] shadow-[0_10px_22px_-8px_rgba(217,164,65,0.45)] transition-transform duration-300 group-hover:scale-108">
                    <IconComp className="h-6 w-6 stroke-[2]" />
                  </div>
                  <h2 className="text-base font-bold viya-heading">{card.title}</h2>
                  <p className="mt-1.5 text-xs sm:text-[13px] font-semibold viya-primary-text break-words leading-snug">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs viya-muted leading-relaxed">{card.detail}</p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-semibold viya-heading group-hover:text-[var(--viya-primary)] transition-colors whitespace-nowrap">
                    <span>{card.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              );

              return (
                <motion.div
                  key={card.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.45,
                    delay: prefersReduced ? 0 : idx * 0.06,
                    ease: VIYA_EASE,
                  }}
                  className={`h-full ${
                    idx === contactItems.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  {card.href ? (
                    <a
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noopener noreferrer' : undefined}
                      aria-label={`${card.title}: ${card.value}`}
                      className="block h-full focus-visible:outline-none"
                    >
                      {content}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={card.onClick}
                      aria-label={`${card.title}: ${card.actionLabel}`}
                      className="block h-full w-full cursor-pointer focus-visible:outline-none"
                    >
                      {content}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="solar-enquiry-form"
        ref={formSectionRef}
        className="py-16 sm:py-20 lg:py-24 viya-surface scroll-mt-24"
      >
        <div className="viya-container">
          <div className="rounded-3xl border border-[#E9DFC9]/95 dark:border-[#637487] bg-gradient-to-br from-[#FFFDF7] via-[#FFF9EE] to-[#FFF4DC]/80 dark:from-[#304B62]/92 dark:via-[#2B4358]/92 dark:to-[#263B50]/92 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-24px_rgba(184,134,45,0.18)] dark:shadow-[0_26px_64px_-22px_rgba(14,26,38,0.68)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-wider uppercase viya-primary-text">
                  Direct Solar Enquiry · {COMPANY_INFO.email}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight viya-heading">
                  Send a Message
                </h2>
                <div
                  aria-hidden="true"
                  className="mt-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A]"
                />
                <p className="mt-4 text-sm sm:text-base leading-relaxed viya-body">
                  Connect with Viya Solar Solutions for residential rooftop solar under PM Surya Ghar,
                  commercial EPC, or utility-scale ground-mount partnerships.
                </p>
                <p className="mt-5 text-xs font-medium viya-muted">{COMPANY_INFO.openHours}</p>
              </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {submittedData ? (
                  <motion.div
                    key="solar-open-submitted"
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: VIYA_EASE }}
                    className="border-t-2 border-[#D9A441] pt-6 space-y-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2 className="h-6 w-6 text-[#B8862D] dark:text-[#E8C77A] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-lg font-bold viya-heading">
                          Enquiry Ready for Viya Solar Solutions
                        </h3>
                        <p className="mt-1 text-sm viya-body leading-relaxed">
                          Thank you, <span className="font-semibold">{submittedData.name}</span>.
                          Your enquiry details have been validated and prepared below. Click below
                          to open it directly in your email client addressed to{' '}
                          <span className="font-semibold">{COMPANY_INFO.email}</span>, or call our
                          Ahmedabad office directly.
                        </p>
                      </div>
                    </div>
                    <div className="border-l-2 border-[#D9A441] pl-4 py-1 text-sm space-y-1.5 viya-body">
                      <p>
                        <strong className="viya-heading">Email:</strong> {submittedData.email}
                      </p>
                      {submittedData.phone && (
                        <p>
                          <strong className="viya-heading">Phone:</strong> {submittedData.phone}
                        </p>
                      )}
                      <p>
                        <strong className="viya-heading">Message:</strong> {submittedData.message}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full viya-btn-primary px-6 py-3 text-sm font-semibold whitespace-nowrap"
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
                    key="solar-open-form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="solar-contact-first-name"
                          className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                        >
                          First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          ref={firstNameInputRef}
                          id="solar-contact-first-name"
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => {
                            setFirstName(e.target.value);
                            if (errors.firstName)
                              setErrors((prev) => ({ ...prev, firstName: '' }));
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
                          htmlFor="solar-contact-last-name"
                          className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                        >
                          Last Name
                        </label>
                        <input
                          id="solar-contact-last-name"
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Enter last name"
                          className={underlineFieldClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="solar-contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                        >
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="solar-contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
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
                          htmlFor="solar-contact-phone"
                          className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                        >
                          Phone
                        </label>
                        <input
                          id="solar-contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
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
                        htmlFor="solar-contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider viya-muted mb-1"
                      >
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="solar-contact-message"
                        rows={3}
                        maxLength={1000}
                        required
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                        }}
                        placeholder="Write your enquiry regarding solar rooftop, ground-mount EPC, or partnerships..."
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
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full viya-btn-primary px-7 py-3.5 text-sm font-semibold cursor-pointer whitespace-nowrap"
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
        </div>
      </section>
    </div>
  );
}
