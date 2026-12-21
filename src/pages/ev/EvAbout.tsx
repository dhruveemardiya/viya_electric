import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Award, Eye, Plug, Target, Zap } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { useTheme } from '../../context/ThemeContext';
import {
  ClipReveal,
  DirectionalReveal,
  ImageMaskReveal,
  ParallaxFrame,
  TiltSurface,
  VIYA_EASE,
} from '../../components/MotionPrimitives';
import { EV_ABOUT_DATA } from '../../data/evData';
import pillarInnovationImg from '../../assets/images/ev_hero_smart_garage_charger_1797244504920.webp';
import pillarInnovationSmImg from '../../assets/images/ev_hero_smart_garage_charger_1797244504920-sm.webp';
import pillarPartnershipImg from '../../assets/images/ev_ecosystem_distributor_1797419499881.webp';
import pillarPartnershipSmImg from '../../assets/images/ev_ecosystem_distributor_1797419499881-sm.webp';
import pillarInsightsImg from '../../assets/images/ev_highlight_hardware_1797419502264.webp';
import pillarGlobalImg from '../../assets/images/ev_ecosystem_stations_1797419500942.webp';
import pillarGlobalSmImg from '../../assets/images/ev_ecosystem_stations_1797419500942-sm.webp';
import pillarImprovementImg from '../../assets/images/ev_highlight_certified_1797419502005.webp';

const PILLAR_MEDIA = [
  {
    src: pillarInnovationImg,
    srcSet: `${pillarInnovationSmImg} 768w, ${pillarInnovationImg} 1376w`,
    alt: 'Electric vehicle connected to smart EV charging hardware for technological innovation',
  },
  {
    src: pillarPartnershipImg,
    srcSet: `${pillarPartnershipSmImg} 560w, ${pillarPartnershipImg} 960w`,
    alt: 'Modern EV charging partner dealership and stakeholder infrastructure hub',
  },
  {
    src: pillarInsightsImg,
    alt: 'Smart EV power control module, charging connector, and thermal hardware for data-driven performance',
  },
  {
    src: pillarGlobalImg,
    srcSet: `${pillarGlobalSmImg} 560w, ${pillarGlobalImg} 960w`,
    alt: 'Multi-bay highway EV charging network supporting global infrastructure expansion',
  },
  {
    src: pillarImprovementImg,
    alt: 'Certified Viya EV charger lineup showcasing continuous engineering quality improvement',
  },
];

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
  className?: string;
}) {
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const isImageInView = useInView(imageFrameRef, { once: true, amount: 0.12 });
  const media = PILLAR_MEDIA[index] ?? PILLAR_MEDIA[0];

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: VIYA_EASE }}
      className={`group relative flex flex-col items-center text-center rounded-2xl border border-[#CBE0F3]/85 dark:border-[#34567A] bg-[var(--viya-card)]/90 p-5 sm:p-6 shadow-[0_12px_30px_-14px_rgba(15,87,147,0.16)] transition-colors duration-300 hover:border-[#176EAD]/55 dark:hover:border-[#55B5F2]/60 ${className}`}
    >
      <div
        ref={imageFrameRef}
        className="relative mx-auto w-[124px] h-[80px] sm:w-[132px] sm:h-[84px] shrink-0 overflow-hidden rounded-lg border border-[#CBE0F3]/85 dark:border-[#34567A] bg-[#10263D] shadow-sm"
      >
        {reducedMotion ? (
          <div className="h-full w-full">
            <SafeImage
              src={media.src}
              srcSet={media.srcSet}
              sizes="132px"
              alt={media.alt}
              fallbackLabel={title}
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isImageInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.52, delay: index * 0.08 + 0.04, ease: VIYA_EASE }}
            className="h-full w-full will-change-[transform,opacity]"
          >
            <SafeImage
              src={media.src}
              srcSet={media.srcSet}
              sizes="132px"
              alt={media.alt}
              fallbackLabel={title}
              loading="eager"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col items-center">
        <h3 className="text-xl sm:text-[1.35rem] font-extrabold text-[#153A59] dark:text-[#F2F7FC] tracking-tight transition-colors duration-300 group-hover:text-[#176EAD] dark:group-hover:text-[#7AC7F8]">
          {title}
        </h3>

        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#405B73] dark:text-[#D6E4F2]">
          {description}
        </p>

        <div
          aria-hidden="true"
          className="mt-auto pt-5 w-full flex justify-center"
        >
          <div className="h-[2px] w-16 overflow-hidden rounded-full bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00A859] transition-all duration-500 ease-out group-hover:w-full" />
        </div>
      </div>
    </motion.article>
  );
}

