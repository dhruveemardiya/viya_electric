import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import {
  ClipReveal,
  DirectionalReveal,
  EnergyDividerLine,
  ParallaxFrame,
  VIYA_EASE,
} from '../../components/MotionPrimitives';
import { InquiryForm } from '../../components/InquiryForm';
import { NumbersSection } from '../../components/MetricsSection';
import {
  EV_HIGHLIGHTS,
  EV_HOME_SOLUTIONS_CARDS,
  EV_PRODUCTS,
  EvProduct,
} from '../../data/evData';

import heroHighwayImg from '../../assets/images/ev_hero_fast_charge_highway_1797244505307.jpg';
import heroGarageImg from '../../assets/images/ev_hero_smart_garage_charger_1797244504920.jpg';
import ecoProductsImg from '../../assets/images/ev_ecosystem_products_1797419501256.jpg';
import ecoSolutionsImg from '../../assets/images/ev_ecosystem_solutions_1797419501670.jpg';
import ecoDistributorImg from '../../assets/images/ev_ecosystem_distributor_1797419499881.jpg';
import ecoStationsImg from '../../assets/images/ev_ecosystem_stations_1797419500942.jpg';
import highlightHardwareImg from '../../assets/images/ev_highlight_hardware_1797419502264.jpg';
import highlightShowcaseImg from '../../assets/images/division_ev_showcase_1797416547985.jpg';
import highlightCertifiedImg from '../../assets/images/ev_highlight_certified_1797419502005.jpg';

const EV_SAFETY_DESC =
  "Our business's guiding principle is safety. Independent, third-party safety certification organisations assessed and validated our entire EV charging portfolio to the highest safety requirements.";

const EV_HERO_SLIDES = [
  {
    id: 'highway-plaza',
    src: heroHighwayImg,
    alt: 'Electric SUV fast charging under glowing cyan-blue highway EV canopy at dusk',
    eyebrow: 'Viya Electric Private Limited · EV Solutions',
    heading: 'Revolutionising EV Charging Experience',
    subtitle: 'Discover Renewable Energy Solutions for a Greener Future',
    primaryCta: { label: 'View All Product', to: '/ev/products/' },
    secondaryCta: { label: 'Chat With An Expert', to: '/ev/contact-us/' },
    from: { scale: 1.08, x: '-1.5%', y: '0%' },
    to: { scale: 1, x: '1.5%', y: '-1%' },
  },
  {
    id: 'smart-wallbox',
    src: heroGarageImg,
    alt: 'Modern electric vehicle connected to glowing blue smart wallbox charger in architectural bay',
    eyebrow: 'Viya EV Hardware · AC Type-2 & Hybrid',
    heading: 'Smart AC & Hybrid Charging Built For Reliability',
    subtitle: 'Modern wall and pole mounted EV chargers engineered with IEC 61851 safety protection',
    primaryCta: { label: 'Explore AC Chargers', to: '/ev/products/ac-charger' },
    secondaryCta: { label: 'View All Product', to: '/ev/products/' },
    from: { scale: 1, x: '1.5%', y: '-1%' },
    to: { scale: 1.09, x: '-1.5%', y: '0.8%' },
  },
];

const HERO_SPARKS = [
  { id: 's1', left: '12%', top: '72%', size: 4, dy: 42, dx: 14, dur: 6.5, delay: 0 },
  { id: 's2', left: '26%', top: '82%', size: 3.5, dy: 50, dx: -10, dur: 7.4, delay: 1.2 },
  { id: 's3', left: '44%', top: '78%', size: 4.5, dy: 48, dx: 16, dur: 6.8, delay: 0.6 },
  { id: 's4', left: '58%', top: '68%', size: 3, dy: 38, dx: -14, dur: 7.8, delay: 1.9 },
  { id: 's5', left: '74%', top: '80%', size: 4, dy: 46, dx: 12, dur: 6.9, delay: 0.9 },
  { id: 's6', left: '88%', top: '70%', size: 3.5, dy: 44, dx: -12, dur: 7.2, delay: 1.5 },
];

const ECOSYSTEM_META = [
  {
    indexLabel: '01',
    pillarLabel: 'Products · AC & DC',
    showcaseImage: ecoProductsImg,
    imageAlt: 'Viya EV commercial AC wallbox and floor-standing DC fast chargers in studio display',
    secondaryHref: '/ev/products/',
    secondaryLabel: 'Explore Products',
  },
  {
    indexLabel: '02',
    pillarLabel: 'Solutions · Infrastructure',
    showcaseImage: ecoSolutionsImg,
    imageAlt: 'Electric vehicle connected to smart architectural wallbox charging station',
    secondaryHref: '/ev/products/',
    secondaryLabel: 'View Solutions',
  },
  {
    indexLabel: '03',
    pillarLabel: 'Network · Distribution',
    showcaseImage: ecoDistributorImg,
    imageAlt: 'Modern electric vehicle dealership and EV charging distribution hub',
    secondaryHref: '/ev/contact-us/',
    secondaryLabel: 'Partner Details',
  },
  {
    indexLabel: '04',
    pillarLabel: 'Network · Charging Stations',
    showcaseImage: ecoStationsImg,
    imageAlt: 'Public multi-bay highway DC fast EV charging station canopy at dusk',
    secondaryHref: '/ev/contact-us/',
    secondaryLabel: 'Station Enquiry',
  },
];

const HIGHLIGHT_CARDS_META = [
  {
    category: 'Modular Hardware · AC & DC',
    image: highlightHardwareImg,
    imageAlt: 'Precision EV charging connector nozzle, smart power module, and aluminum heatsink',
    highlights: ['Charging heads & smart power modules', 'AC & DC commercial charging equipment'],
    to: '/ev/products/',
    ctaLabel: 'Browse Hardware',
  },
  {
    category: 'Clean Mobility · Nationwide Access',
    image: highlightShowcaseImg,
    imageAlt: 'Modern electric sedan parked beside sleek fast EV charging station',
    highlights: ['Curated EV chargers across India', 'Designed for residential & fleet utility'],
    to: '/ev/products/ac-type2-charger',
    ctaLabel: 'Explore Top Models',
  },
  {
    category: 'Certified Series · IEC & ARAI',
    image: highlightCertifiedImg,
    imageAlt: 'Certified AC wallbox, hybrid charger, and DC fast charger lineup in test gallery',
    highlights: ['Certified AC, DC & Combo Chargers', 'IP54 enclosure with OCPP v1.6 support'],
    to: '/ev/products/dc-ccs2-charger',
    ctaLabel: 'View Certified Lineup',
  },
];

