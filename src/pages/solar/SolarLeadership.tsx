import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Briefcase, UserCheck } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../../data/siteData';
import { SOLAR_LEADERSHIP_INTRO } from '../../data/solarData';
import { SafeImage } from '../../components/SafeImage';
import { VIYA_EASE } from '../../components/MotionPrimitives';

interface SolarLeaderProfile {
  id: string;
  name: string;
  role: string;
  photo: string;
  photoClassName: string;
  moreAboutParagraphs: string[];
  careerParagraph?: string;
  careerMilestones?: string[];
}

const SOLAR_LEADER_PROFILES: SolarLeaderProfile[] = LEADERSHIP_TEAM.map((leader, idx) => ({
  id: leader.id,
  name: leader.name,
  role: leader.role,
  photo: leader.solarPhoto,
  photoClassName:
    idx === 0
      ? 'h-full w-full object-cover object-[50%_12%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]'
      : 'h-full w-full pt-2 object-cover object-[56%_0%] scale-[1.42] origin-[56%_0%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.48]',
  moreAboutParagraphs: leader.aboutParagraphs,
  careerParagraph: leader.careerParagraph,
  careerMilestones: leader.careerItems,
}));

function SolarLeaderEditorialProfile({
  leader,
  index,
  reducedMotion,
}: {
  leader: SolarLeaderProfile;
  index: number;
  reducedMotion: boolean;
}) {
  const [activeTab, setActiveTab] = useState<'about' | 'career'>('about');
  const isReversed = index % 2 === 1;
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
          {/* Offset Solar Gold-to-Green Gradient Silhouette */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 translate-x-3 translate-y-3 ${frameShapeClass} border border-[#D9A441]/40 dark:border-[#E8C77A]/35 bg-gradient-to-br from-[#F3D18B]/24 via-[#E8C77A]/16 to-[#87976A]/22 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:translate-y-2`}
          />

          {/* Subtle Flowing Rim Arc */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-[32px] border border-[#D9A441]/25 dark:border-[#E8C77A]/25"
          />

          {/* Main Portrait Frame */}
          <div
            className={`relative z-10 h-full w-full overflow-hidden ${frameShapeClass} border-2 border-white dark:border-[#435D70] bg-gradient-to-b from-[#FFF9EE] via-[#FFF3D9] to-[#E9DFC9] dark:from-[#435D70] dark:via-[#3B5569] dark:to-[#263B50] shadow-[0_22px_50px_-14px_rgba(180,140,68,0.28)] dark:shadow-[0_24px_54px_-14px_rgba(16,28,42,0.68)]`}
          >
            <SafeImage
              src={leader.photo}
              alt={`${leader.name} — ${leader.role}`}
              className={leader.photoClassName}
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
          <span className="font-mono-tech text-xs font-bold tracking-[0.2em] uppercase text-[#87976A] dark:text-[#A8B89A]">
            0{index + 1} · Board of Directors
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#34352F] dark:text-[#FFF8E8]">
            {leader.name}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base font-bold text-[#B8862D] dark:text-[#E8C77A]">
            ({leader.role})
          </p>
          <div
            aria-hidden="true"
            className="mx-auto lg:mx-0 mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A]"
          />
        </div>

        <div className="mt-7 flex justify-center lg:justify-start">
          <div
            role="tablist"
            aria-label={`${leader.name} profile sections`}
            className="inline-flex items-center gap-5 min-[375px]:gap-7 border-b border-[#E9DFC9] dark:border-[#637487]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'about'}
              onClick={() => setActiveTab('about')}
              className={`relative inline-flex min-h-[42px] items-center gap-2 px-1 pb-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'about'
                  ? 'text-[#B8862D] dark:text-[#E8C77A]'
                  : 'text-[#777365] dark:text-[#E1D9C8] hover:text-[#34352F] dark:hover:text-[#FFF8E8]'
              }`}
            >
              <UserCheck className="h-4 w-4" />
              <span>More about him</span>
              {activeTab === 'about' && (
                <motion.span
                  layoutId={`solar-leader-tab-line-${leader.id}`}
                  className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-to-r from-[#D9A441] to-[#87976A]"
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
                  ? 'text-[#B8862D] dark:text-[#E8C77A]'
                  : 'text-[#777365] dark:text-[#E1D9C8] hover:text-[#34352F] dark:hover:text-[#FFF8E8]'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              <span>Career</span>
              {activeTab === 'career' && (
                <motion.span
                  layoutId={`solar-leader-tab-line-${leader.id}`}
                  className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-to-r from-[#D9A441] to-[#87976A]"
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
                className="space-y-4 text-sm sm:text-base leading-[1.75] text-[#34352F]/90 dark:text-[#FFF3D9]/90"
              >
                {leader.moreAboutParagraphs.map((para, pIdx) => (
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
                className="space-y-4 text-sm sm:text-base leading-[1.75] text-[#34352F]/90 dark:text-[#FFF3D9]/90"
              >
                {leader.careerParagraph && <p>{leader.careerParagraph}</p>}
                {leader.careerMilestones && (
                  <ul className="space-y-3.5 pt-1">
                    {leader.careerMilestones.map((milestone, mIdx) => (
                      <li
                        key={mIdx}
                        className="flex items-start gap-3.5 pb-3.5 border-b last:border-b-0 last:pb-0 border-[#E9DFC9] dark:border-[#637487]"
                      >
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF3D9] dark:bg-[#304B62] font-mono-tech text-[11px] font-bold text-[#B8862D] dark:text-[#E8C77A]">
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

export function SolarLeadership() {
  const reducedMotion = !!useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#FFF9EE] dark:bg-[#263B50] py-16 sm:py-20 lg:py-24 border-b viya-border"
      >
        <motion.div
          style={reducedMotion ? undefined : { y: heroY }}
          className="pointer-events-none absolute -inset-y-8 inset-x-0 will-change-transform"
        >
          <SafeImage
            src="/assets/solar/solar-hero-ground-mount.webp"
            alt="Viya Solar Solutions Leadership"
            className="h-full w-full object-cover object-center opacity-28 dark:opacity-35"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF9EE]/95 via-[#FFFAF0]/86 to-[#FFF3D9]/55 dark:from-[#263B50]/92 dark:via-[#304B62]/82 dark:to-[#263B50]/62" />
        <div className="relative z-10 viya-container">
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#B8862D] dark:text-[#E8C77A]"
          >
            Viya Solar Solutions · Executive Board
          </motion.p>
          <motion.h1
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
            className="mt-2.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#34352F] dark:text-[#FFF8E8]"
          >
            {SOLAR_LEADERSHIP_INTRO.heading}
          </motion.h1>
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: VIYA_EASE }}
            className="mt-4 max-w-2xl text-base text-[#34352F]/90 dark:text-[#FFF3D9]/90 leading-relaxed"
          >
            {SOLAR_LEADERSHIP_INTRO.body}
          </motion.p>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.72, delay: 0.16, ease: VIYA_EASE }}
            className="mt-5 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A]"
          />
        </div>
      </section>

      <section className="relative overflow-hidden py-16 lg:py-24 viya-surface">
        <div className="relative z-10 viya-container space-y-16 lg:space-y-24">
          {SOLAR_LEADER_PROFILES.map((leader, idx) => (
            <React.Fragment key={leader.id}>
              {idx > 0 && (
                <div
                  aria-hidden="true"
                  className="h-px w-full bg-gradient-to-r from-transparent via-[#E9DFC9] dark:via-[#637487] to-transparent"
                />
              )}
              <SolarLeaderEditorialProfile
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
