import React, { useCallback, useEffect, useLayoutEffect } from 'react';
import { Link, useLocation, useNavigationType, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SOLAR_PROJECTS, SolarProject } from '../../data/solarData';
import { SafeImage } from '../../components/SafeImage';
import {
  ClipReveal,
  DirectionalReveal,
  TiltSurface,
  VIYA_EASE,
} from '../../components/MotionPrimitives';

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

function SolarProjectDetail({ project }: { project: SolarProject }) {
  const prefersReduced = !!useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [project.slug]);

  const otherProjects = SOLAR_PROJECTS.filter((p) => p.id !== project.id);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section className="relative overflow-hidden bg-[#FFF9EE] dark:bg-[#263B50] py-16 lg:py-24 border-b viya-border">
        <SafeImage
          src={project.detailImage}
          alt={project.title}
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-30 dark:opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF9EE]/95 via-[#FFFAF0]/86 to-[#FFF3D9]/50 dark:from-[#263B50]/92 dark:via-[#304B62]/82 dark:to-[#263B50]/55" />
        <div className="relative z-10 viya-container">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: VIYA_EASE }}
          >
            <Link
              to="/solar/projects/"
              state={{ restoreScroll: true }}
              className="group/back inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#D9A441]/40 dark:border-[#E8C77A]/35 bg-[#FFFDF7]/85 dark:bg-[#263B50]/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#8F641D] hover:text-[#B8862D] dark:text-[#E8C77A] dark:hover:text-[#FFF8E8] shadow-xs whitespace-nowrap transition-colors"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/back:-translate-x-1" />
              <span>Back to All Solar Projects</span>
            </Link>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-[#34352F] dark:text-[#FFF8E8] max-w-4xl leading-tight">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 viya-surface overflow-x-clip">
        <div className="viya-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <DirectionalReveal direction="left" className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border viya-border h-full min-h-[240px] sm:min-h-[300px] shadow-md">
                <SafeImage
                  src={project.detailImage}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </DirectionalReveal>

            <DirectionalReveal direction="right" className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold viya-primary-text">Project Overview</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold viya-heading">
                {project.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed viya-body">
                {project.introParagraph}
              </p>
              {project.closingNote && (
                <p className="mt-4 text-base leading-relaxed viya-body">{project.closingNote}</p>
              )}
            </DirectionalReveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.sections.map((section, idx) => (
              <DirectionalReveal key={section.heading} direction="scale" delay={idx * 0.06}>
                <div className="relative overflow-hidden viya-card rounded-2xl p-7 h-full transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A441] dark:hover:border-[#E8C77A]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A]"
                  />
                  <h3 className="text-xl font-bold viya-heading">{section.heading}</h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed viya-body">
                    {section.body}
                  </p>
                </div>
              </DirectionalReveal>
            ))}
          </div>

          {otherProjects.length > 0 && (
            <div className="mt-14 rounded-2xl border border-[#E9DFC9] dark:border-[#637487] bg-gradient-to-r from-[#FFFDF7] via-[#FFF8E8] to-[#FFF3D9] dark:from-[#304B62]/90 dark:to-[#263B50]/90 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
              <div>
                <p className="text-xs font-semibold viya-muted">Next Project</p>
                <h3 className="text-xl font-bold viya-heading">{otherProjects[0].title}</h3>
              </div>
              <Link
                to={`/solar/projects/${otherProjects[0].slug}`}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg viya-btn-primary px-6 py-3 text-sm font-semibold whitespace-nowrap"
              >
                <span>View Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function SolarProjects() {
  const { slug } = useParams();
  const location = useLocation();
  const navType = useNavigationType();
  const prefersReduced = !!useReducedMotion();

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

  if (slug) {
    const matched = SOLAR_PROJECTS.find((p) => p.slug === slug);
    if (matched) {
      return <SolarProjectDetail project={matched} />;
    }
  }

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section className="relative overflow-hidden bg-[#FFF9EE] dark:bg-[#263B50] py-16 lg:py-24 border-b viya-border">
        <SafeImage
          src="/assets/solar/solar-panels-banner.webp"
          alt="Viya Solar Projects"
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-28 dark:opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF9EE]/95 via-[#FFFAF0]/86 to-[#FFF3D9]/50 dark:from-[#263B50]/92 dark:via-[#304B62]/82 dark:to-[#263B50]/55" />
        <div className="relative z-10 viya-container">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: VIYA_EASE }}
          >
            <div className="inline-flex items-center rounded-full border border-[#D9A441]/35 dark:border-[#E8C77A]/35 bg-[#FFFDF7]/85 dark:bg-[#263B50]/80 px-3.5 py-1 text-xs sm:text-sm font-semibold text-[#B8862D] dark:text-[#E8C77A] backdrop-blur-md shadow-xs">
              Viya Solar Solutions · Portfolio
            </div>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#34352F] dark:text-[#FFF8E8]">
              Our Projects
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#34352F]/90 dark:text-[#FFF3D9]/90 leading-relaxed">
              Residential rooftop programs under PM Surya Ghar Yojana and large-scale utility
              ground-mount solar projects executed across India.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 viya-surface overflow-x-clip">
        <div className="viya-container">
          <ClipReveal className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-extrabold viya-heading">Active Solar Initiatives</h2>
          </ClipReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SOLAR_PROJECTS.map((project, idx) => (
              <DirectionalReveal
                key={project.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                className="h-full"
              >
                <TiltSurface intensity={5} className="h-full">
                  <article className="viya-card relative rounded-2xl overflow-hidden flex flex-col h-full group hover:border-[#D9A441] dark:hover:border-[#E8C77A]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A]"
                    />
                    <Link
                      to={`/solar/projects/${project.slug}`}
                      onClick={handleProjectClick}
                      className="h-56 sm:h-72 lg:h-80 xl:h-[340px] w-full overflow-hidden block bg-[var(--viya-bg-section)]"
                    >
                      <SafeImage
                        src={project.cardImage}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl font-bold viya-heading">
                          <Link
                            to={`/solar/projects/${project.slug}`}
                            onClick={handleProjectClick}
                            className="hover:text-[var(--viya-primary)] transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-3 text-sm sm:text-base leading-relaxed viya-body">
                          {project.cardExcerpt}
                        </p>
                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                          {project.sections.map((section) => (
                            <div
                              key={section.heading}
                              className="rounded-lg bg-[var(--viya-bg-secondary)] border viya-border px-3 py-2 font-semibold viya-heading"
                            >
                              {section.heading}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="mt-6 pt-5 border-t viya-border">
                        <Link
                          to={`/solar/projects/${project.slug}`}
                          onClick={handleProjectClick}
                          className="group/cta viya-solar-link gap-2 text-sm font-bold text-[#8F641D] hover:text-[#B8862D] dark:text-[#E8C77A] dark:hover:text-[#F3D18B] whitespace-nowrap"
                        >
                          <span>Read Full Project Details</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-1.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </TiltSurface>
              </DirectionalReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
