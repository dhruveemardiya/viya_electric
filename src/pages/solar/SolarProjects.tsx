import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigationType, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Layers,
  MapPin,
  Maximize2,
  Sun,
  TrendingUp,
  X,
} from 'lucide-react';
import { SOLAR_PROJECTS, SolarProject } from '../../data/solarData';
import { SafeImage } from '../../components/SafeImage';
import { InquiryForm } from '../../components/InquiryForm';
import { VIYA_EASE } from '../../components/MotionPrimitives';

const SCROLL_STORAGE_KEY = 'viya-solar-projects-scroll-y';

function saveScrollPosition() {
  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(SCROLL_STORAGE_KEY, String(window.scrollY));
    } catch {
      // ignore storage quota errors
    }
  }
}

function readSavedScrollPosition(): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SCROLL_STORAGE_KEY);
    if (!raw) return null;
    const val = Number(raw);
    return Number.isFinite(val) && val >= 0 ? val : null;
  } catch {
    return null;
  }
}

function SectionReveal({
  children,
  className = '',
  delay = 0,
  y = 14,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}) {
  const prefersReduced = !!useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.25, y }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
      viewport={immediate ? undefined : { once: true, amount: 'some' }}
      transition={{ duration: 0.48, delay, ease: VIYA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Reusable Solar-branded animated border frame using GPU-composited opacity & scaleX transforms.
 */
function SolarGradientBorder({
  children,
  outerClassName = 'rounded-2xl shadow-[0_14px_34px_-20px_rgba(14,41,75,0.14)]',
  innerClassName = 'rounded-[14.5px] bg-white',
  active = false,
  hoverLift = true,
  showTopAccent = true,
  darkResting = false,
  immediate = false,
}: {
  children: React.ReactNode;
  outerClassName?: string;
  innerClassName?: string;
  active?: boolean;
  hoverLift?: boolean;
  showTopAccent?: boolean;
  darkResting?: boolean;
  immediate?: boolean;
}) {
  const prefersReduced = !!useReducedMotion();
  const restingGradient = darkResting
    ? 'bg-gradient-to-br from-[#739A32]/55 via-[#3B82C4]/45 to-[#F3C852]/55'
    : 'bg-gradient-to-br from-[#C8DFD0] via-[#C4DCF2] to-[#EEDEA8]';

  const activeGlowGradient = darkResting
    ? 'bg-gradient-to-r from-[#9BD24A] via-[#5BA8EB] to-[#F3C852]'
    : 'bg-gradient-to-r from-[#739A32] via-[#184E8A] to-[#E3A02B]';

  return (
    <div
      className={`relative p-[1.5px] overflow-hidden ${restingGradient} transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] [&:hover>.sgb-glow]:opacity-100 [&:focus-within>.sgb-glow]:opacity-100 [&:active>.sgb-glow]:opacity-100 [&:hover>.sgb-inner>.sgb-topline]:opacity-100 [&:focus-within>.sgb-inner>.sgb-topline]:opacity-100 [&:active>.sgb-inner>.sgb-topline]:opacity-100 ${
        hoverLift
          ? 'hover:-translate-y-0.5 active:-translate-y-0.5 hover:shadow-[0_22px_46px_-22px_rgba(24,78,138,0.28)] active:shadow-[0_22px_46px_-22px_rgba(24,78,138,0.28)]'
          : 'hover:shadow-[0_24px_54px_-22px_rgba(24,78,138,0.26)] active:shadow-[0_24px_54px_-22px_rgba(24,78,138,0.26)]'
      } ${outerClassName}`}
    >
      <div
        aria-hidden="true"
        className={`sgb-glow pointer-events-none absolute inset-0 rounded-[inherit] ${activeGlowGradient} transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-110%', opacity: 0.75 }}
          animate={immediate ? { x: '110%', opacity: 0 } : undefined}
          whileInView={immediate ? undefined : { x: '110%', opacity: 0 }}
          viewport={immediate ? undefined : { once: true, amount: 'some' }}
          transition={{ duration: 0.9, ease: VIYA_EASE }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-r from-transparent via-white/80 to-transparent"
        />
      )}
      <div className={`sgb-inner relative z-10 overflow-hidden ${innerClassName}`}>
        {showTopAccent &&
          (prefersReduced ? (
            <div
              aria-hidden="true"
              className={`sgb-topline pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] ${activeGlowGradient} ${
                active ? 'opacity-100' : 'opacity-85'
              }`}
            />
          ) : (
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: active ? 1 : 0.25, opacity: 0.7 }}
              animate={immediate ? { scaleX: 1, opacity: active ? 1 : 0.85 } : undefined}
              whileInView={immediate ? undefined : { scaleX: 1, opacity: active ? 1 : 0.85 }}
              viewport={immediate ? undefined : { once: true, amount: 'some' }}
              transition={{ duration: 0.65, ease: VIYA_EASE }}
              style={{ transformOrigin: 'left center' }}
              className={`sgb-topline pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] ${activeGlowGradient} transition-opacity duration-300`}
            />
          ))}
        {children}
      </div>
    </div>
  );
}

interface ProjectFactItem {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
}

function getProjectDetailMeta(project: SolarProject): {
  category: string;
  location: string;
  programTag: string;
  facts: ProjectFactItem[];
  galleryCaptions: { title: string; subtitle: string }[];
} {
  if (project.id === 'indian-residential-solar-rooftop') {
    return {
      category: 'Residential · Commercial & Rooftop',
      location: 'States Across India',
      programTag: 'PM Surya Ghar Yojana',
      facts: [
        { label: 'Project Category', value: 'Residential, Commercial & Industrial Solar', icon: Layers },
        { label: 'Location', value: 'States Across India', icon: MapPin },
        { label: 'Scheme Alignment', value: 'PM Surya Ghar Subsidy Scheme', icon: Building2 },
        { label: 'Market Outlook', value: 'USD 3.5B by 2025 · 24% CAGR', icon: TrendingUp },
      ],
      galleryCaptions: [
        { title: 'Residential Solar Array View', subtitle: 'Installed rooftop photovoltaic modules' },
        { title: 'Urban Rooftop Structure', subtitle: 'Elevated rooftop solar mounting frame' },
      ],
    };
  }

  return {
    category: 'Ground Mount & Rooftop Utility',
    location: 'Maharashtra, Odisha & Rajasthan',
    programTag: 'NACOF INDIA LTD Partnership',
    facts: [
      { label: 'Installation Type', value: 'Ground Mount & Rooftop Solar', icon: Layers },
      { label: 'Project Locations', value: 'Maharashtra, Odisha & Rajasthan', icon: MapPin },
      { label: 'Associate Partner', value: 'NACOF INDIA LTD', icon: Globe2 },
      { label: 'Contract Value', value: 'Up to ₹1,750 Crores', icon: TrendingUp },
    ],
    galleryCaptions: [
      { title: 'Utility Ground-Mount Array', subtitle: 'Large-scale solar power plant rows' },
      { title: 'High-Efficiency Solar Modules', subtitle: 'Commercial and utility PV deployment' },
    ],
  };
}

function SolarProjectDetail({ project }: { project: SolarProject }) {
  const prefersReduced = !!useReducedMotion();
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const meta = getProjectDetailMeta(project);
  const galleryItems = [
    {
      src: project.detailImage,
      alt: `${project.title} — ${meta.galleryCaptions[0].title}`,
      caption: meta.galleryCaptions[0],
    },
    {
      src: project.cardImage,
      alt: `${project.title} — ${meta.galleryCaptions[1].title}`,
      caption: meta.galleryCaptions[1],
    },
  ];
  const activeGallery = galleryItems[galleryIdx] ?? galleryItems[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setGalleryIdx(0);
    setLightboxOpen(false);
  }, [project.slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setGalleryIdx((prev) => (prev + 1) % galleryItems.length);
      } else if (e.key === 'ArrowLeft') {
        setGalleryIdx((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, galleryItems.length]);

  const otherProjects = SOLAR_PROJECTS.filter((p) => p.id !== project.id);
  const overviewNarrative =
    project.introParagraph.startsWith(project.cardExcerpt) &&
    project.introParagraph.length > project.cardExcerpt.length + 10
      ? project.introParagraph.slice(project.cardExcerpt.length).trim()
      : project.introParagraph;

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px] bg-[#FFFFFF]">
      {/* A. Project Hero + Breadcrumb Navigation */}
      <section className="relative overflow-hidden border-b border-[#D5E1EC] bg-gradient-to-br from-[#FCFBF6] via-[#FFFFFF] to-[#EFF7FD] py-10 sm:py-14 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_86%_16%,rgba(243,200,82,0.18),transparent_68%),radial-gradient(ellipse_50%_42%_at_14%_82%,rgba(115,154,50,0.09),transparent_70%)]"
        />
        <div className="relative z-10 viya-container">
          <div className="mx-auto w-full max-w-[1340px]">
            {/* Top Navigation Bar: Breadcrumb + Back to Projects */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D5E1EC]">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <Link
                  to="/solar/"
                  className="font-medium text-[#46607B] hover:text-[#184E8A] transition-colors"
                >
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#8BA2B9]" aria-hidden="true" />
                <Link
                  to="/solar/projects/"
                  state={{ restoreScroll: true }}
                  className="font-medium text-[#46607B] hover:text-[#184E8A] transition-colors"
                >
                  Projects
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[#8BA2B9]" aria-hidden="true" />
                <span className="font-semibold text-[#0E294B] line-clamp-1 max-w-[260px] sm:max-w-md">
                  {project.title}
                </span>
              </nav>

              <Link
                to="/solar/projects/"
                state={{ restoreScroll: true }}
                className="group/back inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#D4E6C5] bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#184E8A] hover:border-[#739A32] hover:text-[#0E294B] shadow-2xs transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="h-4 w-4 text-[#739A32] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/back:-translate-x-1" />
                <span>Back to Projects</span>
              </Link>
            </div>

            {/* Project Hero Split Composition */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <SectionReveal immediate className="lg:col-span-6 flex flex-col items-start">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6C5] bg-[#F4FAEF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#3F6316]">
                    <Sun className="h-3.5 w-3.5 text-[#E3A02B] shrink-0" aria-hidden="true" />
                    <span>{meta.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE0F4] bg-[#EFF6FC] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#184E8A]">
                    <MapPin className="h-3.5 w-3.5 text-[#184E8A] shrink-0" aria-hidden="true" />
                    <span>{meta.location}</span>
                  </span>
                </div>

                <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.12] tracking-tight text-[#0E294B]">
                  {project.title}
                </h1>

                <div
                  aria-hidden="true"
                  className="mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#739A32] via-[#184E8A] to-[#E3A02B]"
                />

                <p className="mt-4 text-sm sm:text-base leading-[1.74] text-[#2D4560]">
                  {project.cardExcerpt}
                </p>
              </SectionReveal>

              <SectionReveal immediate delay={0.06} className="lg:col-span-6">
                <SolarGradientBorder
                  immediate
                  outerClassName="rounded-2xl shadow-[0_24px_56px_-22px_rgba(14,41,75,0.24)]"
                  innerClassName="rounded-[14.5px] bg-white p-1"
                  hoverLift={false}
                  showTopAccent={false}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setGalleryIdx(0);
                      setLightboxOpen(true);
                    }}
                    aria-label={`Enlarge cover photograph for ${project.title}`}
                    className="group/hero relative block w-full overflow-hidden rounded-xl bg-[#EAF4FD] cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-[#184E8A]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EAF4FD]">
                      <SafeImage
                        src={project.detailImage}
                        alt={project.title}
                        priority
                        decoding="sync"
                        sizes="(max-width: 1023px) 92vw, 620px"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/hero:scale-[1.035] group-active/hero:scale-[1.02]"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-[#0E294B]/80 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors group-hover/hero:bg-[#739A32]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>View Gallery</span>
                    </span>
                  </button>
                </SolarGradientBorder>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* C. Project Specifications */}
      <section className="py-10 sm:py-12 bg-[#FFFFFF] border-b border-[#E2ECF5]">
        <div className="viya-container">
          <div className="mx-auto w-full max-w-[1340px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {meta.facts.map((fact, idx) => {
                const FactIcon = fact.icon;
                const badgeTint =
                  idx % 2 === 0
                    ? 'border-[#D4E6C5] bg-[#F4FAEF] text-[#5C8424]'
                    : 'border-[#CBE0F4] bg-[#EFF6FC] text-[#184E8A]';
                return (
                  <SectionReveal key={fact.label} delay={idx * 0.04} className="h-full">
                    <SolarGradientBorder
                      outerClassName="h-full rounded-2xl shadow-[0_12px_28px_-18px_rgba(14,41,75,0.12)]"
                      innerClassName="flex h-full items-start gap-3.5 rounded-[14.5px] bg-gradient-to-b from-[#FFFFFF] to-[#FCFBF6] p-5"
                    >
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${badgeTint}`}
                      >
                        <FactIcon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#46607B]">
                          {fact.label}
                        </p>
                        <p className="mt-1 font-display text-sm sm:text-[15px] font-extrabold leading-snug text-[#0E294B]">
                          {fact.value}
                        </p>
                      </div>
                    </SolarGradientBorder>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* B. Project Overview & E. Project Highlights */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#FFFFFF] via-[#FCFBF6] to-[#F2F7FC] border-b border-[#D5E1EC]">
        <div className="viya-container">
          <div className="mx-auto w-full max-w-[1340px] space-y-14">
            {/* Project Overview Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <SectionReveal className="lg:col-span-6">
                <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#739A32]">
                  Project Overview
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0E294B]">
                  Objectives, Strategy &amp; Implementation
                </h2>
                <div
                  aria-hidden="true"
                  className="mt-3.5 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#739A32] via-[#184E8A] to-[#E3A02B]"
                />
                <p className="mt-4 text-sm sm:text-[15.5px] leading-[1.78] text-[#2D4560]">
                  {overviewNarrative}
                </p>
                {project.closingNote && (
                  <p className="mt-4 border-l-2 border-[#739A32] pl-4 text-sm sm:text-[15.5px] leading-[1.76] text-[#2D4560]">
                    {project.closingNote}
                  </p>
                )}
              </SectionReveal>

              <SectionReveal delay={0.06} className="lg:col-span-6">
                <SolarGradientBorder
                  outerClassName="group/overview rounded-2xl shadow-[0_22px_52px_-22px_rgba(14,41,75,0.2)]"
                  innerClassName="rounded-[14.5px] bg-white p-1"
                  hoverLift={false}
                  showTopAccent={false}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EAF4FD]">
                    <SafeImage
                      src={project.cardImage}
                      alt={`${project.title} site overview`}
                      priority
                      decoding="sync"
                      sizes="(max-width: 1023px) 92vw, 620px"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/overview:scale-[1.03] group-active/overview:scale-[1.02]"
                    />
                  </div>
                </SolarGradientBorder>
              </SectionReveal>
            </div>

            {/* E. Project Highlights & Deliverables */}
            <div>
              <SectionReveal className="mb-7">
                <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#184E8A]">
                  Project Highlights
                </p>
                <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0E294B]">
                  Key Execution Pillars &amp; Regional Scope
                </h2>
              </SectionReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {project.sections.map((section, idx) => (
                  <SectionReveal key={section.heading} delay={idx * 0.05} className="h-full">
                    <SolarGradientBorder
                      outerClassName="h-full rounded-2xl shadow-[0_14px_34px_-20px_rgba(14,41,75,0.12)]"
                      innerClassName="flex h-full flex-col rounded-[14.5px] bg-white p-6 sm:p-7"
                    >
                      <div
                        aria-hidden="true"
                        className={`mb-4 h-[3px] w-14 rounded-full ${
                          idx === 0
                            ? 'bg-[#739A32]'
                            : idx === 1
                              ? 'bg-[#184E8A]'
                              : 'bg-[#E3A02B]'
                        }`}
                      />
                      <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0E294B]">
                        {section.heading}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#2D4560]">
                        {section.body}
                      </p>
                    </SolarGradientBorder>
                  </SectionReveal>
                ))}
              </div>
            </div>

            {/* D. Project Image Gallery */}
            <SectionReveal>
              <SolarGradientBorder
                outerClassName="rounded-3xl shadow-[0_20px_48px_-22px_rgba(14,41,75,0.14)]"
                innerClassName="rounded-[22.5px] bg-white p-5 sm:p-7 lg:p-8"
                hoverLift={false}
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 mb-6 border-b border-[#E6EEF6]">
                  <div>
                    <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#739A32]">
                      Project Image Gallery
                    </p>
                    <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0E294B]">
                      Installation Photography
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4E6C5] bg-[#F4FAEF] px-4 py-2 text-xs font-semibold text-[#3F6316] hover:border-[#739A32] hover:bg-[#739A32] hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Open Large View</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8">
                    <SolarGradientBorder
                      outerClassName="rounded-2xl shadow-[0_12px_30px_-18px_rgba(14,41,75,0.18)]"
                      innerClassName="rounded-[14.5px] bg-white p-1"
                      hoverLift={false}
                      showTopAccent={false}
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`Open fullscreen gallery for ${activeGallery.caption.title}`}
                        className="group/gal relative block w-full overflow-hidden rounded-xl bg-[#EAF4FD] cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-[#184E8A]"
                      >
                        <div className="aspect-[16/9.5] w-full overflow-hidden">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeGallery.src}
                              initial={prefersReduced ? { opacity: 1 } : { opacity: 0.3, scale: 1.02 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={prefersReduced ? { opacity: 0 } : { opacity: 0.2 }}
                              transition={{ duration: prefersReduced ? 0 : 0.32, ease: VIYA_EASE }}
                              className="h-full w-full"
                            >
                              <SafeImage
                                src={activeGallery.src}
                                alt={activeGallery.alt}
                                priority
                                decoding="sync"
                                sizes="(max-width: 1023px) 90vw, 800px"
                                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/gal:scale-[1.03]"
                              />
                            </motion.div>
                          </AnimatePresence>
                        </div>
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E294B]/82 via-[#0E294B]/35 to-transparent p-5 sm:p-6">
                          <p className="font-display text-base sm:text-lg font-bold text-white">
                            {activeGallery.caption.title}
                          </p>
                          <p className="mt-0.5 text-xs sm:text-sm text-[#DCEAF7]">
                            {activeGallery.caption.subtitle}
                          </p>
                        </div>
                      </button>
                    </SolarGradientBorder>
                  </div>

                  <div className="lg:col-span-4 flex flex-col gap-4">
                    {galleryItems.map((item, idx) => {
                      const isSelected = idx === galleryIdx;
                      return (
                        <SolarGradientBorder
                          key={item.src}
                          active={isSelected}
                          hoverLift={false}
                          outerClassName={`rounded-2xl ${
                            isSelected
                              ? 'shadow-[0_12px_26px_-16px_rgba(115,154,50,0.28)]'
                              : 'shadow-[0_8px_20px_-14px_rgba(14,41,75,0.1)]'
                          }`}
                          innerClassName={`rounded-[14.5px] transition-colors ${
                            isSelected ? 'bg-[#F5FAEF]' : 'bg-[#FFFFFF] hover:bg-[#F9FCFF]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setGalleryIdx(idx)}
                            aria-pressed={isSelected}
                            className="group/thumb flex w-full items-center gap-4 p-3 text-left cursor-pointer"
                          >
                            <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#D5E1EC] bg-[#EAF4FD]">
                              <SafeImage
                                src={item.src}
                                alt={item.alt}
                                priority
                                decoding="sync"
                                className="h-full w-full object-cover transition-transform duration-300 group-hover/thumb:scale-105 group-active/thumb:scale-105"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-display text-sm sm:text-[15px] font-bold text-[#0E294B]">
                                {item.caption.title}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-[#46607B]">
                                {item.caption.subtitle}
                              </p>
                            </div>
                          </button>
                        </SolarGradientBorder>
                      );
                    })}
                  </div>
                </div>
              </SolarGradientBorder>
            </SectionReveal>

            {/* Related Project Switcher */}
            {otherProjects.length > 0 && (
              <SolarGradientBorder
                darkResting
                hoverLift={false}
                outerClassName="rounded-2xl shadow-[0_20px_48px_-20px_rgba(14,41,75,0.28)]"
                innerClassName="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-[14.5px] bg-gradient-to-r from-[#0E294B] via-[#133B5C] to-[#1A4D3E] px-7 py-7 sm:px-9 text-white"
              >
                <div>
                  <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3C852]">
                    Related Solar Project
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-white">
                    {otherProjects[0].title}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/solar/projects/"
                    state={{ restoreScroll: true }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/28 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to Projects</span>
                  </Link>
                  <Link
                    to={`/solar/projects/${otherProjects[0].slug}`}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#0E294B] transition-colors hover:bg-[#F5FAEF] whitespace-nowrap"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4 text-[#739A32] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
                  </Link>
                </div>
              </SolarGradientBorder>
            )}
          </div>
        </div>
      </section>

      {/* F. Call to Action — Solar Solutions Inquiry Form */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#FCFBF6] via-[#FFFFFF] to-[#F2F7FC] overflow-x-clip">
        <div className="viya-container">
          <div className="mx-auto max-w-5xl">
            <InquiryForm division="solar" hideContactInfo />
          </div>
        </div>
      </section>

      {/* Portaled Gallery Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                key="solar-project-gallery-lightbox"
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: prefersReduced ? 0 : 0.2, ease: VIYA_EASE }}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[200] flex items-center justify-center bg-[#091E38]/84 p-3 sm:p-6 md:p-10"
                role="presentation"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-gallery-lightbox-title"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: prefersReduced ? 0 : 0.24, ease: VIYA_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#D5E1EC] bg-white shadow-[0_32px_90px_-18px_rgba(9,30,56,0.55)]"
                >
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full shrink-0 bg-gradient-to-r from-[#739A32] via-[#184E8A] to-[#E3A02B]"
                  />
                  <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#D5E1EC] bg-[#FCFBF6] px-5 py-3.5 sm:px-7">
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#184E8A]">
                        {project.title}
                      </p>
                      <h4
                        id="project-gallery-lightbox-title"
                        className="truncate font-display text-lg font-extrabold text-[#0E294B]"
                      >
                        {activeGallery.caption.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(false)}
                      aria-label="Close project photo"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D5E1EC] bg-white text-[#0E294B] hover:border-[#184E8A] hover:bg-[#184E8A] hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <div className="flex min-h-0 flex-1 items-center justify-center bg-[#EEF5FC] p-3 sm:p-5">
                    <img
                      src={activeGallery.src}
                      alt={activeGallery.alt}
                      className="max-h-[58dvh] w-auto max-w-full rounded-2xl object-contain shadow-md sm:max-h-[64dvh]"
                    />
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-4 border-t border-[#D5E1EC] bg-white px-5 py-3.5 sm:px-7">
                    <p className="text-xs sm:text-sm text-[#2D4560]">
                      {activeGallery.caption.subtitle}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIdx((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)
                        }
                        aria-label="Previous project image"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E1EC] bg-[#F7FAFD] text-[#0E294B] hover:border-[#184E8A] hover:bg-[#184E8A] hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setGalleryIdx((prev) => (prev + 1) % galleryItems.length)}
                        aria-label="Next project image"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E1EC] bg-[#F7FAFD] text-[#0E294B] hover:border-[#184E8A] hover:bg-[#184E8A] hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

export function SolarProjects() {
  const { slug } = useParams();
  const location = useLocation();
  const navType = useNavigationType();

  const handleProjectClick = useCallback(() => {
    saveScrollPosition();
  }, []);

  useEffect(() => {
    if (slug) return;
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (window.location.pathname.replace(/\/+$/, '') === '/solar/projects') {
          saveScrollPosition();
        }
      }, 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [slug]);

  useLayoutEffect(() => {
    const state = location.state as { restoreScroll?: boolean } | null;
    if (slug || (!state?.restoreScroll && navType !== 'POP')) return;
    const saved = readSavedScrollPosition();
    if (saved === null || saved <= 0) return;

    let raf1 = 0;
    let raf2 = 0;
    let timer = 0;
    const apply = () => {
      window.scrollTo({ top: saved, behavior: 'instant' as ScrollBehavior });
    };
    apply();
    raf1 = window.requestAnimationFrame(() => {
      apply();
      raf2 = window.requestAnimationFrame(apply);
    });
    timer = window.setTimeout(apply, 120);
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
    };
  }, [slug, location.state, navType]);

  const normalizedSlug = slug?.replace(/\/+$/, '');
  if (normalizedSlug) {
    const matched = SOLAR_PROJECTS.find((p) => p.slug === normalizedSlug);
    if (matched) {
      return <SolarProjectDetail project={matched} />;
    }
  }

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px] bg-[#FFFFFF]">
      {/* Section 1: Solar Projects Hero with Sunlit Background Photograph */}
      <section className="relative overflow-hidden border-b border-[#D5E1EC] bg-gradient-to-br from-[#FCFBF6] via-[#FFFFFF] to-[#EFF7FD] py-14 sm:py-18 lg:py-22">
        <SafeImage
          src="/assets/solar/solar-panels-banner.webp"
          alt="Viya Solar photovoltaic arrays across sunlit fields"
          priority
          decoding="sync"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[65%_45%] opacity-28 brightness-[1.06] saturate-[1.1]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(252,251,246,0.96)_0%,rgba(255,255,255,0.90)_44%,rgba(239,247,253,0.62)_72%,rgba(243,200,82,0.14)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_86%_16%,rgba(243,200,82,0.18),transparent_68%)]"
        />

        <div className="relative z-10 viya-container">
          <div className="mx-auto w-full max-w-[1340px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <SectionReveal immediate className="lg:col-span-6 flex flex-col items-start">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4E6C5] bg-[#F4FAEF] px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] uppercase text-[#3F6316] shadow-2xs">
                  <Sun className="h-3.5 w-3.5 text-[#E3A02B] shrink-0" aria-hidden="true" />
                  <span>Viya Solar Solutions · Portfolio</span>
                </div>

                <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.15rem] font-extrabold leading-[1.08] tracking-tight text-[#0E294B]">
                  Our Solar <span className="text-[#184E8A]">Projects</span>
                </h1>

                <div
                  aria-hidden="true"
                  className="mt-4 h-[3px] w-18 rounded-full bg-gradient-to-r from-[#739A32] via-[#184E8A] to-[#E3A02B]"
                />

                <p className="mt-4 max-w-xl text-sm sm:text-base leading-[1.74] text-[#2D4560]">
                  Residential rooftop programs under PM Surya Ghar Yojana and large-scale utility
                  ground-mount solar projects executed across India.
                </p>
              </SectionReveal>

              <SectionReveal immediate delay={0.06} className="lg:col-span-6">
                <SolarGradientBorder
                  immediate
                  outerClassName="group/heroframe rounded-2xl shadow-[0_24px_56px_-22px_rgba(14,41,75,0.24)]"
                  innerClassName="rounded-[14.5px] bg-white p-1"
                  hoverLift={false}
                  showTopAccent={false}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EAF4FD]">
                    <SafeImage
                      src="/assets/solar/solar-panels-banner.webp"
                      alt="Viya Solar utility-scale and commercial photovoltaic projects"
                      priority
                      decoding="sync"
                      sizes="(max-width: 1023px) 92vw, 620px"
                      className="h-full w-full object-cover object-center brightness-[1.04] contrast-[1.04] saturate-[1.08] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/heroframe:scale-[1.03] group-active/heroframe:scale-[1.02]"
                    />
                  </div>
                </SolarGradientBorder>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Alternating Editorial Solar Project Showcase */}
      <section className="relative py-14 sm:py-18 lg:py-22 bg-gradient-to-b from-[#FFFFFF] via-[#FCFBF6] to-[#F2F7FC]">
        <div className="relative z-10 viya-container">
          <div className="mx-auto w-full max-w-[1340px]">
            <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12 pb-6 border-b border-[#D5E1EC]">
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.16em] text-[#739A32]">
                  Execution Portfolio
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E294B]">
                  Solar Project Showcase
                </h2>
              </div>
              <div
                aria-hidden="true"
                className="h-[3px] w-20 rounded-full bg-gradient-to-r from-[#739A32] via-[#184E8A] to-[#E3A02B] md:mb-2"
              />
            </SectionReveal>

            <div className="space-y-8 sm:space-y-10 lg:space-y-12">
              {SOLAR_PROJECTS.map((project, idx) => {
                const projectMeta = getProjectDetailMeta(project);
                const isReversed = idx % 2 === 1;

                return (
                  <SectionReveal key={project.id} delay={idx * 0.06}>
                    <SolarGradientBorder
                      outerClassName="rounded-3xl shadow-[0_20px_48px_-22px_rgba(14,41,75,0.14)]"
                      innerClassName="rounded-[22.5px] bg-white p-5 sm:p-8 lg:p-10"
                    >
                      <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        {/* Image Composition Column (Alternating Order on Desktop) */}
                        <div
                          className={`lg:col-span-6 ${
                            isReversed ? 'lg:order-2' : 'lg:order-1'
                          }`}
                        >
                          <div className="relative">
                            <div
                              aria-hidden="true"
                              className={`pointer-events-none block absolute -inset-1.5 sm:-inset-2 rounded-3xl border transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                isReversed
                                  ? 'border-[#CBE0F4] bg-[#EFF6FC]/55 rotate-1 group-hover:rotate-0 group-active:rotate-0'
                                  : 'border-[#D4E6C5] bg-[#F4FAEF]/55 -rotate-1 group-hover:rotate-0 group-active:rotate-0'
                              }`}
                            />
                            <SolarGradientBorder
                              outerClassName="relative z-10 rounded-2xl shadow-[0_22px_52px_-22px_rgba(14,41,75,0.2)]"
                              innerClassName="rounded-[14.5px] bg-white p-1"
                              hoverLift={false}
                              showTopAccent={false}
                            >
                              <Link
                                to={`/solar/projects/${project.slug}`}
                                onClick={handleProjectClick}
                                className="block overflow-hidden rounded-xl bg-[#EAF4FD]"
                              >
                                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EAF4FD]">
                                  <SafeImage
                                    src={project.cardImage}
                                    alt={project.title}
                                    priority
                                    decoding="sync"
                                    sizes="(max-width: 1023px) 92vw, 620px"
                                    className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] group-active:scale-[1.025] ${
                                      project.id === 'indian-residential-solar-rooftop'
                                        ? 'object-[50%_42%]'
                                        : 'object-[52%_55%]'
                                    }`}
                                  />
                                </div>
                              </Link>
                            </SolarGradientBorder>
                          </div>
                        </div>

                        {/* Content Column */}
                        <div
                          className={`lg:col-span-6 flex flex-col items-start ${
                            isReversed ? 'lg:order-1' : 'lg:order-2'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E6C5] bg-[#F4FAEF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#3F6316]">
                              <Sun className="h-3 w-3 text-[#E3A02B]" aria-hidden="true" />
                              <span>{projectMeta.category}</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE0F4] bg-[#EFF6FC] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#184E8A]">
                              <MapPin className="h-3 w-3 text-[#184E8A]" aria-hidden="true" />
                              <span>{projectMeta.location}</span>
                            </span>
                          </div>

                          <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold leading-snug tracking-tight text-[#0E294B] transition-colors group-hover:text-[#184E8A]">
                            <Link
                              to={`/solar/projects/${project.slug}`}
                              onClick={handleProjectClick}
                            >
                              {project.title}
                            </Link>
                          </h3>

                          <div
                            aria-hidden="true"
                            className="mt-3.5 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#739A32] via-[#184E8A] to-[#E3A02B] transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-24 group-active:w-24"
                          />

                          <p className="mt-4 text-sm sm:text-[15.5px] leading-[1.74] text-[#2D4560]">
                            {project.cardExcerpt}
                          </p>

                          <ul className="mt-5 w-full divide-y divide-[#E2ECF5] border-y border-[#E2ECF5]">
                            {project.sections.map((section) => (
                              <li
                                key={section.heading}
                                className="flex items-center justify-between gap-3 py-2.5 text-xs sm:text-sm font-semibold text-[#0E294B]"
                              >
                                <span>{section.heading}</span>
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-[#739A32] shrink-0 transition-transform duration-300 group-hover:scale-125 group-active:scale-125"
                                />
                              </li>
                            ))}
                          </ul>

                          <div className="mt-7 flex flex-wrap items-center gap-4">
                            <Link
                              to={`/solar/projects/${project.slug}`}
                              onClick={handleProjectClick}
                              className="group/cta inline-flex min-h-[44px] items-center gap-2 rounded-full viya-btn-primary px-6 py-2.5 text-sm font-semibold whitespace-nowrap"
                            >
                              <span>Read More</span>
                              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-1 group-active/cta:translate-x-1" />
                            </Link>
                            <span className="font-mono-tech text-xs font-semibold text-[#46607B]">
                              {projectMeta.programTag}
                            </span>
                          </div>
                        </div>
                      </article>
                    </SolarGradientBorder>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
