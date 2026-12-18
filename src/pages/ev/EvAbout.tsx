import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Award, Eye, Plug, ShieldCheck, Target, Zap } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import {
  ClipReveal,
  DirectionalReveal,
  ImageMaskReveal,
  ParallaxFrame,
  TiltSurface,
  VIYA_EASE,
} from '../../components/MotionPrimitives';
import { EV_ABOUT_DATA } from '../../data/evData';

function CapabilityServiceIcon({ index }: { index: number }) {
  return (
    <div className="relative flex h-[74px] w-[74px] items-center justify-center rounded-full border-[1.75px] border-[#00B557] bg-white shadow-[0_10px_24px_-8px_rgba(0,181,87,0.42)] transition-transform duration-300 ease-out group-hover:scale-108 group-hover:-translate-y-1">
      {index === 0 && <Plug className="h-8 w-8 text-[#00B557] transition-transform duration-300 group-hover:scale-105" />}
      {index === 1 && (
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#00B557] transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        </svg>
      )}
      {index === 2 && (
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#00B557] transition-transform duration-300 group-hover:scale-105" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="7.5" r="4.25" />
          <path d="M4.5 19.75c0-3.73 3.36-6.25 7.5-6.25s7.5 2.52 7.5 6.25a1.25 1.25 0 0 1-1.25 1.25H5.75A1.25 1.25 0 0 1 4.5 19.75Z" />
        </svg>
      )}
      {index === 3 && <Award className="h-8 w-8 text-[#00B557] transition-transform duration-300 group-hover:scale-105" />}
    </div>
  );
}

