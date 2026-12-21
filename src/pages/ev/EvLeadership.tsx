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

  const frameShapeClass = 'rounded-xl';

  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
      className="group relative overflow-hidden rounded-3xl border border-[#BFE5CC] bg-gradient-to-br from-white via-[#F6FCF8] to-[#EBF8EF] p-6 sm:p-9 lg:p-11 shadow-[0_22px_54px_-22px_rgba(4,120,59,0.16)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] opacity-90"
      />
      {/* Portrait Column */}
      <div
        className={`lg:col-span-5 flex justify-center ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="relative w-[236px] min-[375px]:w-64 sm:w-72 lg:w-[310px] xl:w-[340px] h-[290px] min-[375px]:h-[310px] sm:h-[340px] lg:h-[370px] xl:h-[400px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-2xl bg-gradient-to-br from-[#76C822]/22 via-transparent to-[#00A651]/22 blur-xl opacity-75 transition-opacity duration-500 group-hover:opacity-100"
          />
          <div
            className={`relative h-full w-full overflow-hidden ${frameShapeClass} border border-[#BFE5CC] bg-gradient-to-b from-[#EFFBF3] via-[#E5F6EB] to-[#CDECD8] shadow-lg`}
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
          <span className="inline-flex items-center rounded-full border border-[#00A651]/25 bg-[#EBF8EF] px-3 py-1 font-mono-tech text-[11px] font-bold tracking-[0.18em] uppercase text-[#04783B]">
            Board of Directors
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B24]">
            {leader.name}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base font-bold text-[#009E4D]">
            ({leader.role})
          </p>
          <div
            aria-hidden="true"
            className="mx-auto lg:mx-0 mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
          />
        </div>

        <div className="mt-7 flex justify-center lg:justify-start">
          <div
            role="tablist"
            aria-label={`${leader.name} profile sections`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#BFE5CC] bg-[#ECF8F0] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'about'}
              onClick={() => setActiveTab('about')}
              className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'about'
                  ? 'text-white'
                  : 'text-[#315D45] hover:text-[#0B3B24]'
              }`}
            >
              {activeTab === 'about' && (
                <motion.span
                  layoutId={`leader-tab-line-${leader.id}`}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] shadow-sm"
                />
              )}
              <UserCheck className="relative z-10 h-4 w-4" />
              <span className="relative z-10">More about him</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'career'}
              onClick={() => setActiveTab('career')}
              className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'career'
                  ? 'text-white'
                  : 'text-[#315D45] hover:text-[#0B3B24]'
              }`}
            >
              {activeTab === 'career' && (
                <motion.span
                  layoutId={`leader-tab-line-${leader.id}`}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] shadow-sm"
                />
              )}
              <Briefcase className="relative z-10 h-4 w-4" />
              <span className="relative z-10">Career</span>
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
                className="space-y-4 text-sm sm:text-base leading-[1.75] text-[#214633]"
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
                className="space-y-4 text-sm sm:text-base leading-[1.75] text-[#214633]"
              >
                {leader.careerParagraph && <p>{leader.careerParagraph}</p>}
                {leader.careerItems && (
                  <ul className="space-y-3.5 pt-1">
                    {leader.careerItems.map((milestone, mIdx) => (
                      <li
                        key={mIdx}
                        className="flex items-start gap-3.5 pb-3.5 border-b last:border-b-0 last:pb-0 border-[#D8EFE0]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8F7EE]"
                        >
                          <span className="h-2 w-2 rounded-full bg-[#00A651]" />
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
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F4FBF6] via-[#EBF8EF] to-[#E1F4E7] py-16 sm:py-20 lg:py-24 border-b border-[#BFE5CC]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
        >
          <defs>
            <linearGradient id="evLeadershipHeaderArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#04783B" stopOpacity="0" />
              <stop offset="50%" stopColor="#00A651" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#76C822" stopOpacity="0" />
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
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="inline-flex items-center rounded-full border border-[#00A651]/25 bg-white/85 px-3.5 py-1 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#04783B] shadow-xs"
          >
            Viya EV Solutions · Executive Board
          </motion.div>
          <motion.h1
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
            className="mt-2.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B3B24]"
          >
            Leadership
          </motion.h1>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: VIYA_EASE }}
            className="mt-5 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
          />
        </div>
      </section>

      <section className="relative overflow-hidden py-16 lg:py-24 viya-surface">
        <div className="relative z-10 viya-container space-y-10 lg:space-y-14">
          {LEADERSHIP_TEAM.map((leader, idx) => (
            <EvLeaderEditorialProfile
              key={leader.id}
              leader={leader}
              index={idx}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
