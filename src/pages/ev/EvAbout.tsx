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
import { ArrowRight, Award, BarChart3, Eye, Globe2, Handshake, Plug, Target, Zap } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import {
  DirectionalReveal,
  ImageMaskReveal,
  ParallaxFrame,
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
    icon: Zap,
    imagePosition: 'object-center',
  },
  {
    src: pillarPartnershipImg,
    srcSet: `${pillarPartnershipSmImg} 560w, ${pillarPartnershipImg} 960w`,
    alt: 'Modern EV charging partner dealership and stakeholder infrastructure hub',
    icon: Handshake,
    imagePosition: 'object-center',
  },
  {
    src: pillarInsightsImg,
    alt: 'Smart EV power control module, charging connector, and thermal hardware for data-driven performance',
    icon: BarChart3,
    imagePosition: 'object-center',
  },
  {
    src: pillarGlobalImg,
    srcSet: `${pillarGlobalSmImg} 560w, ${pillarGlobalImg} 960w`,
    alt: 'Multi-bay highway EV charging network supporting global infrastructure expansion',
    icon: Globe2,
    imagePosition: 'object-center',
  },
  {
    src: pillarImprovementImg,
    alt: 'Certified Viya EV charger lineup showcasing continuous engineering quality improvement',
    icon: Award,
    imagePosition: 'object-center',
  },
];

function CapabilityServiceIcon({ index }: { index: number }) {
  return (
    <div className="relative flex h-[74px] w-[74px] items-center justify-center rounded-full border-[1.75px] border-[#00A651] bg-white shadow-[0_10px_24px_-8px_rgba(0,166,81,0.38)] transition-transform duration-300 ease-out group-hover:scale-108 group-hover:-translate-y-1">
      {index === 0 && <Plug className="h-8 w-8 text-[#00A651] transition-transform duration-300 group-hover:scale-105" />}
      {index === 1 && (
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#00A651] transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
        </svg>
      )}
      {index === 2 && (
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#00A651] transition-transform duration-300 group-hover:scale-105" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="7.5" r="4.25" />
          <path d="M4.5 19.75c0-3.73 3.36-6.25 7.5-6.25s7.5 2.52 7.5 6.25a1.25 1.25 0 0 1-1.25 1.25H5.75A1.25 1.25 0 0 1 4.5 19.75Z" />
        </svg>
      )}
      {index === 3 && <Award className="h-8 w-8 text-[#00A651] transition-transform duration-300 group-hover:scale-105" />}
    </div>
  );
}

