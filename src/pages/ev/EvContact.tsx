import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { VIYA_EASE } from '../../components/MotionPrimitives';
import { EvOpenEnquiryForm } from '../../components/ev/EvOpenSections';
import { COMPANY_INFO } from '../../data/siteData';

export function EvContact() {
  const reducedMotion = !!useReducedMotion();
  const formSectionRef = useRef<HTMLElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);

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
      detail: 'Official EV Enquiries & Support',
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
      value: COMPANY_INFO.evPhone,
      detail: 'Viya EV Solutions Desk',
      actionLabel: 'Call Now',
      icon: Phone,
      href: `tel:${COMPANY_INFO.evPhone.replace(/\s+/g, '')}`,
    },
    {
      id: 'message',
      title: 'Message Us',
      value: 'Direct EV Enquiry Form',
      detail: COMPANY_INFO.openHours,
      actionLabel: 'Write a Message',
      icon: MessageSquare,
      onClick: () => {
        if (formSectionRef.current) {
          formSectionRef.current.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          window.setTimeout(
            () => firstNameRef.current?.focus({ preventScroll: true }),
            reducedMotion ? 0 : 450
          );
        }
      },
    },
  ];

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px] overflow-x-clip">
      <section className="relative pt-14 sm:pt-16 lg:pt-20 pb-12 sm:pb-14 lg:pb-16 bg-gradient-to-b from-[#E6F4FE] via-[var(--viya-bg)] to-[var(--viya-bg)] dark:from-[#22415E] dark:via-[#1B344D] dark:to-[#1B344D] border-b viya-border">
        <div className="relative z-10 viya-container">
          <motion.div
            initial={!reducedMotion && { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: VIYA_EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-sm font-semibold viya-primary-text">
              Viya EV Solutions · Ahmedabad Headquarters
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-5xl font-extrabold tracking-tight viya-heading">
              Contact Us
            </h1>
            <p className="mt-4 text-base sm:text-lg viya-body leading-relaxed">
              Reach out to our EV engineering, dealership, and Charge Point Operator advisory team
              for commercial, residential, or public charging infrastructure across India.
            </p>
          </motion.div>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {contactItems.map((card, idx) => {
              const Icon = card.icon;
              const content = (
                <div className="group flex h-full w-full flex-col items-center text-center px-2 py-3 transition-transform duration-200 hover:-translate-y-1">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#0F5793] via-[#176EAD] to-[#00A859] text-white shadow-[0_10px_22px_-8px_rgba(0,168,89,0.45)] transition-transform duration-200 group-hover:scale-108">
                    <Icon className="h-6 w-6 stroke-[2]" />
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
                  initial={!reducedMotion && { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.45,
                    delay: reducedMotion ? 0 : idx * 0.06,
                    ease: VIYA_EASE,
                  }}
                  className={`h-full border-b sm:border-b lg:border-b-0 lg:border-r last:border-b-0 last:border-r-0 border-[#CBE0F3]/80 dark:border-[#34567A]/80 pb-4 lg:pb-0 lg:pr-4 last:pr-0 ${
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
        id="ev-enquiry-form"
        ref={formSectionRef}
        className="py-16 sm:py-20 lg:py-24 viya-surface scroll-mt-24"
      >
        <div className="viya-container">
          <EvOpenEnquiryForm
            heading="Send a Message"
            subheading="Connect with Viya EV Solutions for EV chargers, dealerships, or charging station partnerships."
            firstNameInputRef={firstNameRef}
          />
        </div>
      </section>
    </div>
  );
}
