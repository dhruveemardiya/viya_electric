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
      <section className="relative overflow-hidden bg-[#F4FAFF] dark:bg-[#1B344D] py-16 lg:py-24 border-b viya-border">
        <SafeImage
          src="/assets/ev/ev-hero-banner.webp"
          srcSet="/assets/ev/ev-hero-banner-sm.webp 720w, /assets/ev/ev-hero-banner.webp 1440w"
          sizes="100vw"
          alt="Career at Viya EV Solutions"
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-28 dark:opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F4FAFF]/95 via-[#ECF8F3]/85 to-[#E6F4FE]/50 dark:from-[#1B344D]/92 dark:via-[#22415E]/82 dark:to-[#1B344D]/58" />
        <div className="relative z-10 viya-container">
          <p className="text-sm font-semibold text-[#00A859] dark:text-[#1FD17A]">
            Viya EV Solutions · Opportunities
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#0F375C] dark:text-[#F4FAFF]">
            Career @ Viya EV Solutions
          </h1>
          <p className="mt-3 text-lg text-[#334B5E] dark:text-[#DCE9F5]">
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

          <div className="divide-y divide-[#CBE0F3] dark:divide-[#34567A]">
            {vacancies.map((vacancy, idx) => (
              <motion.article
                key={vacancy.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: VIYA_EASE }}
                className="group py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-3.5 sm:gap-7 min-w-0 flex-1">
                  <span className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-[#176EAD]/35 dark:text-[#55B5F2]/40 transition-colors group-hover:text-[#00A859] dark:group-hover:text-[#1FD17A] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold viya-primary-text">
                      <span>{vacancy.department}</span>
                      <span aria-hidden="true" className="opacity-45">
                        ·
                      </span>
                      <span className="viya-muted font-medium">{vacancy.employmentType}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-2xl font-extrabold viya-heading tracking-tight group-hover:text-[var(--viya-primary)] transition-colors">
                      {vacancy.title}
                    </h3>

                    <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed viya-body">
                      {vacancy.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs viya-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                        <span>Exp: {vacancy.experience}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                        <span>{vacancy.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                        <span>Posted: {vacancy.datePosted}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 lg:pl-6">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(vacancy)}
                    aria-haspopup="dialog"
                    aria-expanded={selectedJob?.id === vacancy.id}
                    className="group/btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0F5793] via-[#176EAD] to-[#00A859] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(23,110,173,0.52)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 cursor-pointer whitespace-nowrap"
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
