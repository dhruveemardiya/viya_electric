import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { SOLAR_CAREER_JOBS, SolarCareerJob } from '../../data/solarData';
import { SafeImage } from '../../components/SafeImage';
import { ClipReveal, VIYA_EASE } from '../../components/MotionPrimitives';
import {
  NormalizedVacancy,
  VacancyDialog,
  VacancyOpeningCard,
} from '../../components/VacancyDialog';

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
  const prefersReduced = !!useReducedMotion();
  const [selectedJob, setSelectedJob] = useState<NormalizedVacancy | null>(null);

  const vacancies = useMemo(() => SOLAR_CAREER_JOBS.map(mapSolarJobToVacancy), []);

  return (
    <div className="viya-surface pt-16 md:pt-[72px]">
      <section className="relative overflow-hidden bg-[#FFF9EE] dark:bg-[#263B50] py-16 lg:py-24 border-b viya-border">
        <SafeImage
          src="/assets/solar/solar-hero-ground-mount.webp"
          alt="Career at Viya Solar Solutions"
          className="absolute inset-0 h-full w-full object-cover opacity-28 dark:opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF9EE]/95 via-[#FFFAF0]/86 to-[#FFF3D9]/50 dark:from-[#263B50]/92 dark:via-[#304B62]/82 dark:to-[#263B50]/55" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: VIYA_EASE }}
          >
            <p className="text-sm font-semibold text-[#B8862D] dark:text-[#E8C77A]">
              Viya Solar Solutions · Opportunities
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#34352F] dark:text-[#FFF8E8]">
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {vacancies.map((vacancy, idx) => (
              <VacancyOpeningCard
                key={vacancy.id}
                vacancy={vacancy}
                division="solar"
                index={idx}
                isSelected={selectedJob?.id === vacancy.id}
                onSelect={() => setSelectedJob(vacancy)}
              />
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
