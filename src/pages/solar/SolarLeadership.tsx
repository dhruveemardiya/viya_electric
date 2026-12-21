import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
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
      ? 'h-full w-full object-cover object-[50%_12%]'
      : 'h-full w-full pt-2 object-cover object-[56%_0%] scale-[1.42] origin-[56%_0%]',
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
  const mediaRef = useRef<HTMLDivElement>(null);
  const zoomCleanupRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    return () => {
      zoomCleanupRef.current?.stop();
    };
  }, []);

  const handleImageTrigger = () => {
    if (reducedMotion || !mediaRef.current) return;
    zoomCleanupRef.current?.stop();
    zoomCleanupRef.current = animate(
      mediaRef.current,
      { scale: [1.08, 1] },
      { duration: 0.72, ease: VIYA_EASE }
    );
  };

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-[#E9DFC9]/95 dark:border-[#637487] bg-gradient-to-br from-[#FFFDF7] via-[#FFF9EE] to-[#FFF4DC]/80 dark:from-[#304B62]/92 dark:via-[#2B4358]/92 dark:to-[#263B50]/92 p-6 sm:p-9 lg:p-11 shadow-[0_22px_54px_-22px_rgba(184,134,45,0.18)] dark:shadow-[0_24px_58px_-22px_rgba(14,26,38,0.68)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A] opacity-85"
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
            className="pointer-events-none absolute -inset-3 rounded-2xl bg-gradient-to-br from-[#E8C77A]/25 via-transparent to-[#87976A]/20 blur-xl opacity-75 transition-opacity duration-500 group-hover:opacity-100"
          />
          <button
            type="button"
            onClick={handleImageTrigger}
            aria-label={`Zoom out portrait of ${leader.name}`}
            className="relative block h-full w-full overflow-hidden rounded-xl border border-[#E9DFC9] dark:border-[#637487] bg-gradient-to-b from-[#FFF9EE] via-[#FFF3D9] to-[#E9DFC9] dark:from-[#435D70] dark:via-[#3B5569] dark:to-[#263B50] shadow-lg cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#D9A441] focus-visible:outline-offset-4"
          >
            <motion.div
              ref={mediaRef}
              initial={reducedMotion ? { scale: 1 } : { scale: 1.08 }}
              className="h-full w-full origin-center will-change-transform"
            >
              <SafeImage
                src={leader.photo}
                alt={`${leader.name} — ${leader.role}`}
                loading="eager"
                className={leader.photoClassName}
              />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Editorial Biography Column */}
      <motion.div
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6, delay: 0.06, ease: VIYA_EASE }}
        className={`lg:col-span-7 flex flex-col ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center rounded-full border border-[#87976A]/30 dark:border-[#A8B89A]/35 bg-[#F4F6EE] dark:bg-[#243B34]/75 px-3 py-1 font-mono-tech text-[11px] font-bold tracking-[0.18em] uppercase text-[#6F8254] dark:text-[#A8B89A]">
            Board of Directors
          </span>
          <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#34352F] dark:text-[#FFF8E8]">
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
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DFC9] dark:border-[#637487] bg-[#FFF3D9]/75 dark:bg-[#263B50]/80 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'about'}
              onClick={() => setActiveTab('about')}
              className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'about'
                  ? 'text-[#292A26]'
                  : 'text-[#777365] dark:text-[#E1D9C8] hover:text-[#34352F] dark:hover:text-[#FFF8E8]'
              }`}
            >
              {activeTab === 'about' && (
                <motion.span
                  layoutId={`solar-leader-tab-line-${leader.id}`}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E8C77A] via-[#F3D18B] to-[#D9A441] shadow-sm"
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
                  ? 'text-[#292A26]'
                  : 'text-[#777365] dark:text-[#E1D9C8] hover:text-[#34352F] dark:hover:text-[#FFF8E8]'
              }`}
            >
              {activeTab === 'career' && (
                <motion.span
                  layoutId={`solar-leader-tab-line-${leader.id}`}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E8C77A] via-[#F3D18B] to-[#D9A441] shadow-sm"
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
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF3D9] dark:bg-[#304B62]"
                        >
                          <span className="h-2 w-2 rounded-full bg-[#B8862D] dark:bg-[#E8C77A]" />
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
      </motion.div>
    </article>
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
            srcSet="/assets/solar/solar-hero-ground-mount-sm.webp 760w, /assets/solar/solar-hero-ground-mount.webp 1440w"
            sizes="100vw"
            alt="Viya Solar Solutions Leadership"
            priority
            className="h-full w-full object-cover object-center opacity-28 dark:opacity-35"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF9EE]/95 via-[#FFFAF0]/86 to-[#FFF3D9]/55 dark:from-[#263B50]/92 dark:via-[#304B62]/82 dark:to-[#263B50]/62" />
        <div className="relative z-10 viya-container">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="inline-flex items-center rounded-full border border-[#D9A441]/35 dark:border-[#E8C77A]/35 bg-[#FFFDF7]/85 dark:bg-[#263B50]/75 px-3.5 py-1 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#B8862D] dark:text-[#E8C77A] shadow-xs"
          >
            Viya Solar Solutions · Executive Board
          </motion.div>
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
        <div className="relative z-10 viya-container space-y-10 lg:space-y-14">
          {SOLAR_LEADER_PROFILES.map((leader, idx) => (
            <SolarLeaderEditorialProfile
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