function StrategicPillarCard({
  index,
  title,
  description,
  reducedMotion,
}: {
  index: number;
  title: string;
  description: string;
  reducedMotion: boolean;
}) {
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const isImageInView = useInView(imageFrameRef, { once: true, amount: 'some' });
  const media = PILLAR_MEDIA[index] ?? PILLAR_MEDIA[0];
  const IconComp = media.icon;
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.56, delay: index * 0.06, ease: VIYA_EASE }}
      className="group relative grid grid-cols-1 md:grid-cols-12 items-center gap-6 lg:gap-9 overflow-hidden rounded-2xl border border-[#CBEBD6] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_14px_34px_-18px_rgba(4,120,59,0.14)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#00A651] hover:shadow-[0_22px_46px_-16px_rgba(0,166,81,0.2)]"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 bottom-0 w-1 bg-gradient-to-b from-[#04783B] via-[#00A651] to-[#76C822] opacity-80 transition-opacity duration-300 group-hover:opacity-100 ${
          isReversed ? 'right-0' : 'left-0'
        }`}
      />

      {/* Compact Rectangular Image Column (Left on even, Right on odd) */}
      <div
        ref={imageFrameRef}
        className={`md:col-span-4 relative h-[170px] sm:h-[188px] md:h-[156px] lg:h-[172px] w-full overflow-hidden rounded-xl border border-[#CBEBD6] bg-[#EAF6EE] shadow-xs ${
          isReversed ? 'md:order-2' : 'md:order-1'
        }`}
      >
        {reducedMotion ? (
          <div className="h-full w-full">
            <SafeImage
              src={media.src}
              srcSet={media.srcSet}
              sizes="(max-width: 767px) 92vw, 320px"
              alt={media.alt}
              fallbackLabel={title}
              loading="eager"
              className={`h-full w-full object-cover ${media.imagePosition}`}
            />
          </div>
        ) : (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.25, scale: 1.05 }}
            animate={
              isImageInView
                ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }
                : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.25, scale: 1.05 }
            }
            transition={{ duration: 0.68, delay: index * 0.06 + 0.05, ease: VIYA_EASE }}
            className="h-full w-full will-change-[clip-path,transform,opacity]"
          >
            <SafeImage
              src={media.src}
              srcSet={media.srcSet}
              sizes="(max-width: 767px) 92vw, 320px"
              alt={media.alt}
              fallbackLabel={title}
              loading="eager"
              className={`h-full w-full object-cover ${media.imagePosition} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
            />
          </motion.div>
        )}
      </div>

      {/* Text Content Column */}
      <div
        className={`md:col-span-8 flex flex-col justify-center ${
          isReversed ? 'md:order-1 md:pr-2' : 'md:order-2 md:pl-2'
        }`}
      >
        <div className="flex items-center gap-3.5">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CBEBD6] bg-[#F2FBF5] text-[#04783B] transition-colors duration-300 group-hover:border-[#00A651] group-hover:bg-[#00A651] group-hover:text-white">
            <IconComp className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B3B24] tracking-tight transition-colors duration-200 group-hover:text-[#04783B]">
            {title}
          </h3>
        </div>

        <p className="mt-3 text-sm sm:text-[15px] lg:text-base leading-relaxed text-[#214633]">
          {description}
        </p>

        <div aria-hidden="true" className="mt-4">
          <div className="h-[2px] w-14 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] transition-all duration-500 ease-out group-hover:w-28" />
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
      <section className="relative overflow-hidden border-b py-20 lg:py-24 border-[#BFE5CC] bg-gradient-to-br from-[#FFFFFF] via-[#F4FBF6] to-[#E5F6EC]">
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? false : { scale: 1.07, opacity: 0.72 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.1, ease: VIYA_EASE }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <SafeImage
            src="/assets/viya/viya-office-ahmedabad.webp"
            alt="Viya Electric Corporate Office Ahmedabad"
            priority
            className="h-full w-full object-cover object-center brightness-[1.03] contrast-[1.06] saturate-[1.08]"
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
                <stop offset="0%" stopColor="#04783B" stopOpacity="0" />
                <stop offset="50%" stopColor="#00A651" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#76C822" stopOpacity="0" />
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
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.95)_0%,rgba(244,251,246,0.88)_44%,rgba(232,247,238,0.56)_68%,rgba(220,245,230,0.18)_90%,rgba(220,245,230,0.06)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(244,251,246,0.84)_34%,rgba(232,247,238,0.40)_54%,rgba(220,245,230,0.06)_74%,transparent_90%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FFFFFF]/65 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#EBF8EF]/65 to-transparent" />
        <div className="relative z-10 viya-container">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#00A651]/25 bg-white/90 px-3.5 py-1 text-xs sm:text-sm font-semibold text-[#04783B] shadow-xs backdrop-blur-md"
          >
            About Viya EV Solutions
          </motion.div>
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
            className="mt-2.5 text-3xl sm:text-5xl font-extrabold max-w-2xl lg:max-w-3xl leading-[1.12] tracking-tight text-[#0B3B24]"
          >
            {EV_ABOUT_DATA.heading}
          </motion.h1>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
            className="mt-5 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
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
                  className="group relative h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[360px] rounded-t-[84px] sm:rounded-t-[120px] rounded-b-[18px] overflow-hidden bg-[#0B3B24] shadow-lg border border-[#BFE5CC]"
                >
                  <ParallaxFrame offset={14} className="h-full w-full">
                    <SafeImage
                      src="/assets/viya/viya-office-ahmedabad.webp"
                      alt="Viya Electric Office Ahmedabad"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </ParallaxFrame>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062E1B]/90 via-[#062E1B]/45 to-transparent p-5">
                    <p className="text-xs font-semibold text-[#86EFAC]">Corporate HQ</p>
                    <p className="text-sm font-bold text-white">Ahmedabad, Gujarat</p>
                  </div>
                </ImageMaskReveal>

                <ImageMaskReveal
                  direction="right"
                  delay={0.14}
                  className="group relative h-full min-h-[240px] sm:min-h-[280px] lg:min-h-[360px] rounded-t-[84px] sm:rounded-t-[120px] rounded-b-[18px] overflow-hidden bg-[#0B3B24] shadow-lg border border-[#BFE5CC] sm:mt-8"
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
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062E1B]/90 via-[#062E1B]/45 to-transparent p-5">
                    <p className="text-xs font-semibold text-[#86EFAC]">Clean Mobility</p>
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
        className="relative w-full overflow-hidden border-y py-20 lg:py-28 border-[#BFE5CC] bg-[#EAF8EF]"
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
              className="h-full w-full object-cover object-center brightness-[1.12] contrast-[1.04] saturate-[1.06]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/74 via-[#F4FBF6]/64 to-[#EBF8EF]/76" />
        </div>

        <div className="relative z-10 viya-container">
          <div className="mx-auto max-w-2xl text-center">
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: VIYA_EASE }}
              className="text-sm font-semibold text-[#04783B]"
            >
              Core EV Offerings
            </motion.p>
            <motion.h2
              id="ev-capabilities-heading"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
              className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B24] [text-shadow:0_1px_14px_rgba(255,255,255,0.85)]"
            >
              EV Charger Manufacturing &amp; Services
            </motion.h2>
            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
              className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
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
                className="group flex items-start gap-5 pb-8 border-b border-[#00A651]/22"
              >
                <div className="shrink-0">
                  <CapabilityServiceIcon index={idx} />
                </div>
                <div className="min-w-0">
                  <span className="font-mono-tech text-xs font-bold text-[#04783B]">
                    CAPABILITY
                  </span>
                  <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#0B3B24] [text-shadow:0_1px_10px_rgba(255,255,255,0.85)]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed font-medium text-[#18442E] [text-shadow:0_1px_12px_rgba(255,255,255,0.92)]">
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
        className="relative overflow-hidden py-20 lg:py-28 border-b border-[#BFE5CC] bg-gradient-to-b from-[#EDF9F1] via-[#F6FCF8] to-[#E5F6EB]"
      >
        <div className="relative z-10 viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 relative">
              <button
                type="button"
                onClick={handleVisionImageClick}
                aria-label="Zoom out Vision image to reveal full rectangular view"
                className="group relative block w-full aspect-[5/4] sm:aspect-[4/3] overflow-hidden rounded-2xl border border-[#BFE5CC] bg-[#DCF2E3] shadow-xl text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00A651] focus-visible:outline-offset-4"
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
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062E1B]/92 via-[#062E1B]/48 to-transparent p-6 sm:p-7">
                  <p className="text-xs font-semibold tracking-wider text-[#86EFAC]">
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
                    <p className="text-xs sm:text-sm font-semibold text-[#00A651]">
                      Our Direction
                    </p>
                    <h2
                      id="ev-vision-heading"
                      className="mt-1.5 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#0B3B24] leading-[1.08]"
                    >
                      {EV_ABOUT_DATA.visionHeading}
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#BFE5CC] bg-white/80 text-[#00A651]">
                    <Eye className="h-5 w-5" />
                  </div>
                </div>
                <motion.div
                  aria-hidden="true"
                  initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.78, delay: 0.16, ease: VIYA_EASE }}
                  className="mt-5 h-[3px] w-24 origin-left rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
                />
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#214633] font-medium">
                  {EV_ABOUT_DATA.visionText}
                </p>
              </motion.article>

              <div className="pt-8 border-t border-[#BFE5CC] grid grid-cols-1 sm:grid-cols-2 gap-8">
                <motion.article
                  initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.6, delay: 0.12, ease: VIYA_EASE }}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00A651]/12 text-[#00A651]">
                      <Zap className="h-4 w-4" />
                    </span>
                    <span className="font-mono-tech text-xs font-semibold text-[#04783B]">
                      Commitment
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-[#0B3B24] tracking-tight">
                    {EV_ABOUT_DATA.chargingHeading}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#234634]">
                    {EV_ABOUT_DATA.chargingText}
                  </p>
                </motion.article>

                <motion.article
                  initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.6, delay: 0.18, ease: VIYA_EASE }}
                  className="sm:border-l sm:border-[#BFE5CC] sm:pl-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#76C822]/18 text-[#04783B]">
                      <Target className="h-4 w-4" />
                    </span>
                    <span className="font-mono-tech text-xs font-semibold text-[#009E4D]">
                      Our Purpose
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg sm:text-xl font-extrabold tracking-[0.26em] text-[#0B3B24]">
                    {EV_ABOUT_DATA.aimHeading}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#234634]">
                    {EV_ABOUT_DATA.aimText}
                  </p>
                </motion.article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-28 bg-gradient-to-b from-[#FFFFFF] via-[#F2FBF5] to-[#FFFFFF]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_45%_at_50%_18%,rgba(118,200,34,0.12),transparent_70%)]"
        />
        <div className="relative z-10 viya-container">
          <div className="mx-auto max-w-2xl text-center">
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, ease: VIYA_EASE }}
              className="inline-flex items-center rounded-full border border-[#00A651]/30 bg-white px-4 py-1 text-xs font-bold tracking-[0.14em] uppercase text-[#04783B] shadow-2xs"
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
              className="mt-3 text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#0B3B24]"
            >
              Five Strategic Pillars of Viya EV
            </motion.h2>
            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.72, delay: 0.14, ease: VIYA_EASE }}
              className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
            />
          </div>

          <div className="mx-auto mt-12 max-w-5xl space-y-5 sm:space-y-6">
            {EV_ABOUT_DATA.strategicPillars.map((pillar, idx) => (
              <StrategicPillarCard
                key={pillar.title}
                index={idx}
                title={pillar.title}
                description={pillar.description}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
