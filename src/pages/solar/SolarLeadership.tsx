import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Briefcase, User } from 'lucide-react';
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
      ? 'h-full w-full object-contain object-bottom pt-2 transition-transform duration-500 ease-out group-hover:scale-105'
      : 'h-full w-full pt-2 object-cover object-[56%_0%] scale-[1.66] origin-[56%_0%] transition-transform duration-500 ease-out group-hover:scale-[1.72]',
  moreAboutParagraphs: leader.aboutParagraphs,
  careerParagraph: leader.careerParagraph,
  careerMilestones: leader.careerItems,
}));

function SolarLeaderCard({
  leader,
  index,
  reducedMotion,
  canHoverTilt,
}: {
  leader: SolarLeaderProfile;
  index: number;
  reducedMotion: boolean;
  canHoverTilt: boolean;
}) {
  const [activeTab, setActiveTab] = useState<'about' | 'career'>('about');
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const enableTilt = canHoverTilt && !reducedMotion;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gx = useMotionValue(260);
  const gy = useMotionValue(180);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 200,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), {
    stiffness: 200,
    damping: 26,
  });
  const glowBg = useMotionTemplate`radial-gradient(380px circle at ${gx}px ${gy}px, rgba(232, 199, 122, 0.18), transparent 72%)`;

  return (
    <motion.div
      initial={
        reducedMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, x: index === 0 ? -24 : 24, y: 24, scale: 0.96 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.75, delay: index * 0.12, ease: VIYA_EASE }}
      style={{ perspective: enableTilt ? '1200px' : undefined }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={(e) => {
          if (!enableTilt || !cardRef.current) return;
          const rect = cardRef.current.getBoundingClientRect();
          const px = e.clientX - rect.left;
          const py = e.clientY - rect.top;
          gx.set(px);
          gy.set(py);
          mx.set(px / rect.width - 0.5);
          my.set(py / rect.height - 0.5);
        }}
        onMouseLeave={() => {
          setHovered(false);
          mx.set(0);
          my.set(0);
        }}
        style={enableTilt ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-[#E9DFC9] dark:border-[#637487] bg-white/95 dark:bg-[#3B5569]/95 shadow-[0_22px_54px_-18px_rgba(180,140,68,0.18)] dark:shadow-[0_26px_60px_-18px_rgba(20,34,48,0.58)] transition-[border-color,box-shadow] duration-300 hover:border-[#D9AD59] dark:hover:border-[#E8C77A] hover:shadow-[0_30px_68px_-18px_rgba(217,164,65,0.28)] will-change-transform"
      >
        {enableTilt && (
          <motion.div
            aria-hidden="true"
            style={{ background: glowBg, opacity: hovered ? 1 : 0 }}
            className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          />
        )}

        <div className="relative z-10 flex flex-col items-center">
          <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-gradient-to-br from-[#FFF3D9] via-[#F3D18B] to-[#E8C77A] dark:from-[#263B50] dark:via-[#304B62] dark:to-[#435D70]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FFFDF5]/40 dark:bg-[#E8C77A]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-[#D9A441]/25 dark:bg-[#F3D18B]/15 blur-2xl"
            />
            <div className="relative z-10 flex items-center justify-between px-7 pt-5 text-xs font-semibold tracking-wider text-[#34352F] dark:text-[#FFF3D9]">
              <span>VIYA SOLAR</span>
              <span className="font-mono-tech">0{index + 1} · BOARD</span>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 600 64"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 -bottom-[1px] h-12 sm:h-14 w-full"
            >
              <path
                d="M0,64 L0,20 Q300,72 600,20 L600,64 Z"
                className="fill-white dark:fill-[#3B5569]"
              />
            </svg>
          </div>

          <div className="relative -mt-24 sm:-mt-28 flex items-center justify-center">
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 236 236"
              animate={reducedMotion ? undefined : { rotate: index === 0 ? 360 : -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute h-[216px] w-[216px] sm:h-[238px] sm:w-[238px]"
            >
              <circle
                cx="118"
                cy="118"
                r="114"
                fill="none"
                stroke={`url(#solarLeaderRingGrad-${leader.id})`}
                strokeWidth="2"
                strokeDasharray="10 9"
                className="opacity-75 transition-opacity duration-300 group-hover:opacity-100"
              />
              <defs>
                <linearGradient id={`solarLeaderRingGrad-${leader.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D9A441" />
                  <stop offset="50%" stopColor="#E8C77A" />
                  <stop offset="100%" stopColor="#F3D18B" />
                </linearGradient>
              </defs>
            </motion.svg>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-44 w-44 sm:h-48 sm:w-48 rounded-full bg-[#E8C77A]/28 dark:bg-[#E8C77A]/24 blur-2xl transition-transform duration-500 group-hover:scale-110"
            />
            <div className="relative z-10 h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-full border-[5px] border-white dark:border-[#3B5569] bg-gradient-to-b from-[#FFF9EE] via-[#FFF3D9] to-[#EADFCB] dark:from-[#435D70] dark:via-[#354F63] dark:to-[#263B50] shadow-[0_18px_40px_-12px_rgba(180,140,68,0.30)] dark:shadow-[0_20px_44px_-12px_rgba(20,34,48,0.65)] ring-2 ring-[#E8C77A]/50 dark:ring-[#E8C77A]/45">
              <SafeImage
                src={leader.photo}
                alt={`${leader.name} — ${leader.role}`}
                className={leader.photoClassName}
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col px-6 pb-8 pt-6 sm:px-9 sm:pb-10">
          <div className="text-center">
            <h2 className="text-2xl sm:text-[1.7rem] font-extrabold tracking-tight text-[#34352F] dark:text-[#FFF8E8]">
              {leader.name}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base font-bold text-[#B8862D] dark:text-[#E8C77A]">
              ({leader.role})
            </p>
            <div
              aria-hidden="true"
              className="mx-auto mt-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#F3D18B]"
            />
          </div>

          <div className="mt-6 flex justify-center">
            <div
              role="tablist"
              aria-label={`${leader.name} profile sections`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9DFC9] dark:border-[#637487] bg-[#F7F0E3] dark:bg-[#304B62] p-1.5 shadow-inner"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'about'}
                onClick={() => setActiveTab('about')}
                className={`group/tab relative inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4.5 py-2 text-xs sm:text-sm font-bold transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] cursor-pointer whitespace-nowrap ${
                  activeTab === 'about'
                    ? 'text-[#242119]'
                    : 'text-[#6A6353] dark:text-[#E1D9C8] hover:text-[#34352F] dark:hover:text-[#FFF8E8] hover:bg-[#FFFDF5]/70 dark:hover:bg-[#3B5569]/75'
                }`}
              >
                {activeTab === 'about' && (
                  <motion.span
                    layoutId={`solar-leader-tab-pill-${leader.id}`}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#F3D18B] via-[#E8C77A] to-[#D9AD59] shadow-[0_10px_22px_-6px_rgba(217,164,65,0.55)] border border-[#C99432]/40"
                  />
                )}
                <User className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover/tab:scale-110" />
                <span className="relative z-10">More about him</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'career'}
                onClick={() => setActiveTab('career')}
                className={`group/tab relative inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4.5 py-2 text-xs sm:text-sm font-bold transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] cursor-pointer whitespace-nowrap ${
                  activeTab === 'career'
                    ? 'text-[#242119]'
                    : 'text-[#6A6353] dark:text-[#E1D9C8] hover:text-[#34352F] dark:hover:text-[#FFF8E8] hover:bg-[#FFFDF5]/70 dark:hover:bg-[#3B5569]/75'
                }`}
              >
                {activeTab === 'career' && (
                  <motion.span
                    layoutId={`solar-leader-tab-pill-${leader.id}`}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#F3D18B] via-[#E8C77A] to-[#D9AD59] shadow-[0_10px_22px_-6px_rgba(217,164,65,0.55)] border border-[#C99432]/40"
                  />
                )}
                <Briefcase className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover/tab:scale-110" />
                <span className="relative z-10">Career</span>
              </button>
            </div>
          </div>

          <div className="mt-6 flex-1 rounded-2xl border border-[#E9DFC9] dark:border-[#637487] bg-[#FFFAF0]/90 dark:bg-[#304B62]/85 p-5 sm:p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'about' ? (
                <motion.div
                  key="about"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: VIYA_EASE }}
                  className="space-y-4 text-sm sm:text-[0.96rem] leading-relaxed text-[#34352F] dark:text-[#FFF3D9]"
                >
                  {leader.moreAboutParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="career"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: VIYA_EASE }}
                  className="space-y-4 text-sm sm:text-[0.96rem] leading-relaxed text-[#34352F] dark:text-[#FFF3D9]"
                >
                  {leader.careerParagraph && <p>{leader.careerParagraph}</p>}
                  {leader.careerMilestones && (
                    <ul className="space-y-3">
                      {leader.careerMilestones.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 pb-3 border-b last:border-b-0 last:pb-0 border-[#E9DFC9] dark:border-[#637487]"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF3D9] dark:bg-[#435D70] font-mono-tech text-[11px] font-bold text-[#B8862D] dark:text-[#E8C77A]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{item}</span>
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
    </motion.div>
  );
}

export function SolarLeadership() {
  const reducedMotion = !!useReducedMotion();
  const [canHoverTilt, setCanHoverTilt] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHoverTilt(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <div className="viya-surface pt-16 md:pt-[72px]">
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
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
            className="mt-5 h-[3px] w-20 origin-left rounded-full bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#F3D18B]"
          />
        </div>
      </section>

      <section className="relative overflow-hidden py-16 lg:py-24 viya-surface">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#E8C77A]/16 dark:bg-[#E8C77A]/12 blur-[110px]" />
          <div className="absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-[#F3D18B]/14 dark:bg-[#F3D18B]/10 blur-[110px]" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {SOLAR_LEADER_PROFILES.map((leader, idx) => (
              <SolarLeaderCard
                key={leader.id}
                leader={leader}
                index={idx}
                reducedMotion={reducedMotion}
                canHoverTilt={canHoverTilt}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
