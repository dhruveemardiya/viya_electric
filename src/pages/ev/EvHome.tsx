import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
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

import heroHighwayImg from '../../assets/images/ev_hero_fast_charge_highway_1797244505307.webp';
import heroHighwaySmImg from '../../assets/images/ev_hero_fast_charge_highway_1797244505307-sm.webp';
import heroGarageImg from '../../assets/images/ev_hero_smart_garage_charger_1797244504920.webp';
import heroGarageSmImg from '../../assets/images/ev_hero_smart_garage_charger_1797244504920-sm.webp';
import ecoProductsImg from '../../assets/images/ev_ecosystem_products_1797419501256.webp';
import ecoProductsSmImg from '../../assets/images/ev_ecosystem_products_1797419501256-sm.webp';
import ecoSolutionsImg from '../../assets/images/ev_ecosystem_solutions_1797419501670.webp';
import ecoSolutionsSmImg from '../../assets/images/ev_ecosystem_solutions_1797419501670-sm.webp';
import ecoDistributorImg from '../../assets/images/ev_ecosystem_distributor_1797419499881.webp';
import ecoDistributorSmImg from '../../assets/images/ev_ecosystem_distributor_1797419499881-sm.webp';
import ecoStationsImg from '../../assets/images/ev_ecosystem_stations_1797419500942.webp';
import ecoStationsSmImg from '../../assets/images/ev_ecosystem_stations_1797419500942-sm.webp';
import highlightHardwareImg from '../../assets/images/ev_highlight_hardware_1797419502264.webp';
import highlightShowcaseImg from '../../assets/images/division_ev_showcase_1797416547985.webp';
import highlightCertifiedImg from '../../assets/images/ev_highlight_certified_1797419502005.webp';

const EV_SAFETY_DESC =
  "Our business's guiding principle is safety. Independent, third-party safety certification organisations assessed and validated our entire EV charging portfolio to the highest safety requirements.";

