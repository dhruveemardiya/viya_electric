import React, { useMemo, useState } from 'react';
import { Briefcase } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { ClipReveal } from '../../components/MotionPrimitives';
import {
  NormalizedVacancy,
  VacancyDialog,
  VacancyOpeningCard,
} from '../../components/VacancyDialog';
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
  const [selectedJob, setSelectedJob] = useState<NormalizedVacancy | null>(null);

  const vacancies = useMemo(() => EV_CAREER_JOBS.map(mapEvJobToVacancy), []);

  return (
    <div className="viya-surface pt-16 md:pt-[72px]">
      <section className="relative overflow-hidden bg-[#F4FAFF] dark:bg-[#1B344D] py-16 lg:py-24 border-b viya-border">
        <SafeImage
          src="/assets/ev/ev-hero-banner.jpg"
          alt="Career at Viya EV Solutions"
          className="absolute inset-0 h-full w-full object-cover opacity-28 dark:opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F4FAFF]/95 via-[#ECF8F3]/85 to-[#E6F4FE]/50 dark:from-[#1B344D]/92 dark:via-[#22415E]/82 dark:to-[#1B344D]/58" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {vacancies.map((vacancy, idx) => (
              <VacancyOpeningCard
                key={vacancy.id}
                vacancy={vacancy}
                division="ev"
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
        division="ev"
        onClose={() => setSelectedJob(null)}
      />
    </div>
  );
}