function PillarOrbitIcon({ index, reducedMotion }: { index: number; reducedMotion: boolean }) {
  return (
    <div className="relative flex h-[84px] w-[84px] items-center justify-center">
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 92 92"
        animate={reducedMotion ? undefined : { rotate: index % 2 === 0 ? 360 : -360 }}
        transition={{ duration: 22 + index * 2, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="46"
          cy="46"
          r="43"
          fill="none"
          stroke={`url(#pillarOrbitGrad-${index})`}
          strokeWidth="1.5"
          strokeDasharray="6 7"
          className="opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        />
        <defs>
          <linearGradient id={`pillarOrbitGrad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00B557" />
            <stop offset="100%" stopColor="#3199D5" />
          </linearGradient>
        </defs>
      </motion.svg>
      <div className="relative z-10 flex h-[70px] w-[70px] items-center justify-center rounded-full border-[1.75px] border-[#00B557] bg-white shadow-[0_10px_24px_-8px_rgba(0,181,87,0.42)] transition-transform duration-300 ease-out group-hover:scale-108 group-hover:-translate-y-1">
        {index === 0 && (
          <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#00B557] transition-transform duration-300 group-hover:scale-105" fill="currentColor" aria-hidden="true">
            <path d="M12.67 3.28a1 1 0 0 0-1.34 0L2.5 11.2a.75.75 0 0 0 .5 1.3h1.75v7.25A1.25 1.25 0 0 0 6 21h4v-5.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75V21h4a1.25 1.25 0 0 0 1.25-1.25V12.5H21a.75.75 0 0 0 .5-1.3l-3.25-2.92V4.5a.75.75 0 0 0-.75-.75h-1.75a.75.75 0 0 0-.75.75v1.34l-2.33-2.56Z" />
          </svg>
        )}
        {index === 1 && (
          <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#00B557] transition-transform duration-300 group-hover:scale-105" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="7.5" r="4.25" />
            <path d="M4.5 19.75c0-3.73 3.36-6.25 7.5-6.25s7.5 2.52 7.5 6.25a1.25 1.25 0 0 1-1.25 1.25H5.75A1.25 1.25 0 0 1 4.5 19.75Z" />
          </svg>
        )}
        {index === 2 && <ShieldCheck className="h-9 w-9 text-[#00B557] transition-transform duration-300 group-hover:scale-105" />}
        {index === 3 && (
          <svg viewBox="0 0 1024 1024" className="h-9 w-9 text-[#00B557] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105" fill="currentColor" aria-hidden="true">
            <g transform="translate(-32, 928) scale(1, -1)">
              <path d="M544 896c-265.088 0-480-214.912-480-480s214.912-480 480-480 480 214.912 480 480-214.912 480-480 480zM894.016 640h-95.36c-18.56 58.368-44.032 109.504-74.752 150.528 69.632-33.6 128.576-85.888 170.112-150.528zM576 640v186.752c60.48-17.856 119.424-84.928 155.712-186.752h-155.712zM750.336 576c9.024-39.168 14.848-82.048 16.704-128h-191.040v128h174.336zM512 826.752v-186.752h-155.712c36.288 101.824 95.232 168.896 155.712 186.752zM512 576v-128h-191.040c1.856 45.952 7.68 88.832 16.704 128h174.336zM256.96 448h-127.36c3.456 44.992 13.76 88.128 30.464 128h112.64c-8.576-40.512-13.952-83.328-15.744-128zM256.96 384c1.792-44.672 7.168-87.488 15.744-128h-112.64c-16.704 39.872-27.008 83.008-30.464 128h127.36zM320.96 384h191.040v-128h-174.336c-9.024 39.168-14.848 82.048-16.704 128zM512 192v-186.752c-60.48 17.856-119.424 84.928-155.712 186.752h155.712zM576 5.248v186.752h155.712c-36.288-101.824-95.232-168.896-155.712-186.752zM576 256v128h191.040c-1.856-45.952-7.68-88.832-16.704-128h-174.336zM831.040 384h127.36c-3.456-44.992-13.76-88.128-30.464-128h-112.64c8.576 40.512 13.952 83.328 15.744 128zM831.040 448c-1.792 44.672-7.168 87.488-15.744 128h112.64c16.704-39.872 27.008-83.008 30.464-128h-127.36z" />
            </g>
          </svg>
        )}
        {index === 4 && (
          <svg viewBox="0 0 1024 1024" className="h-9 w-9 text-[#00B557] transition-transform duration-300 group-hover:scale-105" fill="currentColor" aria-hidden="true">
            <g transform="translate(-32, 960) scale(1, -1)">
              <path d="M960 960h-832c-35.328 0-64-28.672-64-64s28.672-64 64-64v-512c0-35.328 28.672-64 64-64h320v-99.904l-181.504-164.416c-13.056-11.84-14.080-32.064-2.176-45.184 11.968-13.056 32.192-14.080 45.184-2.176l138.496 125.44v-101.76c0-17.664 14.336-32 32-32s32 14.336 32 32v101.76l138.496-125.44c6.144-5.568 13.824-8.32 21.504-8.32 8.704 0 17.344 3.584 23.68 10.496 11.904 13.12 10.88 33.344-2.176 45.184l-181.504 164.416v99.904h320c35.328 0 64 28.672 64 64v512c35.328 0 64 28.672 64 64s-28.672 64-64 64z" />
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}

const PILLAR_OFFSETS = [
  { x: -26, y: 28, rotateX: 4, rotateY: -9, scale: 0.94 },
  { x: 0, y: 34, rotateX: 9, rotateY: 0, scale: 0.93 },
  { x: 26, y: 28, rotateX: 4, rotateY: 9, scale: 0.94 },
  { x: -22, y: 32, rotateX: 6, rotateY: -7, scale: 0.94 },
  { x: 22, y: 32, rotateX: 6, rotateY: 7, scale: 0.94 },
];

function StrategicPillarCard({
  index,
  title,
  description,
  reducedMotion,
  className = '',
}: {
  index: number;
  title: string;
  description: string;
  reducedMotion: boolean;
  canHoverTilt?: boolean;
  className?: string;
}) {
  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: VIYA_EASE }}
      className={`group relative flex h-full flex-col justify-between pt-6 pb-8 border-t border-[#CBE0F3] dark:border-[#34567A] ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <PillarOrbitIcon index={index} reducedMotion={reducedMotion} />
          <span className="font-mono-tech text-xs font-bold tracking-wider text-[#176EAD] dark:text-[#55B5F2] transition-colors duration-300 group-hover:text-[#00B557] dark:group-hover:text-[#4ADE80]">
            {String(index + 1).padStart(2, '0')} / 05
          </span>
        </div>
        <h3 className="mt-6 text-xl sm:text-[1.35rem] font-extrabold text-[#153A59] dark:text-[#F2F7FC] tracking-tight transition-colors duration-300 group-hover:text-[#176EAD] dark:group-hover:text-[#7AC7F8]">
          {title}
        </h3>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#405B73] dark:text-[#D6E4F2]">
          {description}
        </p>
      </div>

      <div
        aria-hidden="true"
        className="mt-6 h-[2px] w-16 overflow-hidden rounded-full bg-gradient-to-r from-[#00B557] via-[#3199D5] to-[#7DD3FC] transition-all duration-500 ease-out group-hover:w-full"
      />
    </motion.article>
  );
}

export function EvAbout() {
  const capRef = useRef<HTMLElement>(null);
  const visionRef = useRef<HTMLElement>(null);
  const reducedMotion = !!useReducedMotion();
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHoverTilt(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const { scrollYProgress: capProgress } = useScroll({
    target: capRef,
    offset: ['start end', 'end start'],
  });
  const capBgY = useTransform(capProgress, [0, 1], ['-6%', '6%']);

  const { scrollYProgress: visionProgress } = useScroll({
    target: visionRef,
    offset: ['start end', 'end start'],
  });
  const visionImgY = useTransform(visionProgress, [0, 1], ['-6%', '6%']);
  const visionIllusY = useTransform(visionProgress, [0, 1], [18, -18]);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section className="relative overflow-hidden bg-[#12263C] py-20 lg:py-24">
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? false : { scale: 1.09, opacity: 0.18 }}
          animate={{ scale: 1.02, opacity: 0.38 }}
          transition={{ duration: reducedMotion ? 0 : 1.35, ease: VIYA_EASE }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <SafeImage
            src="/assets/viya/viya-office-ahmedabad.jpg"
            alt="Viya Electric Corporate Office Ahmedabad"
            className="h-full w-full object-cover"
          />
        </motion.div>
        {!reducedMotion && (
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          >
            <defs>
              <linearGradient id="evAboutHeroBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#176EAD" stopOpacity="0" />
                <stop offset="50%" stopColor="#00A859" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#3BA3E8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M-60,250 C260,185 580,270 920,205 C1180,155 1340,210 1500,180"
              fill="none"
              stroke="url(#evAboutHeroBeam)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="190 1450"
              initial={{ strokeDashoffset: 1640 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            />
          </svg>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1E31]/92 via-[#122942]/82 to-[#0D1E31]/62" />
        <div className="relative z-10 viya-container">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="text-sm font-semibold text-sky-300"
          >
            About Viya EV Solutions
          </motion.p>
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
            className="mt-2.5 text-3xl sm:text-5xl font-extrabold text-white max-w-3xl leading-[1.12] tracking-tight"
          >
            {EV_ABOUT_DATA.heading}
          </motion.h1>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
            className="mt-5 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r from-[#3199D5] to-[#7DD3FC]"
          />
        </div>
      </section>

      <section className="py-16 lg:py-24 viya-surface">
        <div className="viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <DirectionalReveal direction="left" className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold viya-primary-text">Who We Are · Viya Group</p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-[2rem] font-extrabold viya-heading leading-tight tracking-tight">
                Accelerating India's Transition to Electric Mobility
              </h2>
              <div className="mt-5 space-y-4 text-base sm:text-[17px] leading-relaxed viya-body">
                {EV_ABOUT_DATA.introParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/ev/products/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg viya-btn-primary px-6 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Explore Our EV Chargers</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/ev/leadership/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg viya-btn-outline px-5 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Our Leadership</span>
                </Link>
              </div>
            </DirectionalReveal>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
                <ImageMaskReveal
                  direction="left"
                  delay={0.05}
                  className="group relative h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[360px] rounded-t-[84px] sm:rounded-t-[120px] rounded-b-[18px] overflow-hidden bg-[#12263C] shadow-lg"
                >
                  <ParallaxFrame offset={14} className="h-full w-full">
                    <SafeImage
                      src="/assets/viya/viya-office-ahmedabad.jpg"
                      alt="Viya Electric Office Ahmedabad"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </ParallaxFrame>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1E31]/90 via-[#0D1E31]/42 to-transparent p-5">
                    <p className="text-xs font-semibold text-sky-300">Corporate HQ</p>
                    <p className="text-sm font-bold text-white">Ahmedabad, Gujarat</p>
                  </div>
                </ImageMaskReveal>

                <ImageMaskReveal
                  direction="right"
                  delay={0.14}
                  className="group relative h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[360px] rounded-t-[84px] sm:rounded-t-[120px] rounded-b-[18px] overflow-hidden bg-[#12263C] shadow-lg sm:mt-8"
                >
                  <ParallaxFrame offset={14} className="h-full w-full">
                    <SafeImage
                      src="/assets/ev/ev-hero-banner.jpg"
                      alt="Electric Vehicle Fast Charging Infrastructure"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </ParallaxFrame>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1E31]/90 via-[#0D1E31]/42 to-transparent p-5">
                    <p className="text-xs font-semibold text-sky-300">Clean Mobility</p>
                    <p className="text-sm font-bold text-white">Nationwide EV Charging</p>
                  </div>
                </ImageMaskReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={capRef}
        aria-labelledby="ev-capabilities-heading"
        className="relative w-full overflow-hidden border-y border-[#2A537A]/50 py-20 lg:py-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={reducedMotion ? undefined : { y: capBgY }}
            className="h-[114%] w-full -mt-[7%] will-change-transform"
          >
            <SafeImage
              src="/assets/ev/ev-about-manufacturing-bg.jpg"
              alt="Viya Electric EV Facility and Corporate Lounge"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#133558]/72 via-[#175082]/52 to-[#0E2640]/80 dark:from-[#0C1D30]/84 dark:via-[#152D47]/72 dark:to-[#0A1829]/88" />
        </div>

        <div className="relative z-10 viya-container">
          <div className="mx-auto max-w-2xl text-center">
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: VIYA_EASE }}
              className="text-sm font-semibold text-sky-300"
            >
              Core EV Offerings
            </motion.p>
            <motion.h2
              id="ev-capabilities-heading"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
              className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
            >
              EV Charger Manufacturing &amp; Services
            </motion.h2>
            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
              className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#3199D5] to-[#7DD3FC]"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {EV_ABOUT_DATA.services.map((service, idx) => (
              <motion.article
                key={service.title}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: VIYA_EASE }}
                className="group flex items-start gap-5 pb-8 border-b border-white/20"
              >
                <div className="shrink-0">
                  <CapabilityServiceIcon index={idx} />
                </div>
                <div className="min-w-0">
                  <span className="font-mono-tech text-xs font-bold text-sky-300">
                    {String(idx + 1).padStart(2, '0')} · CAPABILITY
                  </span>
                  <h3 className="mt-1.5 text-xl font-extrabold text-white tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-sky-100/90">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={visionRef}
        aria-labelledby="ev-vision-heading"
        className="relative overflow-hidden py-20 lg:py-28 border-b border-[#CDE0F2] dark:border-[#2F5275] bg-gradient-to-b from-[#EDF6FD] via-[#F4F9FE] to-[#E5F0FA] dark:from-[#162E47] dark:via-[#1B3552] dark:to-[#152B43]"
      >
        <div className="relative z-10 viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, x: -24, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.78, delay: 0.1, ease: VIYA_EASE }}
              className="lg:col-span-5 relative"
            >
              <div className="group relative min-h-[320px] sm:min-h-[380px] lg:min-h-[480px] w-full overflow-hidden rounded-t-[130px] sm:rounded-t-[190px] rounded-b-[24px] bg-[#DCEBF8] dark:bg-[#162E47] shadow-xl">
                <motion.div
                  style={reducedMotion ? undefined : { y: visionImgY }}
                  className="h-[114%] w-full -mt-[7%] will-change-transform"
                >
                  <SafeImage
                    src="/assets/ev/ev-renewable-energy.jpg"
                    alt="Renewable Energy Powering India's Electric Mobility Future"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </motion.div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D2137]/92 via-[#0D2137]/50 to-transparent p-7">
                  <p className="text-xs font-semibold tracking-wider text-sky-300">
                    New Era of Sustainability
                  </p>
                  <p className="mt-1.5 text-xl font-extrabold text-white leading-snug">
                    Clean Energy &amp; Nationwide EV Mobility
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-10">
              <motion.article
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.68, delay: 0.08, ease: VIYA_EASE }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#176EAD] dark:text-[#55B5F2]">
                      01 · Our Direction
                    </p>
                    <h2
                      id="ev-vision-heading"
                      className="mt-1.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#153A59] dark:text-[#F2F7FC] leading-[1.08]"
                    >
                      {EV_ABOUT_DATA.visionHeading}
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#CDE0F2] dark:border-[#3D658C] text-[#176EAD] dark:text-[#55B5F2]">
                    <Eye className="h-5 w-5" />
                  </div>
                </div>
                <motion.div
                  aria-hidden="true"
                  initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.78, delay: 0.16, ease: VIYA_EASE }}
                  className="mt-5 h-[3px] w-24 origin-left rounded-full bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00B557]"
                />
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#2C4A66] dark:text-[#E2EEF9] font-medium">
                  {EV_ABOUT_DATA.visionText}
                </p>
              </motion.article>

              <div className="pt-8 border-t border-[#CBE0F3] dark:border-[#34567A] grid grid-cols-1 sm:grid-cols-2 gap-8">
                <motion.article
                  initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.6, delay: 0.12, ease: VIYA_EASE }}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#176EAD]/10 dark:bg-[#55B5F2]/15 text-[#176EAD] dark:text-[#55B5F2]">
                      <Zap className="h-4 w-4" />
                    </span>
                    <span className="font-mono-tech text-xs font-semibold text-[#176EAD] dark:text-[#55B5F2]">
                      02 · Commitment
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-[#153A59] dark:text-[#F2F7FC] tracking-tight">
                    {EV_ABOUT_DATA.chargingHeading}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#405B73] dark:text-[#D6E4F2]">
                    {EV_ABOUT_DATA.chargingText}
                  </p>
                </motion.article>

                <motion.article
                  initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.6, delay: 0.18, ease: VIYA_EASE }}
                  className="sm:border-l sm:border-[#CBE0F3] dark:sm:border-[#34567A] sm:pl-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00A859]/10 dark:bg-[#1FD17A]/15 text-[#00A859] dark:text-[#1FD17A]">
                      <Target className="h-4 w-4" />
                    </span>
                    <span className="font-mono-tech text-xs font-semibold text-[#00A859] dark:text-[#1FD17A]">
                      03 · Our Purpose
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg sm:text-xl font-extrabold tracking-[0.26em] text-[#153A59] dark:text-[#F2F7FC]">
                    {EV_ABOUT_DATA.aimHeading}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#405B73] dark:text-[#D6E4F2]">
                    {EV_ABOUT_DATA.aimText}
                  </p>
                </motion.article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 lg:py-28 viya-surface">
        <div className="relative z-10 viya-container">
          <div className="mx-auto max-w-2xl text-center">
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: VIYA_EASE }}
              className="text-sm font-semibold text-[#176EAD] dark:text-[#55B5F2]"
            >
              Strategic Roadmap
            </motion.p>
            <motion.h2
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: 'inset(0 0 28% 0)', y: 14 }
              }
              whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.05, ease: VIYA_EASE }}
              className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#153A59] dark:text-[#F2F7FC]"
            >
              Five Strategic Pillars of Viya EV
            </motion.h2>
            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.72, delay: 0.14, ease: VIYA_EASE }}
              className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00B557]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7">
            {EV_ABOUT_DATA.strategicPillars.map((pillar, idx) => (
              <StrategicPillarCard
                key={pillar.title}
                index={idx}
                title={pillar.title}
                description={pillar.description}
                reducedMotion={reducedMotion}
                canHoverTilt={canHoverTilt}
                className={
                  idx < 3
                    ? 'lg:col-span-2'
                    : idx === 4
                      ? 'md:col-span-2 lg:col-span-3'
                      : 'lg:col-span-3'
                }
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