export function EvAbout() {
  const capRef = useRef<HTMLElement>(null);
  const visionMediaRef = useRef<HTMLDivElement>(null);
  const visionZoomCleanupRef = useRef<ReturnType<typeof animate> | null>(null);
  const reducedMotion = !!useReducedMotion();
  const { isNight } = useTheme();

  useEffect(() => {
    return () => {
      visionZoomCleanupRef.current?.stop();
    };
  }, []);

  const handleVisionImageClick = () => {
    if (reducedMotion || !visionMediaRef.current) return;
    visionZoomCleanupRef.current?.stop();
    visionZoomCleanupRef.current = animate(
      visionMediaRef.current,
      { scale: [1.08, 1] },
      { duration: 0.72, ease: VIYA_EASE }
    );
  };

  const { scrollYProgress: capProgress } = useScroll({
    target: capRef,
    offset: ['start end', 'end start'],
  });
  const capBgY = useTransform(capProgress, [0, 1], ['-6%', '6%']);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section
        className={`relative overflow-hidden border-b py-20 lg:py-24 transition-colors duration-300 ${
          isNight
            ? 'border-[#2C4E70] bg-[#12263C]'
            : 'border-[#CBE0F3] bg-gradient-to-br from-[#FFFFFF] via-[#F3FAFF] to-[#EAF6FF]'
        }`}
      >
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? false : { scale: 1.07, opacity: isNight ? 0.18 : 0.7 }}
          animate={{ scale: 1.02, opacity: isNight ? 0.38 : 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.1, ease: VIYA_EASE }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <SafeImage
            src="/assets/viya/viya-office-ahmedabad.webp"
            alt="Viya Electric Corporate Office Ahmedabad"
            priority
            className={`h-full w-full object-cover object-center ${
              isNight ? '' : 'brightness-[1.03] contrast-[1.07] saturate-[1.1]'
            }`}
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
                <stop offset="0%" stopColor="#1677C8" stopOpacity="0" />
                <stop offset="50%" stopColor="#16A58A" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#36BCEB" stopOpacity="0" />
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
        {isNight ? (
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D1E31]/92 via-[#122942]/82 to-[#0D1E31]/62" />
        ) : (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.95)_0%,rgba(243,250,255,0.88)_44%,rgba(234,246,255,0.58)_68%,rgba(221,245,255,0.18)_90%,rgba(221,245,255,0.06)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(243,250,255,0.84)_34%,rgba(234,246,255,0.40)_54%,rgba(221,245,255,0.06)_74%,transparent_90%)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FFFFFF]/65 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#EAF6FF]/65 to-transparent" />
          </>
        )}
        <div className="relative z-10 viya-container">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className={`text-sm font-semibold ${
              isNight ? 'text-sky-300' : 'text-[#1677C8]'
            }`}
          >
            About Viya EV Solutions
          </motion.p>
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
            className={`mt-2.5 text-3xl sm:text-5xl font-extrabold max-w-2xl lg:max-w-3xl leading-[1.12] tracking-tight ${
              isNight ? 'text-white' : 'text-[#17324D]'
            }`}
          >
            {EV_ABOUT_DATA.heading}
          </motion.h1>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
            className={`mt-5 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r ${
              isNight ? 'from-[#3199D5] to-[#7DD3FC]' : 'from-[#1677C8] via-[#36BCEB] to-[#16A58A]'
            }`}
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
                      src="/assets/viya/viya-office-ahmedabad.webp"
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
                      src="/assets/ev/ev-hero-banner.webp"
                      srcSet="/assets/ev/ev-hero-banner-sm.webp 720w, /assets/ev/ev-hero-banner.webp 1440w"
                      sizes="(max-width: 639px) 95vw, 25vw"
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
        className={`relative w-full overflow-hidden border-y py-20 lg:py-28 transition-colors duration-300 ${
          isNight
            ? 'border-[#2A537A]/50 bg-[#0C1D30]'
            : 'border-[#CBE0F3] bg-[#EAF6FF]'
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={reducedMotion ? undefined : { y: capBgY }}
            className="h-[114%] w-full -mt-[7%] will-change-transform"
          >
            <SafeImage
              src="/assets/ev/ev-about-manufacturing-bg.webp"
              srcSet="/assets/ev/ev-about-manufacturing-bg-sm.webp 720w, /assets/ev/ev-about-manufacturing-bg.webp 1280w"
              sizes="100vw"
              alt="Viya Electric EV Facility and Corporate Lounge"
              className={`h-full w-full object-cover object-center ${
                isNight ? '' : 'brightness-[1.14] contrast-[1.04] saturate-[1.06]'
              }`}
            />
          </motion.div>
          {isNight ? (
            <div className="absolute inset-0 bg-gradient-to-b from-[#0C1D30]/84 via-[#152D47]/72 to-[#0A1829]/88" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/68 via-[#F3FAFF]/58 to-[#EAF6FF]/72" />
          )}
        </div>

        <div className="relative z-10 viya-container">
          <div className="mx-auto max-w-2xl text-center">
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: VIYA_EASE }}
              className={`text-sm font-semibold ${isNight ? 'text-sky-300' : 'text-[#0F5FA8]'}`}
            >
              Core EV Offerings
            </motion.p>
            <motion.h2
              id="ev-capabilities-heading"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
              className={`mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight ${
                isNight ? 'text-white' : 'text-[#0F2C48] [text-shadow:0_1px_14px_rgba(255,255,255,0.85)]'
              }`}
            >
              EV Charger Manufacturing &amp; Services
            </motion.h2>
            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
              className={`mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r ${
                isNight ? 'from-[#3199D5] to-[#7DD3FC]' : 'from-[#1677C8] via-[#36BCEB] to-[#16A58A]'
              }`}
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
                className={`group flex items-start gap-5 pb-8 border-b ${
                  isNight ? 'border-white/20' : 'border-[#1677C8]/25'
                }`}
              >
                <div className="shrink-0">
                  <CapabilityServiceIcon index={idx} />
                </div>
                <div className="min-w-0">
                  <span
                    className={`font-mono-tech text-xs font-bold ${
                      isNight ? 'text-sky-300' : 'text-[#0F5FA8]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · CAPABILITY
                  </span>
                  <h3
                    className={`mt-1.5 text-xl font-extrabold tracking-tight ${
                      isNight ? 'text-white' : 'text-[#0F2C48] [text-shadow:0_1px_10px_rgba(255,255,255,0.85)]'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                      isNight
                        ? 'text-sky-100/90'
                        : 'font-medium text-[#17324D] [text-shadow:0_1px_12px_rgba(255,255,255,0.92)]'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="ev-vision-heading"
        className="relative overflow-hidden py-20 lg:py-28 border-b border-[#CDE0F2] dark:border-[#2F5275] bg-gradient-to-b from-[#EDF6FD] via-[#F4F9FE] to-[#E5F0FA] dark:from-[#162E47] dark:via-[#1B3552] dark:to-[#152B43]"
      >
        <div className="relative z-10 viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 relative">
              <button
                type="button"
                onClick={handleVisionImageClick}
                aria-label="Zoom out Vision image to reveal full rectangular view"
                className="group relative block w-full aspect-[5/4] sm:aspect-[4/3] overflow-hidden rounded-2xl border border-[#CDE0F2] dark:border-[#2F5275] bg-[#DCEBF8] dark:bg-[#162E47] shadow-xl text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#176EAD] focus-visible:outline-offset-4"
              >
                <motion.div
                  ref={visionMediaRef}
                  initial={reducedMotion ? { scale: 1 } : { scale: 1.08 }}
                  className="h-full w-full origin-center will-change-transform"
                >
                  <SafeImage
                    src="/assets/ev/ev-renewable-energy.webp"
                    alt="Renewable Energy Powering India's Electric Mobility Future"
                    loading="eager"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D2137]/92 via-[#0D2137]/50 to-transparent p-6 sm:p-7">
                  <p className="text-xs font-semibold tracking-wider text-sky-300">
                    New Era of Sustainability
                  </p>
                  <p className="mt-1.5 text-lg sm:text-xl font-extrabold text-white leading-snug">
                    Clean Energy &amp; Nationwide EV Mobility
                  </p>
                </div>
              </button>
            </div>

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

          <div className="mt-12 flex flex-wrap justify-center gap-7 items-stretch">
            {EV_ABOUT_DATA.strategicPillars.map((pillar, idx) => (
              <StrategicPillarCard
                key={pillar.title}
                index={idx}
                title={pillar.title}
                description={pillar.description}
                reducedMotion={reducedMotion}
                className="w-full md:w-[calc((100%-1.8rem)/2)] lg:w-[calc((100%-3.6rem)/3)]"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
