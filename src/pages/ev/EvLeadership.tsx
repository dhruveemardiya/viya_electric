import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { Briefcase, UserCheck } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { VIYA_EASE } from '../../components/MotionPrimitives';
import { LEADERSHIP_TEAM, LeaderProfile } from '../../data/siteData';

function EvLeaderEditorialProfile({
  leader,
  index,
  reducedMotion,
}: {
  leader: LeaderProfile;
  index: number;
  reducedMotion: boolean;
}) {
  const [activeTab, setActiveTab] = useState<'about' | 'career'>('about');
  const isReversed = index % 2 === 1;

  const photoClassName =
    index === 0
      ? 'h-full w-full object-cover object-[50%_12%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]'
      : 'h-full w-full pt-2 object-cover object-[56%_0%] scale-[1.42] origin-[56%_0%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.48]';

  const frameShapeClass = 'rounded-[28px]';

  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
      className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
    >
      {/* Portrait Column */}
      <div
        className={`lg:col-span-5 flex justify-center ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="relative w-[236px] min-[375px]:w-64 sm:w-72 lg:w-[310px] xl:w-[340px] h-[290px] min-[375px]:h-[310px] sm:h-[340px] lg:h-[370px] xl:h-[400px]">
          {/* Offset Organic Gradient Silhouette */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 translate-x-3 translate-y-3 ${frameShapeClass} border border-[#00A859]/35 dark:border-[#1FD17A]/35 bg-gradient-to-br from-[#176EAD]/16 via-[#3199D5]/12 to-[#00A859]/22 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:translate-y-2`}
          />

          {/* Subtle Flowing Rim Arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-[32px] border border-[#3199D5]/22 dark:border-[#55B5F2]/25"
          />

          {/* Main Portrait Frame */}
          <div
            className={`relative z-10 h-full w-full overflow-hidden ${frameShapeClass} border-2 border-white dark:border-[#2B4E6E] bg-gradient-to-b from-[#EAF4FD] via-[#ECF8F3] to-[#C7E3DE] dark:from-[#335A7C] dark:via-[#274A69] dark:to-[#1B344D] shadow-[0_22px_50px_-14px_rgba(15,87,147,0.32)] dark:shadow-[0_24px_54px_-14px_rgba(8,20,34,0.72)]`}
          >
            <SafeImage
              src={leader.evPhoto}
              alt={`${leader.name} — ${leader.role}`}
              className={photoClassName}
            />
          </div>
        </div>
      </div>

      {/* Editorial Biography Column */}
      <div
        className={`lg:col-span-7 flex flex-col ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="text-center lg:text-left">
          <span className="font-mono-tech text-xs font-bold tracking-[0.2em] uppercase text-[#00A859] dark:text-[#1FD17A]">
            0{index + 1} · Board of Directors
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#153A59] dark:text-[#F2F7FC]">
            {leader.name}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base font-bold text-[#176EAD] dark:text-[#55B5F2]">
            ({leader.role})
          </p>
          <div
            aria-hidden="true"
            className="mx-auto lg:mx-0 mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#00B557] via-[#3199D5] to-[#7DD3FC]"
          />
        </div>

        <div className="mt-7 flex justify-center lg:justify-start">
          <div
            role="tablist"
            aria-label={`${leader.name} profile sections`}
            className="inline-flex items-center gap-5 min-[375px]:gap-7 border-b border-[#CEE1F2] dark:border-[#365B80]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'about'}
              onClick={() => setActiveTab('about')}
              className={`relative inline-flex min-h-[42px] items-center gap-2 px-1 pb-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'about'
                  ? 'text-[#176EAD] dark:text-[#55B5F2]'
                  : 'text-[#405B73] dark:text-[#C5D8EB] hover:text-[#153A59] dark:hover:text-white'
              }`}
            >
              <UserCheck className="h-4 w-4" />
              <span>More about him</span>
              {activeTab === 'about' && (
                <motion.span
                  layoutId={`leader-tab-line-${leader.id}`}
                  className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-to-r from-[#176EAD] to-[#00A859]"
                />
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'career'}
              onClick={() => setActiveTab('career')}
              className={`relative inline-flex min-h-[42px] items-center gap-2 px-1 pb-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'career'
                  ? 'text-[#176EAD] dark:text-[#55B5F2]'
                  : 'text-[#405B73] dark:text-[#C5D8EB] hover:text-[#153A59] dark:hover:text-white'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              <span>Career</span>
              {activeTab === 'career' && (
                <motion.span
                  layoutId={`leader-tab-line-${leader.id}`}
                  className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-to-r from-[#176EAD] to-[#00A859]"
                />
              )}
            </button>
          </div>
        </div>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            {activeTab === 'about' ? (
              <motion.div
                key="about"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: VIYA_EASE }}
                className="space-y-4 text-sm sm:text-base leading-[1.75] text-[#35526B] dark:text-[#D9E7F5]"
              >
                {leader.aboutParagraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="career"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: VIYA_EASE }}
                className="space-y-4 text-sm sm:text-base leading-[1.75] text-[#35526B] dark:text-[#D9E7F5]"
              >
                {leader.careerParagraph && <p>{leader.careerParagraph}</p>}
                {leader.careerItems && (
                  <ul className="space-y-3.5 pt-1">
                    {leader.careerItems.map((milestone, mIdx) => (
                      <li
                        key={mIdx}
                        className="flex items-start gap-3.5 pb-3.5 border-b last:border-b-0 last:pb-0 border-[#DCEBF8] dark:border-[#2E5073]"
                      >
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF4FD] dark:bg-[#234568] font-mono-tech text-[11px] font-bold text-[#176EAD] dark:text-[#66C0F4]">
                          {String(mIdx + 1).padStart(2, '0')}
                        </span>
                        <span>{milestone}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
}

export function EvLeadership() {
  const reducedMotion = !!useReducedMotion();

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F4FAFF] via-[#ECF8F3] to-[#E3F3FD] dark:from-[#1B344D] dark:via-[#22415E] dark:to-[#18334D] py-16 sm:py-20 lg:py-24 border-b viya-border">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45 dark:opacity-35"
        >
          <defs>
            <linearGradient id="evLeadershipHeaderArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#176EAD" stopOpacity="0" />
              <stop offset="50%" stopColor="#00A859" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3BA3E8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-40,210 C340,120 760,240 1480,100"
            fill="none"
            stroke="url(#evLeadershipHeaderArc)"
            strokeWidth="2"
          />
          <path
            d="M-40,240 C420,160 880,260 1480,150"
            fill="none"
            stroke="url(#evLeadershipHeaderArc)"
            strokeWidth="1.25"
            strokeOpacity="0.6"
          />
        </svg>

        <div className="relative z-10 viya-container">
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00A859] dark:text-[#1FD17A]"
          >
            Viya EV Solutions · Executive Board
          </motion.p>
          <motion.h1
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
            className="mt-2.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F375C] dark:text-[#F4FAFF]"
          >
            Leadership
          </motion.h1>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: VIYA_EASE }}
            className="mt-5 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r from-[#00B557] via-[#3199D5] to-[#7DD3FC]"
          />
        </div>
      </section>

      <section className="relative overflow-hidden py-16 lg:py-24 viya-surface">
        <div className="relative z-10 viya-container space-y-16 lg:space-y-24">
          {LEADERSHIP_TEAM.map((leader, idx) => (
            <React.Fragment key={leader.id}>
              {idx > 0 && (
                <div
                  aria-hidden="true"
                  className="h-px w-full bg-gradient-to-r from-transparent via-[#CBE0F3] dark:via-[#34567A] to-transparent"
                />
              )}
              <EvLeaderEditorialProfile
                leader={leader}
                index={idx}
                reducedMotion={reducedMotion}
              />
            </React.Fragment>
          ))}
        </div>
      </section>
    </div>
  );
}
