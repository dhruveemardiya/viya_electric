import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Briefcase, Calendar, Clock, MapPin } from 'lucide-react';
import { SOLAR_CAREER_JOBS, SolarCareerJob } from '../../data/solarData';
import { SafeImage } from '../../components/SafeImage';
import { ClipReveal, VIYA_EASE } from '../../components/MotionPrimitives';
import { NormalizedVacancy, VacancyDialog } from '../../components/VacancyDialog';

function mapSolarJobToVacancy(job: SolarCareerJob): NormalizedVacancy {
  const rawExperience = job.experienceDetails[0] || '';
  const cleanedExperience = rawExperience
    .replace(/^Work Experience:\s*/i, '')
    .trim();

  return {
    id: job.id,
    title: job.title,
    department: job.industry,
    organization: 'Viya Solar Solutions',
    employmentType: job.employmentType,
    experience: cleanedExperience || job.qualifications,
    location: job.location,
    remoteNote: job.remoteNote,
    datePosted: job.datePosted,
    description: job.description,
    responsibilities: job.responsibilities,
    requirementsHeading: 'Required Skills & Qualifications',
    requirements: job.coreSkills,
    softSkills: job.softSkills,
    experienceDetails: job.experienceDetails,
    benefits: job.benefits,
    qualifications: job.qualifications,
    includeCtcFields: true,
  };
}

export function SolarCareer() {
  const reducedMotion = !!useReducedMotion();
  const [selectedJob, setSelectedJob] = useState<NormalizedVacancy | null>(null);

  const vacancies = useMemo(() => SOLAR_CAREER_JOBS.map(mapSolarJobToVacancy), []);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section className="relative overflow-hidden bg-[#FFF9EE] dark:bg-[#263B50] py-16 lg:py-24 border-b viya-border">
        <SafeImage
          src="/assets/solar/solar-hero-ground-mount.webp"
          srcSet="/assets/solar/solar-hero-ground-mount-sm.webp 760w, /assets/solar/solar-hero-ground-mount.webp 1440w"
          sizes="100vw"
          alt="Career at Viya Solar Solutions"
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-28 dark:opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF9EE]/95 via-[#FFFAF0]/86 to-[#FFF3D9]/50 dark:from-[#263B50]/92 dark:via-[#304B62]/82 dark:to-[#263B50]/55" />
        <div className="relative z-10 viya-container">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: VIYA_EASE }}
          >
            <div className="inline-flex items-center rounded-full border border-[#D9A441]/35 dark:border-[#E8C77A]/35 bg-[#FFFDF7]/85 dark:bg-[#263B50]/80 px-3.5 py-1 text-xs sm:text-sm font-semibold text-[#B8862D] dark:text-[#E8C77A] backdrop-blur-md shadow-xs">
              Viya Solar Solutions · Opportunities
            </div>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#34352F] dark:text-[#FFF8E8]">
              Career @ Viya Solar Solutions
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-[#34352F]/90 dark:text-[#FFF3D9]/90">
              Join our engineering and site execution teams delivering utility-scale ground mount
              and rooftop solar projects across India.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-24 viya-surface">
        <div className="viya-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b viya-border">
            <ClipReveal>
              <p className="text-xs font-semibold tracking-wide viya-primary-text">
                Join Our Solar Engineering &amp; EPC Team
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold viya-heading tracking-tight">
                Current Openings
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base viya-muted">
                Explore our open roles across solar ground-mount, rooftop EPC, and site engineering.
                Click View Vacancy to inspect full details and apply.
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
                className="group relative overflow-hidden rounded-2xl border border-[#E9DFC9]/95 dark:border-[#637487] bg-gradient-to-br from-[#FFFDF7] via-[#FFF9EE] to-[#FFF4DC]/75 dark:from-[#304B62]/90 dark:via-[#2B4358]/90 dark:to-[#263B50]/90 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_34px_-16px_rgba(184,134,45,0.16)] dark:shadow-[0_18px_38px_-16px_rgba(14,26,38,0.62)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#D9A441] dark:hover:border-[#E8C77A] hover:shadow-[0_22px_46px_-16px_rgba(184,134,45,0.24)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#D9A441] via-[#E8C77A] to-[#87976A] opacity-85 transition-opacity group-hover:opacity-100"
                />
                <div className="min-w-0 flex-1 pl-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center rounded-full border border-[#D9A441]/25 dark:border-[#E8C77A]/30 bg-[#FFF3D9] dark:bg-[#263B50]/80 px-3 py-0.5 text-[#9A6814] dark:text-[#F3D18B]">
                      {vacancy.department}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[#87976A]/25 dark:border-[#A8B89A]/30 bg-[#F4F6EE] dark:bg-[#243B34]/75 px-3 py-0.5 text-[#6F8254] dark:text-[#A8B89A]">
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
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9DFC9] dark:border-[#637487] bg-[#FFFDF7]/85 dark:bg-[#263B50]/75 px-3 py-1">
                      <Clock className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                      <span>Exp: {vacancy.experience}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9DFC9] dark:border-[#637487] bg-[#FFFDF7]/85 dark:bg-[#263B50]/75 px-3 py-1">
                      <MapPin className="h-3.5 w-3.5 viya-primary-text shrink-0" />
                      <span>{vacancy.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9DFC9] dark:border-[#637487] bg-[#FFFDF7]/85 dark:bg-[#263B50]/75 px-3 py-1">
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
                    className="group/btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full viya-btn-primary px-6 py-2.5 text-sm font-semibold cursor-pointer whitespace-nowrap"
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
        division="solar"
        onClose={() => setSelectedJob(null)}
      />
    </div>
  );
}