const EV_HERO_SLIDES = [
  {
    id: 'highway-plaza',
    src: heroHighwayImg,
    srcSet: `${heroHighwaySmImg} 768w, ${heroHighwayImg} 1376w`,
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
    srcSet: `${heroGarageSmImg} 768w, ${heroGarageImg} 1376w`,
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

const ECOSYSTEM_META = [
  {
    indexLabel: '01',
    pillarLabel: 'Products · AC & DC',
    showcaseImage: ecoProductsImg,
    showcaseSrcSet: `${ecoProductsSmImg} 560w, ${ecoProductsImg} 960w`,
    imageAlt: 'Viya EV commercial AC wallbox and floor-standing DC fast chargers in studio display',
    secondaryHref: '/ev/products/',
    secondaryLabel: 'Explore Products',
  },
  {
    indexLabel: '02',
    pillarLabel: 'Solutions · Infrastructure',
    showcaseImage: ecoSolutionsImg,
    showcaseSrcSet: `${ecoSolutionsSmImg} 560w, ${ecoSolutionsImg} 960w`,
    imageAlt: 'Electric vehicle connected to smart architectural wallbox charging station',
    secondaryHref: '/ev/products/',
    secondaryLabel: 'View Solutions',
  },
  {
    indexLabel: '03',
    pillarLabel: 'Network · Distribution',
    showcaseImage: ecoDistributorImg,
    showcaseSrcSet: `${ecoDistributorSmImg} 560w, ${ecoDistributorImg} 960w`,
    imageAlt: 'Modern electric vehicle dealership and EV charging distribution hub',
    secondaryHref: '/ev/contact-us/',
    secondaryLabel: 'Partner Details',
  },
  {
    indexLabel: '04',
    pillarLabel: 'Network · Charging Stations',
    showcaseImage: ecoStationsImg,
    showcaseSrcSet: `${ecoStationsSmImg} 560w, ${ecoStationsImg} 960w`,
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
        className="max-w-xl lg:max-w-2xl xl:max-w-[44rem]"
      >
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.36, delay: reducedMotion ? 0 : 0.02, ease: VIYA_EASE }}
          className="inline-flex items-center rounded-full border border-[#00A651]/25 bg-white/90 px-3.5 py-1 text-xs sm:text-sm font-semibold tracking-wider text-[#04783B] shadow-sm backdrop-blur-md"
        >
          {slide.eyebrow}
        </motion.p>

        <h1 className="mt-3 font-display text-[1.7rem] min-[375px]:text-3xl sm:text-[2.75rem] lg:text-[3.45rem] xl:text-[3.8rem] font-extrabold leading-[1.1] tracking-tight text-balance text-[#0B3B24]">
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
          className="mt-4 text-base sm:text-xl max-w-lg lg:max-w-xl leading-relaxed font-medium text-[#214633]"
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
              className="group relative inline-flex min-h-[44px] items-center gap-2 overflow-hidden rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 whitespace-nowrap bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] hover:brightness-105 shadow-[0_12px_28px_-8px_rgba(0,166,81,0.44)]"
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
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#BFE5CC] bg-white/95 hover:bg-white hover:border-[#00A651] text-[#0B3B24] shadow-sm backdrop-blur-md px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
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
        className={`pointer-events-none absolute inset-x-6 top-6 bottom-8 rounded-tl-[36px] rounded-br-[36px] border border-[#00A651]/20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? 'rotate-0 scale-[1.04]' : '-rotate-3 scale-100'
          }`}
        style={{
          background:
            'linear-gradient(155deg, rgba(118,200,34,0.09) 0%, rgba(0,166,81,0.12) 55%, rgba(13,148,136,0.07) 100%)',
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
          className="text-[#00A651]/28"
        />
        <circle
          cx="130"
          cy="118"
          r="52"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="text-[#76C822]/32"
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
        className={`group relative transition-[transform,opacity,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${calmDimClass} ${isActive ? '-translate-y-2.5 scale-[1.03] z-20' : 'translate-y-0 scale-100 z-10'
          }`}
      >
        <div
          className={`relative flex flex-col overflow-hidden rounded-tl-[52px] rounded-tr-[14px] rounded-br-[52px] rounded-bl-[14px] border-[1.5px] p-3 transition-[border-color,box-shadow] duration-300 ${isActive
            ? 'border-[#00A651] shadow-[0_26px_54px_-14px_rgba(0,166,81,0.3)]'
            : 'border-[#BFE5CC] shadow-[0_14px_34px_-14px_rgba(4,120,59,0.14)]'
            } bg-gradient-to-b from-white via-[#F8FDFA] to-[#ECF8F0]`}
        >
          <Link
            to={`/ev/products/${product.slug}`}
            tabIndex={isDuplicate ? -1 : 0}
            aria-label={`View details for ${product.name}`}
            className="relative block w-full focus-visible:outline-none"
          >
            <div
              className="relative flex h-[238px] sm:h-[264px] lg:h-[280px] w-full items-center justify-center overflow-hidden rounded-tl-[44px] rounded-tr-[10px] bg-gradient-to-b from-[#EAF8EF] via-[#FFFFFF] to-[#DCF3E4] transition-colors duration-300"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 87%, 0 100%)' }}
            >
              <ArcGeometricBackdrop isActive={isActive} />

              <div className="relative z-10 flex h-full w-full items-center justify-center p-2.5 sm:p-3">
                <SafeImage
                  src={product.detailImage}
                  alt={product.fullTitle}
                  loading="eager"
                  className={`h-full w-full object-contain drop-shadow-[0_18px_26px_rgba(4,120,59,0.18)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? '-translate-y-1.5 scale-[1.09]' : 'scale-[1.01]'
                    }`}
                />
              </div>
            </div>

            <div
              aria-hidden="true"
              className={`pointer-events-none -mt-3 mx-3 h-[3px] origin-left rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] transition-all duration-500 ${isActive ? 'opacity-100 scale-x-100' : 'opacity-45 scale-x-75'
                }`}
              style={{ transform: 'rotate(-2.4deg)' }}
            />
          </Link>

          <div className="relative z-10 flex flex-1 flex-col justify-between px-4 sm:px-5 pt-4 pb-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold text-[#009E4D]">
                <span>{product.category} Series</span>
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
                <span className="font-mono-tech">{product.powerRange}</span>
              </div>

              <h3 className="mt-1.5 font-display text-lg sm:text-[1.3rem] font-extrabold tracking-tight leading-snug text-[#0B3B24]">
                <Link
                  to={`/ev/products/${product.slug}`}
                  tabIndex={isDuplicate ? -1 : 0}
                  className="transition-colors duration-200 hover:text-[#00A651]"
                >
                  {product.name}
                </Link>
              </h3>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[#D8EFE0] flex items-center justify-between gap-3">
              <Link
                to={`/ev/products/${product.slug}`}
                tabIndex={isDuplicate ? -1 : 0}
                className={`group/cta inline-flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-300 ease-out whitespace-nowrap ${isActive
                  ? 'bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] text-white shadow-[0_12px_26px_-8px_rgba(0,166,81,0.5)]'
                  : 'border border-[#00A651]/28 bg-[#EAF8EF] text-[#04783B] hover:border-transparent hover:bg-gradient-to-r hover:from-[#04783B] hover:to-[#00A651] hover:text-white'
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
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#00A651]/[0.06] to-transparent"
      />

      <div className="relative z-10 viya-container">
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="text-sm font-semibold text-[#00A651]"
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
            className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#0B3B24]"
          >
            Popular EV Products
          </motion.h2>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, delay: 0.14, ease: VIYA_EASE }}
            className="mx-auto mt-5 h-[3px] w-20 origin-center rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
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
              className="hidden sm:inline-flex absolute left-4 lg:left-7 top-1/2 -translate-y-1/2 z-40 h-11 w-11 items-center justify-center rounded-xl border border-[#BFE5CC] bg-white/95 backdrop-blur-md text-[#0B3B24] shadow-md transition-all duration-200 hover:scale-105 hover:border-[#00A651] hover:text-[#00A651] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Scroll to next EV product"
              className="hidden sm:inline-flex absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 z-40 h-11 w-11 items-center justify-center rounded-xl border border-[#BFE5CC] bg-white/95 backdrop-blur-md text-[#0B3B24] shadow-md transition-all duration-200 hover:scale-105 hover:border-[#00A651] hover:text-[#00A651] cursor-pointer"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#BFE5CC] bg-white/95 text-[#0B3B24] shadow-sm cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Scroll to next EV product"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#BFE5CC] bg-white/95 text-[#0B3B24] shadow-sm cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <Link
          to="/ev/products/"
          className="group relative inline-flex min-h-[52px] items-center gap-4 overflow-hidden rounded-xl bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] px-7 sm:px-8 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_14px_34px_-8px_rgba(0,166,81,0.48)] ring-1 ring-emerald-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-8px_rgba(0,166,81,0.62)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A651] focus-visible:ring-offset-2 whitespace-nowrap"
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

function RectangularImageReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = !!useReducedMotion();
  const isInView = useInView(containerRef, { once: true, amount: 0.12 });

  return (
    <div ref={containerRef} className={className}>
      {reducedMotion ? (
        <div className="h-full w-full">{children}</div>
      ) : (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0, y: 14 }}
          animate={
            isInView
              ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 }
              : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0, y: 14 }
          }
          transition={{ duration: 0.72, delay, ease: VIYA_EASE }}
          className="h-full w-full will-change-[clip-path,transform,opacity]"
        >
          {children}
        </motion.div>
      )}
    </div>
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
      className="group flex h-full flex-col justify-between pb-5 border-b border-[#BFE5CC]/90"
    >
      <div>
        <RectangularImageReveal
          delay={index * 0.08}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#BFE5CC] bg-[#0B3B24] transition-colors duration-300 group-hover:border-[#00A651]"
        >
          <SafeImage
            src={meta.showcaseImage}
            srcSet={meta.showcaseSrcSet}
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 24vw"
            alt={meta.imageAlt}
            fallbackLabel={title}
            loading="eager"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </RectangularImageReveal>

        <p className="mt-4 font-mono-tech text-[11px] font-semibold tracking-wider text-[#009E4D]">
          {meta.pillarLabel}
        </p>

        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0B3B24] tracking-tight transition-colors duration-200 group-hover:text-[#00A651]">
            {title}
          </h3>
          <Link
            to={meta.secondaryHref}
            className="group/link inline-flex items-center gap-1 text-xs font-semibold text-[#04783B] transition-colors hover:text-[#00A651] whitespace-nowrap"
          >
            <span>{meta.secondaryLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-[#234634]">
          {description}
        </p>
      </div>

      <div className="mt-4">
        <a
          href="#ev-enquiry"
          className="group/btn inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#009E4D] transition-colors hover:text-[#04783B] whitespace-nowrap"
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

  return (
    <section
      ref={sectionRef}
      aria-labelledby="ev-ecosystem-heading"
      className="relative w-full overflow-hidden border-y border-[#BFE5CC] bg-gradient-to-b from-[#ECF8F0] via-[#F5FCF7] to-[#E4F5EA] py-12 lg:py-16"
    >
      <div className="relative z-10 viya-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#BFE5CC]/85">
          <div>
            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: VIYA_EASE }}
              className="text-xs sm:text-sm font-semibold text-[#00A651]"
            >
              End-to-End EV Infrastructure
            </motion.p>
            <motion.h2
              id="ev-ecosystem-heading"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.04, ease: VIYA_EASE }}
              className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0B3B24] leading-[1.15]"
            >
              Our Products, Solutions &amp; Network
            </motion.h2>
          </div>
          <div
            aria-hidden="true"
            className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] shrink-0"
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
      className="relative overflow-hidden rounded-3xl border border-[#BFE5CC] bg-gradient-to-br from-[#EDF9F1] via-[#F6FCF8] to-[#E2F4E9] px-6 py-8 sm:px-10 sm:py-11 shadow-[0_22px_54px_-22px_rgba(4,120,59,0.18)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#76C822]/14 blur-3xl"
      />
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-3xl xl:max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00A651]/25 bg-white/90 px-3.5 py-1 text-xs font-bold tracking-wider uppercase text-[#04783B]">
            <span>Viya EV Partner Network</span>
          </div>
          <h2 className="mt-3.5 font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight text-[#0B3B24] leading-[1.16]">
            Be a part of our growing Revolutionising EV Charging Experience agents
          </h2>
        </div>
        <div className="shrink-0">
          <Link
            to="/ev/contact-us/"
            className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] px-7 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_12px_28px_-8px_rgba(0,166,81,0.52)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 whitespace-nowrap"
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
        className="relative min-h-[76vh] sm:min-h-[82vh] w-full overflow-hidden flex items-center bg-gradient-to-br from-[#FFFFFF] via-[#F4FBF6] to-[#E5F6EC]"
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
                    srcSet={slide.srcSet}
                    sizes="100vw"
                    alt={slide.alt}
                    priority={idx === 0}
                    className="h-full w-full object-cover object-center sm:object-[64%_center] brightness-[1.03] contrast-[1.06] saturate-[1.08]"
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
              className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            >
              <defs>
                <linearGradient id="evEnergyBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#04783B" stopOpacity="0" />
                  <stop offset="50%" stopColor="#00A651" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#76C822" stopOpacity="0" />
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

          <>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.96)_0%,rgba(244,251,246,0.92)_56%,rgba(232,247,238,0.74)_76%,rgba(220,245,230,0.28)_92%,rgba(220,245,230,0.10)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.95)_0%,rgba(244,251,246,0.88)_36%,rgba(232,247,238,0.62)_52%,rgba(220,245,230,0.16)_68%,transparent_84%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FFFFFF]/72 via-[#F4FBF6]/20 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#EBF8EF]/78 via-[#EBF8EF]/22 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(118,200,34,0.15),rgba(0,166,81,0.08)_50%,transparent_75%)]"
            />
          </>
        </div>

        <div className="relative z-10 viya-container py-10 sm:py-16 lg:py-24 w-full">
          <div className="min-h-[260px] sm:min-h-[300px] lg:min-h-[310px] flex flex-col justify-center">
            <HeroSlideTypography slide={activeSlide} reducedMotion={reducedMotion} />
          </div>

          <div className="mt-8 sm:mt-10 flex items-center justify-between gap-4 border-t pt-5 border-[#00A651]/18">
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
                        ? 'w-12 bg-[#BFE5CC]'
                        : 'w-6 bg-[#CBEAD6] hover:bg-[#00A651]/55'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="evHeroSlideIndicator"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
                        transition={{ duration: 0.35, ease: VIYA_EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#BFE5CC] bg-white/95 text-[#0B3B24] shadow-sm hover:border-[#00A651] hover:bg-[#00A651] hover:text-white backdrop-blur-md transition-all cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#BFE5CC] bg-white/95 text-[#0B3B24] shadow-sm hover:border-[#00A651] hover:bg-[#00A651] hover:text-white backdrop-blur-md transition-all cursor-pointer"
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

      <section
        id="ev-perfect-products"
        className="relative py-16 lg:py-24 bg-gradient-to-b from-[#FFFFFF] via-[#F5FCF7] to-[#EBF8EF] overflow-hidden"
      >
        <div className="relative z-10 viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <DirectionalReveal direction="left" className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex self-start items-center gap-2 rounded-full border border-[#BFE5CC] bg-white/95 px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase text-[#04783B] shadow-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#00A651]" />
                <span>Safety-First Engineering</span>
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.7rem] xl:text-[2.95rem] font-extrabold leading-[1.12] tracking-tight text-[#0B3B24]">
                Let's find{' '}
                <span className="bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] bg-clip-text text-transparent">
                  EV Products
                </span>{' '}
                that's perfect for you
              </h2>
              <p className="mt-4 max-w-2xl text-base sm:text-[17.5px] lg:text-[18px] leading-[1.72] text-[#214633]">
                {EV_SAFETY_DESC}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/ev/contact-us/"
                  className="group inline-flex items-center gap-2 rounded-full viya-btn-primary px-6 py-3.5 text-sm font-semibold whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(0,166,81,0.5)]"
                >
                  <span>Chat With An Expert</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/ev/products/"
                  className="inline-flex items-center gap-2 rounded-full viya-btn-outline px-6 py-3.5 text-sm font-semibold whitespace-nowrap"
                >
                  <span>Compare Technical Specs</span>
                </Link>
              </div>
            </DirectionalReveal>

            <DirectionalReveal direction="right" className="lg:col-span-6">
              <motion.div
                whileHover={reducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.35, ease: VIYA_EASE }}
                className="group relative w-full h-[300px] sm:h-[360px] lg:h-[390px] xl:h-[420px] rounded-2xl overflow-hidden border border-[#BFE5CC] bg-gradient-to-br from-[#ECF8EF] via-[#F8FDFA] to-[#DCF2E3] p-4 sm:p-5 flex flex-col justify-between shadow-[0_18px_42px_-18px_rgba(4,120,59,0.22)]"
              >
                <ParallaxFrame offset={12} className="pointer-events-none absolute inset-0">
                  <SafeImage
                    src="/assets/ev/ev-hero-banner.webp"
                    srcSet="/assets/ev/ev-hero-banner-sm.webp 720w, /assets/ev/ev-hero-banner.webp 1440w"
                    sizes="(max-width: 1023px) 94vw, 48vw"
                    alt=""
                    className="h-full w-full object-cover object-center opacity-45 transition-transform duration-700 group-hover:scale-105"
                  />
                </ParallaxFrame>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#ECF8EF]/90 via-[#ECF8EF]/40 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#ECF8EF]/94 via-[#ECF8EF]/45 to-transparent"
                />
                <div className="relative z-10 flex items-center justify-center gap-3 text-xs font-semibold text-[#0B3B24]">
                  <span className="uppercase tracking-wider">Safety Validated</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tech text-[#04783B]">IEC 61851</span>
                </div>

                <div className="relative z-10 my-1 flex flex-1 min-h-0 items-center justify-center">
                  <SafeImage
                    src="/assets/ev/products/dc-ccs2-charger-detail.webp"
                    alt="Viya EV DC CCS2 Fast Charger"
                    className="h-full max-h-[215px] sm:max-h-[270px] lg:max-h-[295px] xl:max-h-[320px] w-auto object-contain drop-shadow-[0_18px_30px_rgba(4,120,59,0.24)] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3 border-t border-[#00A651]/20 pt-2.5 text-xs text-[#214633]">
                  <span className="font-semibold text-[#0B3B24]">DC CCS2 · AC Type-2 · Combo</span>
                  <span className="font-mono-tech font-semibold text-[#009E4D]">3.3 kW – 240 kW</span>
                </div>
              </motion.div>
            </DirectionalReveal>
          </div>

          <div className="mt-12 lg:mt-14 pt-10 lg:pt-12 border-t border-[#BFE5CC]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8 items-stretch md:[&>*:last-child]:col-span-2 md:[&>*:last-child]:mx-auto md:[&>*:last-child]:w-full md:[&>*:last-child]:max-w-[calc(50%-0.75rem)] lg:[&>*:last-child]:col-span-1 lg:[&>*:last-child]:max-w-none">
              {[
                { key: 'top-rated', idx: 1, orderDelay: 0 },
                { key: 'ev-products', idx: 0, orderDelay: 0.1 },
                { key: 'legit-products', idx: 2, orderDelay: 0.2 },
              ].map(({ key, idx, orderDelay }) => {
                const highlight = EV_HIGHLIGHTS[idx];
                const meta = HIGHLIGHT_CARDS_META[idx];
                if (!highlight || !meta) return null;

                return (
                  <motion.article
                    key={key}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.55, delay: orderDelay, ease: VIYA_EASE }}
                    className="group flex h-full flex-col rounded-2xl border border-[#BFE5CC] bg-white/95 p-5 sm:p-6 shadow-[0_14px_34px_-16px_rgba(4,120,59,0.14)] transition-colors duration-300 hover:border-[#00A651]"
                  >
                    <RectangularImageReveal
                      delay={orderDelay + 0.06}
                      className="relative h-[168px] sm:h-[180px] lg:h-[184px] w-full overflow-hidden rounded-xl border border-[#BFE5CC] bg-[#0B3B24]"
                    >
                      <SafeImage
                        src={meta.image}
                        alt={meta.imageAlt}
                        fallbackLabel={highlight.title}
                        loading="eager"
                        sizes="(max-width: 767px) 90vw, (max-width: 1023px) 44vw, 28vw"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </RectangularImageReveal>

                    <div className="mt-5 flex flex-1 flex-col">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {key === 'legit-products' ? (
                          <div className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold uppercase tracking-wider text-[#04783B]">
                            <BadgeCheck className="h-4 w-4 text-[#00A651] shrink-0" />
                            <span>{meta.category}</span>
                          </div>
                        ) : (
                          <p
                            className={`text-xs sm:text-[13px] font-semibold uppercase tracking-wider ${
                              key === 'top-rated' ? 'text-[#009E4D]' : 'text-[#04783B]'
                            }`}
                          >
                            {meta.category}
                          </p>
                        )}
                        {key === 'top-rated' && (
                          <span
                            aria-label="Top rated EV charging solutions"
                            className="inline-flex items-center gap-0.5 text-[#76C822]"
                          >
                            {[0, 1, 2, 3, 4].map((starIdx) => (
                              <Star key={starIdx} className="h-3.5 w-3.5 fill-current" />
                            ))}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-display text-xl sm:text-[1.42rem] lg:text-[1.48rem] font-extrabold tracking-tight leading-snug text-[#0B3B24]">
                        {highlight.title}
                      </h3>

                      <p className="mt-2.5 text-[15px] sm:text-base leading-[1.68] text-[#214633]">
                        {highlight.description}
                      </p>

                      <div className="mt-4 flex flex-col gap-2.5 text-[13px] sm:text-sm font-medium text-[#1A4D33]">
                        {meta.highlights.map((hl) => (
                          <span key={hl} className="inline-flex items-center gap-2">
                            {key === 'top-rated' ? (
                              <Star className="h-4 w-4 shrink-0 text-[#76C822]" />
                            ) : key === 'legit-products' ? (
                              <ShieldCheck className="h-4 w-4 shrink-0 text-[#00A651]" />
                            ) : (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00A651]" />
                            )}
                            <span>{hl}</span>
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-6">
                        <Link
                          to={meta.to}
                          className={`group/cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                            key === 'legit-products'
                              ? 'border border-[#00A651] text-[#04783B] hover:bg-[#00A651] hover:text-white'
                              : key === 'top-rated'
                                ? 'bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] text-white hover:brightness-110'
                                : 'bg-gradient-to-r from-[#04783B] to-[#0D9488] text-white hover:brightness-110'
                          }`}
                        >
                          <span>{meta.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="ev-partner-network"
        className="relative py-14 sm:py-16 lg:py-20 border-t border-[#BFE5CC] bg-gradient-to-b from-[#FFFFFF] via-[#F7FCF8] to-[#EEF9F1]"
      >
        <div className="relative z-10 viya-container">
          <EvPartnerBanner />
        </div>
      </section>

      <NumbersSection variant="ev" />

      <section id="ev-enquiry" className="py-16 lg:py-24 bg-gradient-to-b from-[#F4FBF6] via-[#FFFFFF] to-[#EBF8EF]">
        <div className="viya-container">
          <ClipReveal className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#00A651]">
              Direct EV Enquiry
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B24]">
              Connect with Viya EV Solutions
            </h2>
            <div className="mx-auto mt-3.5 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]" />
          </ClipReveal>
          <div className="mx-auto max-w-5xl rounded-3xl border border-[#BFE5CC] bg-white/95 backdrop-blur-md shadow-[0_24px_60px_-24px_rgba(4,120,59,0.16)] p-2 sm:p-4">
            <InquiryForm division="ev" hideContactInfo />
          </div>
        </div>
      </section>
    </div>
  );
}
