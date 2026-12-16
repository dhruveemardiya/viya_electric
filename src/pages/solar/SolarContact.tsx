import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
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

  const contactCards = [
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
      floatDuration: 4.2,
      floatDelay: 0,
    },
    {
      id: 'email',
      title: 'Email',
      value: COMPANY_INFO.email,
      detail: 'Official EV Enquiries & Support',
      actionLabel: 'Send an Email',
      icon: Mail,
      href: `mailto:${COMPANY_INFO.email}`,
      floatDuration: 4.6,
      floatDelay: 0.25,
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
      floatDuration: 4.0,
      floatDelay: 0.5,
    },
    {
      id: 'call',
      title: 'Call Us',
      value: COMPANY_INFO.evPhone,
      detail: 'Viya EV Solutions Desk',
      actionLabel: 'Call Now',
      icon: Phone,
      href: `tel:${COMPANY_INFO.evPhone.replace(/\s+/g, '')}`,
      floatDuration: 4.4,
      floatDelay: 0.75,
    },
    {
      id: 'message',
      title: 'Message Us',
      value: 'Direct EV Enquiry Form',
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
      floatDuration: 3.9,
      floatDelay: 1.0,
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

  return (
    <div className="viya-surface pt-16 md:pt-[72px] overflow-x-clip">
      <section className="relative pt-14 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 lg:pb-12 bg-gradient-to-b from-[#FFF3D9] via-[var(--viya-bg)] to-[var(--viya-bg)] dark:from-[#304B62] dark:via-[#263B50] dark:to-[#263B50]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(232,199,122,0.24),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(232,199,122,0.16),transparent_68%)]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.45, ease: VIYA_EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-sm font-semibold viya-primary-text">
              Viya EV Solutions · Ahmedabad Headquarters
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-5xl font-extrabold tracking-tight viya-heading">
              Contact Us
            </h1>
            <p className="mt-4 text-base sm:text-lg viya-body leading-relaxed">
              Reach out to our EV engineering, dealership, and Charge Point Operator advisory team for commercial, residential, or public charging infrastructure across India.
            </p>
          </motion.div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-5">
            {contactCards.map((card, idx) => {
              const IconComp = card.icon;
              const inner = (
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -6, rotateX: 3, rotateY: -2 }}
                  transition={{ duration: 0.22, ease: VIYA_EASE }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="group relative flex h-full w-full flex-col items-center rounded-2xl border border-[#E9DFC9] dark:border-[#637487] bg-gradient-to-b from-white to-[#FFFAF0] dark:from-[#435D70] dark:to-[#3B5569] px-5 py-6 text-center shadow-[0_12px_28px_-14px_rgba(180,140,68,0.20)] dark:shadow-[0_16px_34px_-14px_rgba(20,34,48,0.55)] hover:border-[#D9AD59] dark:hover:border-[#E8C77A] hover:shadow-[0_22px_40px_-14px_rgba(217,164,65,0.32)] dark:hover:shadow-[0_24px_44px_-14px_rgba(232,199,122,0.26)] transition-colors duration-200 overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8C77A]/80 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-[#E8C77A]/16 dark:bg-[#E8C77A]/18 blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: card.floatDuration,
                            delay: card.floatDelay,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                    className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D9A441] via-[#E8C77A] to-[#F3D18B] text-[#292A26] shadow-[0_12px_24px_-8px_rgba(217,164,65,0.45)] ring-4 ring-[#E8C77A]/20 dark:ring-[#E8C77A]/25 group-hover:scale-105 transition-transform duration-200"
                  >
                    <IconComp className="h-7 w-7 stroke-[2]" />
                  </motion.div>
                  <h2 className="text-base font-bold viya-heading">{card.title}</h2>
                  <p className="mt-1.5 text-xs sm:text-[13px] font-semibold viya-primary-text break-words leading-snug">
                    {card.value}
                  </p>
                  <p className="mt-1.5 text-xs viya-muted leading-relaxed flex-1">
                    {card.detail}
                  </p>
                  <span className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#FFF3D9] dark:bg-[#304B62] px-3.5 py-1.5 text-xs font-semibold text-[#8F641D] dark:text-[#E8C77A] border border-[#E8C77A]/55 dark:border-[#637487] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-gradient-to-r group-hover:from-[#F3D18B] group-hover:to-[#D9A441] group-hover:text-[#242119] group-hover:border-[#C99432] group-hover:shadow-[0_8px_18px_-6px_rgba(217,164,65,0.45)] group-active:scale-95 whitespace-nowrap">
                    <span>{card.actionLabel}</span>
                    {card.external ? (
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    )}
                  </span>
                </motion.div>
              );

              return (
                <motion.div
                  key={card.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.4,
                    delay: prefersReduced ? 0 : idx * 0.05,
                    ease: VIYA_EASE,
                  }}
                  style={{ perspective: 900 }}
                  className="h-full"
                >
                  {card.href ? (
                    <a
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noopener noreferrer' : undefined}
                      className="block h-full rounded-2xl focus-visible:outline-none"
                    >
                      {inner}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={card.onClick}
                      className="block h-full w-full rounded-2xl text-left cursor-pointer focus-visible:outline-none"
                    >
                      {inner}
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
        className="pt-2 pb-16 sm:pb-20 lg:pb-24 viya-surface scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReduced ? 0 : 0.5, ease: VIYA_EASE }}
            className="relative overflow-hidden rounded-3xl viya-card p-6 sm:p-10 lg:p-12"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#F3D18B]"
            />
            <div className="pb-6 border-b viya-border">
              <p className="text-xs font-semibold viya-primary-text">
                Direct EV Enquiry · {COMPANY_INFO.email}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold viya-heading tracking-tight">
                Send a Message
              </h2>
              <p className="mt-2 text-sm sm:text-base viya-muted leading-relaxed">
                Connect with Viya EV Solutions for EV chargers, dealerships, or charging station partnerships.
              </p>
            </div>

            {submittedData ? (
              <div className="mt-7 rounded-2xl border viya-border bg-[var(--viya-bg-secondary)] p-6 sm:p-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="h-6 w-6 text-[var(--viya-primary)] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base sm:text-lg font-bold viya-heading">
                      Enquiry Ready for Viya EV Solutions
                    </h3>
                    <p className="mt-1 text-sm viya-body leading-relaxed">
                      Thank you, <span className="font-semibold">{submittedData.name}</span>. Your
                      enquiry details have been validated and prepared below. Click below to open
                      it directly in your email client addressed to{' '}
                      <span className="font-semibold">{COMPANY_INFO.email}</span>, or call our
                      Ahmedabad office directly.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border viya-border bg-[var(--viya-card)] p-4 sm:p-5 text-xs sm:text-sm space-y-2 viya-body">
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

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl viya-btn-primary px-5 py-3 text-sm font-semibold whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                    <span>Send via Email ({COMPANY_INFO.email})</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="viya-solar-btn-subtle inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <span>Edit Enquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="solar-first-name"
                      className="block text-xs font-semibold viya-heading mb-2"
                    >
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      ref={firstNameInputRef}
                      id="solar-first-name"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (errors.firstName) {
                          setErrors((prev) => ({ ...prev, firstName: '' }));
                        }
                      }}
                      placeholder="Enter first name"
                      className="w-full rounded-xl border viya-border bg-[var(--viya-bg)] px-4 py-3 text-sm viya-heading placeholder:text-[var(--viya-muted)] transition-all duration-150 hover:border-[#D9AD59]/70 focus:border-[var(--viya-primary)] focus:ring-4 focus:ring-[#E8C77A]/25 dark:focus:ring-[#E8C77A]/25 focus:outline-none"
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
                      htmlFor="solar-last-name"
                      className="block text-xs font-semibold viya-heading mb-2"
                    >
                      Last Name
                    </label>
                    <input
                      id="solar-last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Enter last name"
                      className="w-full rounded-xl border viya-border bg-[var(--viya-bg)] px-4 py-3 text-sm viya-heading placeholder:text-[var(--viya-muted)] transition-all duration-150 hover:border-[#D9AD59]/70 focus:border-[var(--viya-primary)] focus:ring-4 focus:ring-[#E8C77A]/25 dark:focus:ring-[#E8C77A]/25 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="solar-email"
                      className="block text-xs font-semibold viya-heading mb-2"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="solar-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: '' }));
                        }
                      }}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border viya-border bg-[var(--viya-bg)] px-4 py-3 text-sm viya-heading placeholder:text-[var(--viya-muted)] transition-all duration-150 hover:border-[#D9AD59]/70 focus:border-[var(--viya-primary)] focus:ring-4 focus:ring-[#E8C77A]/25 dark:focus:ring-[#E8C77A]/25 focus:outline-none"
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
                      htmlFor="solar-phone"
                      className="block text-xs font-semibold viya-heading mb-2"
                    >
                      Phone
                    </label>
                    <input
                      id="solar-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: '' }));
                        }
                      }}
                      placeholder="+91 98200 00000"
                      className="w-full rounded-xl border viya-border bg-[var(--viya-bg)] px-4 py-3 text-sm viya-heading placeholder:text-[var(--viya-muted)] transition-all duration-150 hover:border-[#D9AD59]/70 focus:border-[var(--viya-primary)] focus:ring-4 focus:ring-[#E8C77A]/25 dark:focus:ring-[#E8C77A]/25 focus:outline-none"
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
                    htmlFor="solar-message"
                    className="block text-xs font-semibold viya-heading mb-2"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="solar-message"
                    rows={4}
                    maxLength={1000}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: '' }));
                      }
                    }}
                    placeholder="Write your enquiry regarding EV chargers, dealership, or charging station partnerships..."
                    className="w-full rounded-xl border viya-border bg-[var(--viya-bg)] px-4 py-3 text-sm viya-heading placeholder:text-[var(--viya-muted)] transition-all duration-150 hover:border-[#D9AD59]/70 focus:border-[var(--viya-primary)] focus:ring-4 focus:ring-[#E8C77A]/25 dark:focus:ring-[#E8C77A]/25 focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl viya-btn-primary px-7 py-3 text-sm font-bold cursor-pointer whitespace-nowrap"
                  >
                    <Send className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span>Make an Enquiry!</span>
                  </button>
                  <p className="text-xs viya-muted">{COMPANY_INFO.openHours}</p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
