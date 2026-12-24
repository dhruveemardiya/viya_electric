import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, Briefcase, UserCheck } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { LeadershipPortraitFrame } from '../../components/LeadershipPortraitFrame';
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
      ? 'h-full w-full object-cover object-[50%_12%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/portrait:scale-[1.035]'
      : 'h-full w-full pt-2 object-cover object-[56%_0%] scale-[1.42] origin-[56%_0%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/portrait:scale-[1.46]';

  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
      className="group relative overflow-hidden rounded-3xl border border-[#CBEBD6] bg-white p-6 sm:p-9 lg:p-11 shadow-[0_20px_52px_-22px_rgba(4,120,59,0.14)] grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center"
    >
      {/* Subtle diagonal geometric corner accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 260"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute top-0 bottom-0 h-full w-36 sm:w-52 opacity-65 ${
          isReversed ? 'left-0 -scale-x-100' : 'right-0'
        }`}
      >
        <defs>
          <linearGradient id={`evCardCorner-${leader.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6F7EC" stopOpacity="0" />
            <stop offset="55%" stopColor="#BCEAD0" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#76C822" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <polygon points="105,0 220,0 220,175 155,115" fill={`url(#evCardCorner-${leader.id})`} />
        <polygon points="150,95 220,30 220,245 85,245" fill="#EBF8EF" fillOpacity="0.55" />
      </svg>

      {/* Portrait Column — Common Signature Cinematic Reveal */}
      <div
        className={`relative z-10 lg:col-span-5 flex justify-center ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <LeadershipPortraitFrame
          src={leader.evPhoto}
          alt={`${leader.name} — ${leader.role}`}
          photoClassName={photoClassName}
          accent="ev"
          index={index}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Editorial Biography Column */}
      <div
        className={`relative z-10 lg:col-span-7 flex flex-col ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center rounded-full border border-[#00A651]/35 bg-[#F4FBF6] px-3.5 py-1 font-mono-tech text-[11px] font-bold tracking-[0.16em] uppercase text-[#04783B]">
            Board of Directors
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B3B24]">
            {leader.name}
          </h2>
          <p className="mt-1 text-sm sm:text-base font-bold text-[#00994A]">
            ({leader.role})
          </p>
        </div>

        {/* Standalone Pill Buttons matching mockup */}
        <div
          role="tablist"
          aria-label={`${leader.name} profile sections`}
          className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'about'}
            onClick={() => setActiveTab('about')}
            className={`group/btn inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeTab === 'about'
                ? 'bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#68BE20] text-white shadow-[0_10px_24px_-8px_rgba(4,120,59,0.5)]'
                : 'border border-[#CBEBD6] bg-white text-[#15442A] hover:border-[#00A651] hover:bg-[#F4FBF6]'
            }`}
          >
            <UserCheck className="h-4 w-4 shrink-0" />
            <span>More about him</span>
            <ArrowRight
              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                activeTab === 'about'
                  ? 'opacity-95 group-hover/btn:translate-x-0.5'
                  : 'opacity-45 group-hover/btn:translate-x-0.5'
              }`}
            />
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'career'}
            onClick={() => setActiveTab('career')}
            className={`group/btn inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeTab === 'career'
                ? 'bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#68BE20] text-white shadow-[0_10px_24px_-8px_rgba(4,120,59,0.5)]'
                : 'border border-[#CBEBD6] bg-white text-[#15442A] hover:border-[#00A651] hover:bg-[#F4FBF6]'
            }`}
          >
            <Briefcase className="h-4 w-4 shrink-0" />
            <span>Career</span>
            {activeTab === 'career' && (
              <ArrowRight className="h-3.5 w-3.5 opacity-95 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            )}
          </button>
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
                className="space-y-4 text-sm sm:text-[15px] leading-[1.78] text-[#214633]"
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
                className="space-y-4 text-sm sm:text-[15px] leading-[1.78] text-[#214633]"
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
    <div className="bg-white pt-[76px] sm:pt-[84px]">
      {/* Airy Hero with Right Landscape Photo & Sweeping Multi-Layer EV Wave */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4FBF6] via-[#FFFFFF] to-[#EBF8EF] pt-12 sm:pt-14 lg:pt-16 pb-20 sm:pb-24 lg:pb-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SafeImage
            src="/assets/ev/ev-hero-banner.webp"
            alt=""
            priority
            className="h-full w-full object-cover object-right opacity-80 sm:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF] via-[#F7FCF9]/92 via-42% to-[#EBF8EF]/15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/65 via-transparent to-[#04572C]/10" />
        </div>

        <div className="relative z-10 viya-container">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: VIYA_EASE }}
            className="inline-flex items-center rounded-full border border-[#00A651]/35 bg-white/95 px-3.5 py-1 text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#04783B] shadow-xs"
          >
            Viya EV Solutions · Executive Board
          </motion.div>
          <motion.h1
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: VIYA_EASE }}
            className="mt-3 font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#0B3B24]"
          >
            Leadership
          </motion.h1>
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: VIYA_EASE }}
            className="mt-3 max-w-lg text-base sm:text-[17px] leading-relaxed font-medium text-[#214633]"
          >
            Driving a cleaner, greener and more sustainable future with innovation and expertise.
          </motion.p>
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.72, delay: 0.15, ease: VIYA_EASE }}
            className="mt-4 h-[3px] w-16 origin-left rounded-full bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]"
          />
        </div>

        {/* Multi-layered sweeping S-wave transition */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 128"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[60px] sm:h-[88px] lg:h-[112px] w-full"
        >
          <defs>
            <linearGradient id="evHeroWaveRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#034C27" />
              <stop offset="52%" stopColor="#009B4B" />
              <stop offset="100%" stopColor="#76C822" />
            </linearGradient>
          </defs>
          <path
            d="M0,72 C340,122 860,36 1440,6 L1440,128 L0,128 Z"
            fill="#8EDB3D"
            fillOpacity="0.45"
          />
          <path
            d="M0,80 C360,126 900,44 1440,16 L1440,128 L0,128 Z"
            fill="url(#evHeroWaveRibbon)"
          />
          <path
            d="M0,98 C390,128 960,56 1440,44 L1440,128 L0,128 Z"
            fill="#FFFFFF"
          />
        </svg>
      </section>

      <section className="relative overflow-hidden py-10 sm:py-14 lg:py-20 bg-gradient-to-b from-[#FFFFFF] via-[#F7FCF9] to-[#FFFFFF]">
        <div className="relative z-10 viya-container space-y-10 lg:space-y-12">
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
