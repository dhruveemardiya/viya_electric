import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Briefcase, Calendar, Clock, MapPin } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { ClipReveal, VIYA_EASE } from '../../components/MotionPrimitives';
import { NormalizedVacancy, VacancyDialog } from '../../components/VacancyDialog';
import { EV_CAREER_JOBS, EvCareerJob } from '../../data/evData';

function mapEvJobToVacancy(job: EvCareerJob): NormalizedVacancy {
  return {
    id: job.id,
    title: job.title,
    department: job.department,
    organization: job.organization,
    employmentType: job.employmentType,
    experience: job.experience,
    location: job.location,
    datePosted: job.datePosted,
    description: job.summary,
    responsibilities: job.responsibilities,
    requirementsHeading: 'Required Skills & Qualifications',
    requirements: job.requirements,
    includeCtcFields: false,
  };
}

export function EvCareer() {
  const reducedMotion = !!useReducedMotion();
  const [selectedJob, setSelectedJob] = useState<NormalizedVacancy | null>(null);

  const vacancies = useMemo(() => EV_CAREER_JOBS.map(mapEvJobToVacancy), []);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section className="relative overflow-hidden bg-[#F4FBF6] py-16 lg:py-24 border-b border-[#BFE5CC]">
        <SafeImage
          src="/assets/ev/ev-hero-banner.webp"
          srcSet="/assets/ev/ev-hero-banner-sm.webp 720w, /assets/ev/ev-hero-banner.webp 1440w"
          sizes="100vw"
          alt="Career at Viya EV Solutions"
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-32 brightness-[1.03] saturate-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F4FBF6]/96 via-[#EBF8EF]/86 to-[#E2F5E8]/54" />
        <div className="relative z-10 viya-container">
          <div className="inline-flex items-center rounded-full border border-[#00A651]/25 bg-white/90 px-3.5 py-1 text-xs sm:text-sm font-semibold text-[#04783B] backdrop-blur-md shadow-xs">
            Viya EV Solutions · Opportunities
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#0B3B24] tracking-tight">
            Career @ Viya EV Solutions
          </h1>
          <p className="mt-3 text-lg text-[#214633]">
            Your Bright future is just one click away!
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 viya-surface">
        <div className="viya-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b viya-border">
            <ClipReveal>
              <p className="text-xs font-semibold tracking-wide viya-primary-text">
                Join Our EV Engineering &amp; Operations Team
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold viya-heading tracking-tight">
                Current Openings
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base viya-muted">
                Explore our open roles across EV software, embedded hardware, and charging
                infrastructure. Click View Vacancy to inspect full details and apply.
              </p>
            </ClipReveal>

            <div className="flex items-center gap-2 shrink-0 text-xs sm:text-sm font-semibold viya-heading">
              <Briefcase className="h-4 w-4 viya-primary-text" />
              <span className="font-mono-tech">
                {vacancies.length} {vacancies.length === 1 ? 'Active Opening' : 'Active Openings'}
              </span>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            {vacancies.map((vacancy, idx) => (
              <motion.article
                key={vacancy.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: VIYA_EASE }}
                className="group relative overflow-hidden rounded-2xl border border-[#BFE5CC] bg-gradient-to-br from-white via-[#F9FDFA] to-[#ECF8F0] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_34px_-16px_rgba(4,120,59,0.14)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#00A651] hover:shadow-[0_22px_46px_-16px_rgba(0,166,81,0.2)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#04783B] via-[#00A651] to-[#76C822] opacity-85 transition-opacity group-hover:opacity-100"
                />
                <div className="min-w-0 flex-1 pl-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center rounded-full border border-[#00A651]/25 bg-[#EBF8EF] px-3 py-0.5 text-[#04783B]">
                      {vacancy.department}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#0D9488]/25 bg-[#ECFDF7] px-3 py-0.5 text-[#0D9488]">
                      {vacancy.employmentType}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-extrabold viya-heading tracking-tight group-hover:text-[var(--viya-primary)] transition-colors">
                    {vacancy.title}
                  </h3>

                  <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed viya-body">
                    {vacancy.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs viya-body">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFE5CC] bg-white px-3 py-1">
                      <Clock className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                      <span>Exp: {vacancy.experience}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFE5CC] bg-white px-3 py-1">
                      <MapPin className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                      <span>{vacancy.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFE5CC] bg-white px-3 py-1">
                      <Calendar className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                      <span>Posted: {vacancy.datePosted}</span>
                    </span>
                  </div>
                </div>

                <div className="shrink-0 lg:pl-6">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(vacancy)}
                    aria-haspopup="dialog"
                    aria-expanded={selectedJob?.id === vacancy.id}
                    className="group/btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(0,166,81,0.48)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 cursor-pointer whitespace-nowrap"
                  >
                    <span>View Vacancy</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <VacancyDialog
        vacancy={selectedJob}
        division="ev"
        onClose={() => setSelectedJob(null)}
      />
    </div>
  );
}