function HeroSlideTypography({
  slide,
  reducedMotion,
}: {
  slide: (typeof EV_HERO_SLIDES)[number];
  reducedMotion: boolean;
}) {
  const words = slide.heading.split(' ');

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slide.id}
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
        transition={{ duration: reducedMotion ? 0 : 0.22, ease: VIYA_EASE }}
        className="max-w-3xl xl:max-w-4xl"
      >
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.36, delay: reducedMotion ? 0 : 0.02, ease: VIYA_EASE }}
          className="text-xs sm:text-sm font-semibold tracking-wider text-sky-300"
        >
          {slide.eyebrow}
        </motion.p>

        <h1 className="mt-3 font-display text-[1.7rem] min-[375px]:text-3xl sm:text-5xl lg:text-[3.65rem] xl:text-[4rem] font-extrabold leading-[1.08] tracking-tight text-white text-balance">
          {words.map((word, idx) => (
            <span key={`${slide.id}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-1">
              <motion.span
                initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : 0.05 + idx * 0.045,
                  ease: VIYA_EASE,
                }}
                className="inline-block will-change-transform"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.46, delay: reducedMotion ? 0 : 0.18, ease: VIYA_EASE }}
          className="mt-4 text-base sm:text-xl text-sky-100/90 max-w-2xl leading-relaxed"
        >
          {slide.subtitle}
        </motion.p>

        <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : 0.26, ease: VIYA_EASE }}
          >
            <Link
              to={slide.primaryCta.to}
              className="group relative inline-flex min-h-[44px] items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#176EAD] via-[#2484C6] to-[#3199D5] hover:from-[#1E7FC2] hover:to-[#55B5F2] px-6 py-3 text-sm font-semibold text-white transition-all shadow-[0_12px_28px_-8px_rgba(49,153,213,0.6)] hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative">{slide.primaryCta.label}</span>
              <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : 0.34, ease: VIYA_EASE }}
          >
            <Link
              to={slide.secondaryCta.to}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-md px-6 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap"
            >
              <span>{slide.secondaryCta.label}</span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function wrapHorizontalOffset(value: number, loopWidth: number): number {
  if (loopWidth <= 0) return 0;
  let next = value % loopWidth;
  if (next > 0) next -= loopWidth;
  return next;
}

function ArcGeometricBackdrop({ isActive }: { isActive: boolean }) {
  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-6 bottom-8 rounded-tl-[36px] rounded-br-[36px] border border-[#176EAD]/15 dark:border-[#55B5F2]/22 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isActive ? 'rotate-0 scale-[1.04]' : '-rotate-3 scale-100'
        }`}
        style={{
          background:
            'linear-gradient(155deg, rgba(23,110,173,0.08) 0%, rgba(49,153,213,0.12) 55%, rgba(0,168,89,0.07) 100%)',
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 260 240"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="130"
          cy="118"
          r="74"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 6"
          className="text-[#3199D5]/28 dark:text-[#55B5F2]/32"
        />
        <circle
          cx="130"
          cy="118"
          r="52"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="text-[#00A859]/22 dark:text-[#1FD17A]/26"
        />
      </svg>
    </>
  );
}

function MarqueeProductCard({
  product,
  index,
  reducedMotion,
  canHoverTilt,
  isActive,
  hasExplicitHover,
  onActivate,
  onDeactivate,
  isDuplicate = false,
}: {
  product: EvProduct;
  index: number;
  reducedMotion: boolean;
  canHoverTilt: boolean;
  isActive: boolean;
  hasExplicitHover: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  isDuplicate?: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [pointerInside, setPointerInside] = useState(false);
  const enableTilt = canHoverTilt && !reducedMotion;

  const indexLabel = `0${index + 1}`;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gx = useMotionValue(150);
  const gy = useMotionValue(150);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4.5, -4.5]), { stiffness: 220, damping: 25 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4.5, 4.5]), { stiffness: 220, damping: 25 });
  const glowBg = useMotionTemplate`radial-gradient(280px circle at ${gx}px ${gy}px, rgba(49, 153, 213, 0.22), transparent 72%)`;

  const calmDimClass = hasExplicitHover && !isActive ? 'opacity-80' : 'opacity-100';

  return (
    <div
      aria-hidden={isDuplicate ? true : undefined}
      style={{ perspective: enableTilt ? '1100px' : undefined }}
      className="w-[248px] min-[375px]:w-[272px] sm:w-[298px] lg:w-[316px] xl:w-[332px] shrink-0 pr-4 sm:pr-6 lg:pr-8 snap-start"
    >
      <motion.article
        ref={cardRef}
        onMouseEnter={() => {
          setPointerInside(true);
          onActivate();
        }}
        onMouseMove={(e) => {
          if (!enableTilt || !cardRef.current) return;
          const rect = cardRef.current.getBoundingClientRect();
          const px = e.clientX - rect.left;
          const py = e.clientY - rect.top;
          gx.set(px);
          gy.set(py);
          mx.set(px / rect.width - 0.5);
          my.set(py / rect.height - 0.5);
        }}
        onMouseLeave={() => {
          setPointerInside(false);
          mx.set(0);
          my.set(0);
          onDeactivate();
        }}
        onFocus={onActivate}
        onBlur={(e) => {
          if (e.currentTarget.contains(e.relatedTarget as Node)) return;
          onDeactivate();
        }}
        style={enableTilt ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className={`group relative transition-[transform,opacity,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${calmDimClass} ${
          isActive ? '-translate-y-2.5 scale-[1.03] z-20' : 'translate-y-0 scale-100 z-10'
        }`}
      >
        <div
          className={`relative flex flex-col overflow-hidden rounded-tl-[52px] rounded-tr-[14px] rounded-br-[52px] rounded-bl-[14px] border-[1.5px] p-3 transition-[border-color,box-shadow] duration-300 ${
            isActive
              ? 'border-[#3199D5] dark:border-[#55B5F2] shadow-[0_26px_54px_-14px_rgba(23,110,173,0.34)] dark:shadow-[0_28px_58px_-14px_rgba(59,155,224,0.4)]'
              : 'border-[#C6DFF4] dark:border-[#395F85] shadow-[0_14px_34px_-14px_rgba(21,58,89,0.16)] dark:shadow-[0_18px_38px_-14px_rgba(6,16,28,0.6)]'
          } bg-gradient-to-b from-white via-[#F9FCFF] to-[#EEF7FE] dark:from-[#234261] dark:via-[#1E3B58] dark:to-[#172E47]`}
        >
          <Link
            to={`/ev/products/${product.slug}`}
            tabIndex={isDuplicate ? -1 : 0}
            aria-label={`View details for ${product.name}`}
            className="relative block w-full focus-visible:outline-none"
          >
            <div
              className="relative flex h-[238px] sm:h-[264px] lg:h-[280px] w-full items-center justify-center overflow-hidden rounded-tl-[44px] rounded-tr-[10px] bg-gradient-to-b from-[#EAF4FD] via-[#FFFFFF] to-[#DDEEFB] dark:from-[#1A3552] dark:via-[#24466B] dark:to-[#162C44] transition-colors duration-300"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 87%, 0 100%)' }}
            >
              <ArcGeometricBackdrop isActive={isActive} />

              <div className="relative z-10 flex h-full w-full items-center justify-center p-2.5 sm:p-3">
                <SafeImage
                  src={product.detailImage}
                  alt={product.fullTitle}
                  className={`h-full w-full object-contain drop-shadow-[0_18px_26px_rgba(15,55,92,0.22)] dark:drop-shadow-[0_20px_30px_rgba(4,12,24,0.68)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? '-translate-y-1.5 scale-[1.09]' : 'scale-[1.01]'
                  }`}
                />
              </div>

              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-3.5 left-4 font-mono-tech text-[11px] font-bold tracking-wider transition-colors duration-300 ${
                  isActive ? 'text-[#176EAD] dark:text-[#7AC7F8]' : 'text-[#587590]/80 dark:text-[#9CB7D1]/75'
                }`}
              >
                {indexLabel}
              </span>
            </div>

            <div
              aria-hidden="true"
              className={`pointer-events-none -mt-3 mx-3 h-[3px] origin-left rounded-full bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00A859] transition-all duration-500 ${
                isActive ? 'opacity-100 scale-x-100' : 'opacity-45 scale-x-75'
              }`}
              style={{ transform: 'rotate(-2.4deg)' }}
            />
          </Link>

          <div className="relative z-10 flex flex-1 flex-col justify-between px-4 sm:px-5 pt-4 pb-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold text-[#176EAD] dark:text-[#7AC7F8]">
                <span>{product.category} Series</span>
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
                <span className="font-mono-tech">{product.powerRange}</span>
              </div>

              <h3 className="mt-1.5 font-display text-lg sm:text-[1.3rem] font-extrabold tracking-tight leading-snug text-[#0F375C] dark:text-[#F4FAFF]">
                <Link
                  to={`/ev/products/${product.slug}`}
                  tabIndex={isDuplicate ? -1 : 0}
                  className="transition-colors duration-200 hover:text-[#176EAD] dark:hover:text-[#55B5F2]"
                >
                  {product.name}
                </Link>
              </h3>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#DFECF7] dark:border-[#34567A] flex items-center justify-between gap-3">
              <Link
                to={`/ev/products/${product.slug}`}
                tabIndex={isDuplicate ? -1 : 0}
                className={`group/cta inline-flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-300 ease-out whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#176EAD] via-[#2484C6] to-[#00A859] text-white shadow-[0_12px_26px_-8px_rgba(23,110,173,0.58)]'
                    : 'border border-[#176EAD]/25 dark:border-[#55B5F2]/35 bg-[#EAF3FC]/85 dark:bg-[#1B3552]/90 text-[#176EAD] dark:text-[#7AC7F8] hover:border-transparent hover:bg-gradient-to-r hover:from-[#176EAD] hover:to-[#00A859] hover:text-white'
                }`}
              >
                <span>View Details</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function PopularEvProductsSection() {
  const reducedMotion = !!useReducedMotion();
  const [canHoverTilt, setCanHoverTilt] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [centerIdx, setCenterIdx] = useState<number>(1);
  const [isTrackPaused, setIsTrackPaused] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const primaryGroupRef = useRef<HTMLDivElement>(null);
  const reducedScrollRef = useRef<HTMLDivElement>(null);

  const loopWidthRef = useRef(0);
  const centerIdxRef = useRef(1);
  const isDraggingRef = useRef(false);
  const manualPauseUntilRef = useRef(0);
  const stepAnimRef = useRef<{ stop: () => void } | null>(null);
  const touchStateRef = useRef({
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    vx: 0,
    lock: 'none' as 'none' | 'x' | 'y',
  });

  const trackX = useMotionValue(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHoverTilt(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    const el = primaryGroupRef.current;
    if (!el) return;
    const measure = () => {
      loopWidthRef.current = el.offsetWidth;
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const updateCenterIndex = (wrappedX: number, loopW: number) => {
    if (loopW <= 0) return;
    const vpWidth = viewportRef.current?.offsetWidth ?? 1200;
    const avgCardW = loopW / EV_PRODUCTS.length;
    const centerSample = ((-wrappedX + vpWidth * 0.5) % loopW + loopW) % loopW;
    const nextIdx = Math.floor(centerSample / avgCardW) % EV_PRODUCTS.length;
    if (nextIdx !== centerIdxRef.current) {
      centerIdxRef.current = nextIdx;
      setCenterIdx(nextIdx);
    }
  };

  const applyTrackX = (rawNext: number) => {
    const loopW = loopWidthRef.current;
    if (loopW <= 0) return;
    const wrapped = wrapHorizontalOffset(rawNext, loopW);
    trackX.set(wrapped);
    updateCenterIndex(wrapped, loopW);
  };

  useAnimationFrame((_, delta) => {
    if (reducedMotion || isTrackPaused || isDraggingRef.current) return;
    if (performance.now() < manualPauseUntilRef.current) return;
    const loopW = loopWidthRef.current;
    if (loopW <= 0) return;
    const dt = Math.min(delta, 48);
    const speedPxPerSec = 44;
    applyTrackX(trackX.get() - (speedPxPerSec * dt) / 1000);
  });

  const handleStep = (direction: -1 | 1) => {
    if (reducedMotion) {
      const container = reducedScrollRef.current;
      if (!container) return;
      const stepPx = window.innerWidth < 640 ? 276 : 320;
      container.scrollBy({ left: direction * stepPx, behavior: 'auto' });
      return;
    }

    const loopW = loopWidthRef.current;
    if (loopW <= 0) return;
    stepAnimRef.current?.stop();
    manualPauseUntilRef.current = performance.now() + 2800;

    const startX = trackX.get();
    const stepDistance = (window.innerWidth < 640 ? 276 : 316) * -direction;
    stepAnimRef.current = animate(0, stepDistance, {
      duration: 0.58,
      ease: VIYA_EASE,
      onUpdate: (deltaVal) => {
        applyTrackX(startX + deltaVal);
      },
    });
  };

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp || reducedMotion) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 1) return;
      e.preventDefault();
      stepAnimRef.current?.stop();
      manualPauseUntilRef.current = performance.now() + 2000;
      applyTrackX(trackX.get() - e.deltaX);
    };

    vp.addEventListener('wheel', onWheel, { passive: false });
    return () => vp.removeEventListener('wheel', onWheel);
  }, [reducedMotion]);

  const activeDisplayIdx = hoveredIdx ?? centerIdx;

  return (
    <section
      aria-labelledby="popular-ev-products-heading"
      className="relative w-full overflow-hidden py-16 lg:py-24 viya-surface"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#3199D5]/[0.06] dark:from-[#3B9BE0]/[0.09] to-transparent"
      />

      <div className="relative z-10 viya-container">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="text-sm font-semibold text-[#176EAD] dark:text-[#55B5F2]"
          >
            Certified EV Charging Portfolio
          </motion.p>
          <motion.h2
            id="popular-ev-products-heading"
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, clipPath: 'inset(0 0 28% 0)', y: 14 }
            }
            whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, delay: 0.05, ease: VIYA_EASE }}
            className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#153A59] dark:text-[#F2F7FC]"
          >
            Popular EV Products
          </motion.h2>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
            className="mx-auto mt-5 h-[3px] w-20 origin-center rounded-full bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00A859]"
          />
        </div>
      </div>

      <div className="relative z-10 mt-8 sm:mt-10 w-full">
        {reducedMotion ? (
          <div className="viya-container">
            <div
              ref={reducedScrollRef}
              className="flex items-start overflow-x-auto pb-6 pt-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {EV_PRODUCTS.map((product, idx) => (
                <MarqueeProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                  reducedMotion={reducedMotion}
                  canHoverTilt={canHoverTilt}
                  isActive={hoveredIdx === idx}
                  hasExplicitHover={hoveredIdx !== null}
                  onActivate={() => setHoveredIdx(idx)}
                  onDeactivate={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            ref={viewportRef}
            onMouseEnter={() => setIsTrackPaused(true)}
            onMouseLeave={() => {
              setIsTrackPaused(false);
              setHoveredIdx(null);
            }}
            onTouchStart={(e) => {
              const t = e.touches[0];
              if (!t) return;
              stepAnimRef.current?.stop();
              touchStateRef.current = {
                startX: t.clientX,
                startY: t.clientY,
                lastX: t.clientX,
                lastTime: performance.now(),
                vx: 0,
                lock: 'none',
              };
            }}
            onTouchMove={(e) => {
              const t = e.touches[0];
              if (!t) return;
              const ts = touchStateRef.current;
              if (ts.lock === 'none') {
                const dx = Math.abs(t.clientX - ts.startX);
                const dy = Math.abs(t.clientY - ts.startY);
                if (dx > 6 || dy > 6) {
                  ts.lock = dx > dy ? 'x' : 'y';
                }
              }
              if (ts.lock === 'x') {
                isDraggingRef.current = true;
                const now = performance.now();
                const deltaX = t.clientX - ts.lastX;
                const dt = Math.max(now - ts.lastTime, 8);
                ts.vx = deltaX / dt;
                ts.lastX = t.clientX;
                ts.lastTime = now;
                applyTrackX(trackX.get() + deltaX);
              }
            }}
            onTouchEnd={() => {
              const ts = touchStateRef.current;
              const wasHorizontal = ts.lock === 'x';
              isDraggingRef.current = false;
              ts.lock = 'none';
              if (!wasHorizontal) return;

              manualPauseUntilRef.current = performance.now() + 2000;
              if (Math.abs(ts.vx) > 0.14) {
                const endX = trackX.get();
                const glide = Math.max(-420, Math.min(420, ts.vx * 220));
                stepAnimRef.current = animate(0, glide, {
                  duration: 0.55,
                  ease: VIYA_EASE,
                  onUpdate: (deltaVal) => {
                    applyTrackX(endX + deltaVal);
                  },
                });
              }
            }}
            className="relative mx-auto max-w-[1920px] overflow-hidden py-8 sm:py-10 touch-pan-y select-none"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 z-30 w-12 lg:w-24 bg-gradient-to-r from-[var(--viya-bg)] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 z-30 w-12 lg:w-24 bg-gradient-to-l from-[var(--viya-bg)] to-transparent"
            />

            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Scroll to previous EV product"
              className="hidden sm:inline-flex absolute left-4 lg:left-7 top-1/2 -translate-y-1/2 z-40 h-11 w-11 items-center justify-center rounded-xl border border-[#CBE0F3]/90 dark:border-[#395F85]/90 bg-white/90 dark:bg-[#213E5B]/90 backdrop-blur-md text-[#153A59] dark:text-[#F2F7FC] shadow-md transition-all duration-200 hover:scale-105 hover:border-[#3199D5] dark:hover:border-[#55B5F2] hover:text-[#176EAD] dark:hover:text-[#7AC7F8] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Scroll to next EV product"
              className="hidden sm:inline-flex absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 z-40 h-11 w-11 items-center justify-center rounded-xl border border-[#CBE0F3]/90 dark:border-[#395F85]/90 bg-white/90 dark:bg-[#213E5B]/90 backdrop-blur-md text-[#153A59] dark:text-[#F2F7FC] shadow-md transition-all duration-200 hover:scale-105 hover:border-[#3199D5] dark:hover:border-[#55B5F2] hover:text-[#176EAD] dark:hover:text-[#7AC7F8] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              style={{ x: trackX }}
              className="flex w-max items-start will-change-transform"
            >
              <div ref={primaryGroupRef} className="flex items-start">
                {EV_PRODUCTS.map((product, idx) => (
                  <MarqueeProductCard
                    key={`primary-${product.id}`}
                    product={product}
                    index={idx}
                    reducedMotion={reducedMotion}
                    canHoverTilt={canHoverTilt}
                    isActive={activeDisplayIdx === idx}
                    hasExplicitHover={hoveredIdx !== null}
                    onActivate={() => {
                      setIsTrackPaused(true);
                      setHoveredIdx(idx);
                    }}
                    onDeactivate={() => {
                      setIsTrackPaused(false);
                      setHoveredIdx((prev) => (prev === idx ? null : prev));
                    }}
                  />
                ))}
              </div>
              <div className="flex items-start">
                {EV_PRODUCTS.map((product, idx) => (
                  <MarqueeProductCard
                    key={`duplicate-${product.id}`}
                    product={product}
                    index={idx}
                    reducedMotion={reducedMotion}
                    canHoverTilt={canHoverTilt}
                    isActive={activeDisplayIdx === idx}
                    hasExplicitHover={hoveredIdx !== null}
                    onActivate={() => {
                      setIsTrackPaused(true);
                      setHoveredIdx(idx);
                    }}
                    onDeactivate={() => {
                      setIsTrackPaused(false);
                      setHoveredIdx((prev) => (prev === idx ? null : prev));
                    }}
                    isDuplicate
                  />
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </div>

      <div className="relative z-10 viya-container mt-6 sm:mt-8 flex flex-col items-center text-center gap-4">
        <div className="flex sm:hidden items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Scroll to previous EV product"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBE0F3] dark:border-[#395F85] bg-white/90 dark:bg-[#213E5B]/90 text-[#153A59] dark:text-[#F2F7FC] shadow-sm cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono-tech text-xs font-semibold viya-muted">
            0{activeDisplayIdx + 1} / 0{EV_PRODUCTS.length}
          </span>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Scroll to next EV product"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBE0F3] dark:border-[#395F85] bg-white/90 dark:bg-[#213E5B]/90 text-[#153A59] dark:text-[#F2F7FC] shadow-sm cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <Link
          to="/ev/products/"
          className="group relative inline-flex min-h-[52px] items-center gap-4 overflow-hidden rounded-xl bg-gradient-to-r from-[#176EAD] via-[#2484C6] to-[#3199D5] px-7 sm:px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_14px_34px_-8px_rgba(23,110,173,0.6)] dark:shadow-[0_14px_36px_-6px_rgba(59,155,224,0.5)] ring-1 ring-sky-300/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-8px_rgba(49,153,213,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3199D5] focus-visible:ring-offset-2 whitespace-nowrap"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
          <span className="relative flex items-center gap-3">
            <span>View All EV Products</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white/30">
              <ArrowRight className="h-4 w-4 text-white" />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}

function EcosystemCard({
  title,
  description,
  meta,
  cta,
  index,
  reducedMotion,
}: {
  title: string;
  description: string;
  meta: (typeof ECOSYSTEM_META)[number];
  cta: string;
  index: number;
  reducedMotion: boolean;
  canHoverTilt?: boolean;
}) {
  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: VIYA_EASE }}
      className="group flex h-full flex-col justify-between pb-5 border-b border-[#CBE0F3]/80 dark:border-[#34567A]/80"
    >
      <div>
        <div className="relative mx-auto w-full max-w-[250px] lg:max-w-[270px] xl:max-w-[300px] h-64 sm:h-72 xl:h-80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-t-[140px] sm:rounded-t-[180px] rounded-b-[24px] border border-[#00A859]/35 dark:border-[#1FD17A]/35 bg-gradient-to-br from-[#176EAD]/15 to-[#00A859]/20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2.5 group-hover:translate-y-2.5"
          />
          <div className="relative z-10 h-full w-full overflow-hidden rounded-t-[140px] sm:rounded-t-[180px] rounded-b-[24px] border border-[#176EAD]/35 dark:border-[#55B5F2]/40 bg-[#10263D] shadow-[0_14px_30px_-10px_rgba(15,87,147,0.3)] transition-all duration-300 group-hover:border-[#00A859] dark:group-hover:border-[#1FD17A]">
            <SafeImage
              src={meta.showcaseImage}
              alt={meta.imageAlt}
              fallbackLabel={title}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
          </div>
        </div>

        <p className="mt-5 font-mono-tech text-[11px] font-semibold tracking-wider text-[#176EAD] dark:text-[#55B5F2]">
          {meta.indexLabel} · {meta.pillarLabel}
        </p>

        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#153A59] dark:text-[#F2F7FC] tracking-tight transition-colors duration-200 group-hover:text-[#176EAD] dark:group-hover:text-[#7AC7F8]">
            {title}
          </h3>
          <Link
            to={meta.secondaryHref}
            className="group/link inline-flex items-center gap-1 text-xs font-semibold text-[#176EAD] dark:text-[#7AC7F8] transition-colors hover:text-[#153A59] dark:hover:text-white whitespace-nowrap"
          >
            <span>{meta.secondaryLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-[#405B73] dark:text-[#D6E4F2]">
          {description}
        </p>
      </div>

      <div className="mt-4">
        <a
          href="#ev-enquiry"
          className="group/btn inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#008A48] dark:text-[#1FD17A] transition-colors hover:text-[#0F5793] dark:hover:text-[#55B5F2] whitespace-nowrap"
        >
          <span>{cta}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </a>
      </div>
    </motion.article>
  );
}

function EvEcosystemSection() {
  const sectionRef = useRef<HTMLElement>(null);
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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const orbTopY = useTransform(scrollYProgress, [0, 1], [-24, 30]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="ev-ecosystem-heading"
      className="relative w-full overflow-hidden border-y border-[#CDE0F2] dark:border-[#2F5275] bg-gradient-to-b from-[#EAF3FC] via-[#F2F8FE] to-[#E4F0FA] dark:from-[#162D46] dark:via-[#1B3552] dark:to-[#152B43] py-12 lg:py-16"
    >
      <div className="relative z-10 viya-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#CDE0F2]/80 dark:border-[#2F5275]/80">
          <div>
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: VIYA_EASE }}
              className="text-xs sm:text-sm font-semibold text-[#176EAD] dark:text-[#55B5F2]"
            >
              End-to-End EV Infrastructure
            </motion.p>
            <motion.h2
              id="ev-ecosystem-heading"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.04, ease: VIYA_EASE }}
              className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#153A59] dark:text-[#F2F7FC] leading-[1.15]"
            >
              Our Products, Solutions &amp; Network
            </motion.h2>
          </div>
          <div
            aria-hidden="true"
            className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00A859] shrink-0"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-6">
          {EV_HOME_SOLUTIONS_CARDS.map((card, index) => (
            <EcosystemCard
              key={card.title}
              title={card.title}
              description={card.description}
              cta={card.cta}
              meta={ECOSYSTEM_META[index] ?? ECOSYSTEM_META[0]}
              index={index}
              reducedMotion={reducedMotion}
              canHoverTilt={canHoverTilt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function EvPartnerBanner() {
  const reducedMotion = !!useReducedMotion();
  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: VIYA_EASE }}
      className="relative"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-3xl xl:max-w-4xl">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#176EAD] dark:text-[#55B5F2]">
            Viya EV Partner Network
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight text-[#153A59] dark:text-[#F2F7FC] leading-[1.16]">
            Be a part of our growing Revolutionising EV Charging Experience agents
          </h2>
        </div>
        <div className="shrink-0">
          <Link
            to="/ev/contact-us/"
            className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0F5793] via-[#176EAD] to-[#00A859] px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_12px_28px_-8px_rgba(23,110,173,0.58)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function EvHome() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = !!useReducedMotion();

  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % EV_HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [reducedMotion, paused, slideIdx]);

  const activeSlide = EV_HERO_SLIDES[slideIdx];
  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + EV_HERO_SLIDES.length) % EV_HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % EV_HERO_SLIDES.length);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section
        aria-label="Viya EV Solutions Hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="relative min-h-[76vh] sm:min-h-[82vh] w-full overflow-hidden bg-[#0F243A] flex items-center"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: reducedMotion ? 1 : 1.03 }}
            transition={{ duration: reducedMotion ? 0 : 1.15, ease: VIYA_EASE }}
            className="absolute inset-0 pointer-events-none will-change-transform"
          >
            {EV_HERO_SLIDES.map((slide, idx) => {
              const active = idx === slideIdx;
              return (
                <motion.div
                  key={slide.id}
                  initial={false}
                  animate={
                    reducedMotion
                      ? { opacity: active ? 1 : 0 }
                      : {
                          opacity: active ? 1 : 0,
                          scale: active ? slide.to.scale : slide.from.scale,
                          x: active ? slide.to.x : slide.from.x,
                          y: active ? slide.to.y : slide.from.y,
                        }
                  }
                  transition={{
                    opacity: { duration: 1.05, ease: VIYA_EASE },
                    scale: { duration: 6.4, ease: 'linear' },
                    x: { duration: 6.4, ease: 'linear' },
                    y: { duration: 6.4, ease: 'linear' },
                  }}
                  aria-hidden={!active}
                  className="absolute inset-0 pointer-events-none will-change-transform"
                >
                  <SafeImage
                    src={slide.src}
                    alt={slide.alt}
                    loading="eager"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {!reducedMotion && (
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 600"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            >
              <defs>
                <linearGradient id="evEnergyBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#176EAD" stopOpacity="0" />
                  <stop offset="50%" stopColor="#00A859" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#3BA3E8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M-80,470 C240,390 520,515 860,425 C1140,350 1320,440 1520,395"
                fill="none"
                stroke="url(#evEnergyBeam)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="200 1500"
                initial={{ strokeDashoffset: 1700 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M-80,145 C290,210 610,90 960,165 C1210,215 1350,135 1520,170"
                fill="none"
                stroke="url(#evEnergyBeam)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="160 1550"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: 1710 }}
                transition={{ duration: 9.5, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          )}

          {!reducedMotion && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {HERO_SPARKS.map((spark) => (
                <motion.span
                  key={spark.id}
                  style={{
                    left: spark.left,
                    top: spark.top,
                    width: spark.size,
                    height: spark.size,
                  }}
                  animate={{
                    y: [0, -spark.dy, -spark.dy * 1.4],
                    x: [0, spark.dx, spark.dx * 0.6],
                    opacity: [0, 0.85, 0],
                    scale: [0.6, 1.15, 0.7],
                  }}
                  transition={{
                    duration: spark.dur,
                    delay: spark.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.85)]"
                />
              ))}
            </div>
          )}

          <motion.div
            aria-hidden="true"
            animate={reducedMotion ? undefined : { opacity: [0.45, 0.75, 0.45], scale: [1, 1.08, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#3199D5]/22 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071525]/92 via-[#0C2138]/76 to-[#071525]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#071525]/88 via-transparent to-[#071525]/40"
          />
        </div>

        <div className="relative z-10 viya-container py-10 sm:py-16 lg:py-24 w-full">
          <div className="min-h-[260px] sm:min-h-[300px] lg:min-h-[310px] flex flex-col justify-center">
            <HeroSlideTypography slide={activeSlide} reducedMotion={reducedMotion} />
          </div>

          <div className="mt-8 sm:mt-10 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="EV hero slides">
              {EV_HERO_SLIDES.map((s, idx) => {
                const isActive = idx === slideIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show slide ${idx + 1}: ${s.heading}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`group relative h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-12 bg-white/30'
                        : 'w-6 bg-white/25 hover:bg-white/45'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="evHeroSlideIndicator"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3199D5] to-[#00A859]"
                        transition={{ duration: 0.35, ease: VIYA_EASE }}
                      />
                    )}
                  </button>
                );
              })}
              <span className="ml-2 font-mono-tech text-xs font-semibold text-sky-200/85 tabular-nums">
                0{slideIdx + 1} / 0{EV_HERO_SLIDES.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:border-sky-300/60 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:border-sky-300/60 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <PopularEvProductsSection />
      <EnergyDividerLine variant="ev" />
      <EvEcosystemSection />

      <section className="relative py-16 lg:py-24 viya-surface overflow-hidden">
        <div className="relative z-10 viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <DirectionalReveal direction="left" className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex self-start items-center gap-2 text-xs font-bold tracking-wider uppercase viya-primary-text">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Safety-First Engineering</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.12] tracking-tight viya-heading">
                Let's find{' '}
                <span className="bg-gradient-to-r from-[#176EAD] via-[#3199D5] to-[#00A859] bg-clip-text text-transparent">
                  EV Products
                </span>{' '}
                that's perfect for you
              </h2>
              <p className="mt-4 text-base sm:text-[17px] leading-relaxed viya-body">
                {EV_SAFETY_DESC}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/ev/contact-us/"
                  className="inline-flex items-center gap-2 rounded-full viya-btn-primary px-6 py-3.5 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Chat With An Expert</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/ev/products/"
                  className="inline-flex items-center gap-2 rounded-full viya-btn-outline dark:text-sky-200 dark:border-sky-300/45 px-6 py-3.5 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Compare Technical Specs</span>
                </Link>
              </div>
            </DirectionalReveal>

            <DirectionalReveal direction="right" className="lg:col-span-6">
              <motion.div
                whileHover={reducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.35, ease: VIYA_EASE }}
                className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#0A1D33] via-[#122D4A] to-[#174877] p-5 sm:p-7 flex flex-col justify-between shadow-xl"
              >
                <ParallaxFrame offset={14} className="pointer-events-none absolute inset-0">
                  <SafeImage
                    src="/assets/ev/ev-hero-banner.jpg"
                    alt=""
                    className="h-full w-full object-cover opacity-25 transition-transform duration-700 group-hover:scale-105"
                  />
                </ParallaxFrame>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(56,189,248,0.28),transparent_62%)]"
                />
                <div className="relative z-10 flex items-center justify-center gap-3 text-xs font-semibold text-sky-200">
                  <span className="uppercase tracking-wider">Safety Validated</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tech text-sky-200/85">IEC 61851</span>
                </div>

                <div className="relative z-10 my-2 flex flex-1 min-h-0 items-center justify-center">
                  <SafeImage
                    src="/assets/ev/products/dc-ccs2-charger-detail.png"
                    alt="Viya EV DC CCS2 Fast Charger"
                    className="max-h-full w-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/15 pt-3 text-xs text-sky-100">
                  <span className="font-semibold text-white">DC CCS2 · AC Type-2 · Combo</span>
                  <span className="font-mono-tech text-sky-200">3.3 kW – 240 kW</span>
                </div>
              </motion.div>
            </DirectionalReveal>
          </div>

          <div className="mt-14 pt-10 border-t viya-border space-y-12">
            {/* 2. EV Products – Open Asymmetrical Hardware Showcase */}
            {EV_HIGHLIGHTS[0] && (
              <DirectionalReveal direction="up">
                <article className="group grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center pb-10 border-b border-[#DFECF7] dark:border-[#34567A]">
                  <div className="md:col-span-4 lg:col-span-4 flex justify-center">
                    <div className="relative w-40 min-[375px]:w-44 sm:w-48 lg:w-52 xl:w-56 aspect-square overflow-hidden rounded-full border-2 border-[#00A859]/40 dark:border-[#1FD17A]/40 ring-4 ring-[#176EAD]/15 dark:ring-[#55B5F2]/20 bg-[#10263D] shadow-[0_14px_30px_-10px_rgba(15,87,147,0.26)]">
                      <SafeImage
                        src={HIGHLIGHT_CARDS_META[0].image}
                        alt={HIGHLIGHT_CARDS_META[0].imageAlt}
                        fallbackLabel={EV_HIGHLIGHTS[0].title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-8 lg:col-span-8">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#176EAD] dark:text-[#7AC7F8]">
                      {HIGHLIGHT_CARDS_META[0].category}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-[1.65rem] font-extrabold tracking-tight viya-heading">
                      {EV_HIGHLIGHTS[0].title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed viya-body max-w-2xl xl:max-w-3xl">
                      {EV_HIGHLIGHTS[0].description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs viya-muted">
                      {HIGHLIGHT_CARDS_META[0].highlights.map((hl) => (
                        <span key={hl} className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#00A859] dark:text-[#1FD17A]" />
                          <span>{hl}</span>
                        </span>
                      ))}
                    </div>
                    <div className="mt-5">
                      <Link
                        to={HIGHLIGHT_CARDS_META[0].to}
                        className="group/cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0F5793] to-[#176EAD] px-5 py-2 text-xs sm:text-sm font-bold text-white transition-all hover:brightness-110 whitespace-nowrap"
                      >
                        <span>{HIGHLIGHT_CARDS_META[0].ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </DirectionalReveal>
            )}

            {/* 3. Top Rated Products – Reversed Composition with Rating Indicator */}
            {EV_HIGHLIGHTS[1] && (
              <DirectionalReveal direction="up" delay={0.05}>
                <article className="group grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center pb-10 border-b border-[#DFECF7] dark:border-[#34567A]">
                  <div className="md:col-span-8 lg:col-span-8 order-2 md:order-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#008A48] dark:text-[#1FD17A]">
                        {HIGHLIGHT_CARDS_META[1].category}
                      </p>
                      <span
                        aria-label="Top rated EV charging solutions"
                        className="inline-flex items-center gap-0.5 text-amber-500 dark:text-amber-400"
                      >
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <Star key={starIdx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-[1.65rem] font-extrabold tracking-tight viya-heading">
                      {EV_HIGHLIGHTS[1].title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed viya-body max-w-2xl xl:max-w-3xl">
                      {EV_HIGHLIGHTS[1].description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs viya-muted">
                      {HIGHLIGHT_CARDS_META[1].highlights.map((hl) => (
                        <span key={hl} className="inline-flex items-center gap-1.5">
                          <Star className="h-3.5 w-3.5 shrink-0 text-[#176EAD] dark:text-[#55B5F2]" />
                          <span>{hl}</span>
                        </span>
                      ))}
                    </div>
                    <div className="mt-5">
                      <Link
                        to={HIGHLIGHT_CARDS_META[1].to}
                        className="group/cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#176EAD] to-[#00A859] px-5 py-2 text-xs sm:text-sm font-bold text-white transition-all hover:brightness-110 whitespace-nowrap"
                      >
                        <span>{HIGHLIGHT_CARDS_META[1].ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                  <div className="md:col-span-4 lg:col-span-4 order-1 md:order-2 flex justify-center">
                    <div className="relative w-40 min-[375px]:w-44 sm:w-48 lg:w-52 xl:w-56 aspect-square overflow-hidden rounded-full border-2 border-[#00A859]/40 dark:border-[#1FD17A]/40 ring-4 ring-[#176EAD]/15 dark:ring-[#55B5F2]/20 bg-[#10263D] shadow-[0_14px_30px_-10px_rgba(15,87,147,0.26)]">
                      <SafeImage
                        src={HIGHLIGHT_CARDS_META[1].image}
                        alt={HIGHLIGHT_CARDS_META[1].imageAlt}
                        fallbackLabel={EV_HIGHLIGHTS[1].title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    </div>
                  </div>
                </article>
              </DirectionalReveal>
            )}

            {/* 4. Legit Products – Authenticity & Certification Trust Section */}
            {EV_HIGHLIGHTS[2] && (
              <DirectionalReveal direction="up" delay={0.1}>
                <article className="group grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
                  <div className="md:col-span-4 lg:col-span-4 flex justify-center">
                    <div className="relative w-40 min-[375px]:w-44 sm:w-48 lg:w-52 xl:w-56 aspect-square overflow-hidden rounded-full border-2 border-[#00A859]/40 dark:border-[#1FD17A]/40 ring-4 ring-[#176EAD]/15 dark:ring-[#55B5F2]/20 bg-[#10263D] shadow-[0_14px_30px_-10px_rgba(15,87,147,0.26)]">
                      <SafeImage
                        src={HIGHLIGHT_CARDS_META[2].image}
                        alt={HIGHLIGHT_CARDS_META[2].imageAlt}
                        fallbackLabel={EV_HIGHLIGHTS[2].title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-8 lg:col-span-8">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#176EAD] dark:text-[#7AC7F8]">
                      <BadgeCheck className="h-4 w-4 text-[#00A859] dark:text-[#1FD17A]" />
                      <span>{HIGHLIGHT_CARDS_META[2].category}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-[1.65rem] font-extrabold tracking-tight viya-heading">
                      {EV_HIGHLIGHTS[2].title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed viya-body max-w-2xl xl:max-w-3xl">
                      {EV_HIGHLIGHTS[2].description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs viya-muted">
                      {HIGHLIGHT_CARDS_META[2].highlights.map((hl) => (
                        <span key={hl} className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#00A859] dark:text-[#1FD17A]" />
                          <span>{hl}</span>
                        </span>
                      ))}
                    </div>
                    <div className="mt-5">
                      <Link
                        to={HIGHLIGHT_CARDS_META[2].to}
                        className="group/cta inline-flex items-center gap-2 rounded-full border border-[#176EAD] dark:border-[#55B5F2] px-5 py-2 text-xs sm:text-sm font-bold text-[#176EAD] dark:text-[#7AC7F8] transition-all hover:bg-[#176EAD] hover:text-white dark:hover:bg-[#55B5F2] dark:hover:text-[#0B1B2B] whitespace-nowrap"
                      >
                        <span>{HIGHLIGHT_CARDS_META[2].ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </DirectionalReveal>
            )}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden pt-16 pb-14 lg:pt-20 lg:pb-16 border-t viya-border bg-gradient-to-r from-[#F4FAFF] via-[#ECF8F3] to-[#E6F4FE] dark:from-[#1B344D] dark:via-[#22415E] dark:to-[#1B344D]">
        {/* Layered Curved Wave Background inspired by reference, using EV Blue/Green palette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="ev-partner-wave-base" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
              <stop offset="55%" stopColor="currentColor" stopOpacity="0.92" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.86" />
            </linearGradient>
          </defs>

          {/* Upper subtle accent rim wave */}
          <path
            d="M0,18 C280,52 620,26 960,12 C1190,2 1340,14 1440,34 L1440,240 L0,240 Z"
            className="fill-[#BBE0F7]/70 dark:fill-[#1D4872]/65"
          />

          {/* Main sweeping wave body */}
          <path
            d="M0,28 C300,60 660,34 1000,18 C1220,8 1350,20 1440,42 L1440,240 L0,240 Z"
            className="fill-[#EDF6FD] dark:fill-[#193554]"
          />

          {/* Right-side sweeping layered curve 1 */}
          <path
            d="M930,240 C1030,148 1190,94 1440,78 L1440,240 Z"
            className="fill-[#D7ECFA]/75 dark:fill-[#144466]/65"
          />

          {/* Right-side sweeping layered curve 2 */}
          <path
            d="M1065,240 C1150,172 1280,128 1440,114 L1440,240 Z"
            className="fill-[#C5E7E4]/65 dark:fill-[#0F4D5A]/60"
          />
        </svg>

        {/* Subtle EV radial glow on left/right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(49,153,213,0.16)_0%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,transparent_72%)]"
        />

        <div className="relative z-10 viya-container">
          <EvPartnerBanner />
        </div>
      </section>

      <NumbersSection variant="ev" />

      <section id="ev-enquiry" className="py-16 lg:py-24 viya-surface">
        <div className="viya-container">
          <ClipReveal className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold viya-primary-text">Direct EV Enquiry</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold viya-heading">
              Connect with Viya EV Solutions
            </h2>
          </ClipReveal>
          <InquiryForm division="ev" hideContactInfo />
        </div>
      </section>
    </div>
  );
}
