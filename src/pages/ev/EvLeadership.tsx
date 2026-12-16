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
import { Briefcase, UserCheck } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { VIYA_EASE } from '../../components/MotionPrimitives';
import { LEADERSHIP_TEAM, LeaderProfile } from '../../data/siteData';

function EvLeaderCard({
  leader,
  index,
  reducedMotion,
  canHoverTilt,
}: {
  leader: LeaderProfile;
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
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), { stiffness: 200, damping: 26 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 200, damping: 26 });
  const glowBg = useMotionTemplate`radial-gradient(380px circle at ${gx}px ${gy}px, rgba(49, 153, 213, 0.14), transparent 72%)`;

  const photoClassName =
    index === 0
      ? 'h-full w-full object-contain object-bottom pt-2 transition-transform duration-500 ease-out group-hover:scale-105'
      : 'h-full w-full pt-2 object-cover object-[56%_0%] scale-[1.66] origin-[56%_0%] transition-transform duration-500 ease-out group-hover:scale-[1.72]';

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
        className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-[#C7E3DE] dark:border-[#4A6D8C] bg-white/95 dark:bg-[#2B4E6E]/95 shadow-[0_22px_54px_-18px_rgba(15,87,147,0.18)] dark:shadow-[0_26px_60px_-18px_rgba(12,26,42,0.58)] transition-[border-color,box-shadow] duration-300 hover:border-[#00A859] dark:hover:border-[#1FD17A] hover:shadow-[0_30px_68px_-18px_rgba(0,168,89,0.28)] will-change-transform"
      >
        {enableTilt && (
          <motion.div
            aria-hidden="true"
            style={{ background: glowBg, opacity: hovered ? 1 : 0 }}
            className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          />
        )}

        <div className="relative z-10 flex flex-col items-center">
          <div className="relative h-36 sm:h-40 w-full overflow-hidden bg-gradient-to-br from-[#0F5793] via-[#176EAD] to-[#00A859] dark:from-[#1B344D] dark:via-[#22415E] dark:to-[#008A48]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sky-300/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-[#00B557]/20 blur-2xl"
            />
            <div className="relative z-10 flex items-center justify-between px-7 pt-5 text-xs font-semibold tracking-wider text-sky-100/90">
              <span>VIYA ELECTRIC</span>
              <span className="font-mono-tech">0{index + 1} · BOARD</span>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 600 64"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 -bottom-[1px] h-12 sm:h-14 w-full"
            >
              <path d="M0,64 L0,20 Q300,72 600,20 L600,64 Z" className="fill-white dark:fill-[#2B4E6E]" />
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
                stroke={`url(#leaderRingGrad-${leader.id})`}
                strokeWidth="2"
                strokeDasharray="10 9"
                className="opacity-75 transition-opacity duration-300 group-hover:opacity-100"
              />
              <defs>
                <linearGradient id={`leaderRingGrad-${leader.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00B557" />
                  <stop offset="50%" stopColor="#3199D5" />
                  <stop offset="100%" stopColor="#7DD3FC" />
                </linearGradient>
              </defs>
            </motion.svg>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-44 w-44 sm:h-48 sm:w-48 rounded-full bg-[#3199D5]/22 dark:bg-[#55B5F2]/26 blur-2xl transition-transform duration-500 group-hover:scale-110"
            />
            <div className="relative z-10 h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-full border-[5px] border-white dark:border-[#2B4E6E] bg-gradient-to-b from-[#EAF4FD] via-[#ECF8F3] to-[#C7E3DE] dark:from-[#335A7C] dark:via-[#274A69] dark:to-[#1B344D] shadow-[0_18px_40px_-12px_rgba(15,87,147,0.34)] dark:shadow-[0_20px_44px_-12px_rgba(12,26,42,0.7)] ring-2 ring-[#00A859]/35 dark:ring-[#1FD17A]/40">
              <SafeImage
                src={leader.evPhoto}
                alt={`${leader.name} — ${leader.role}`}
                className={photoClassName}
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col px-6 pb-8 pt-6 sm:px-9 sm:pb-10">
          <div className="text-center">
            <h2 className="text-2xl sm:text-[1.7rem] font-extrabold tracking-tight text-[#153A59] dark:text-[#F2F7FC]">
              {leader.name}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base font-bold text-[#176EAD] dark:text-[#55B5F2]">
              ({leader.role})
            </p>
            <div
              aria-hidden="true"
              className="mx-auto mt-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#00B557] via-[#3199D5] to-[#7DD3FC]"
            />
          </div>

          <div className="mt-6 flex justify-center">
            <div
              role="tablist"
              aria-label={`${leader.name} profile sections`}
              className="inline-flex items-center gap-1 rounded-xl border border-[#CEE1F2] dark:border-[#365B80] bg-[#EFF6FD] dark:bg-[#17304A] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'about'}
                onClick={() => setActiveTab('about')}
                className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'about'
                    ? 'text-white'
                    : 'text-[#405B73] dark:text-[#C5D8EB] hover:text-[#153A59] dark:hover:text-white'
                }`}
              >
                {activeTab === 'about' && (
                  <motion.span
                    layoutId={`leader-tab-pill-${leader.id}`}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#176EAD] to-[#3199D5] shadow-[0_8px_18px_-6px_rgba(23,110,173,0.6)]"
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
                className={`relative inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'career'
                    ? 'text-white'
                    : 'text-[#405B73] dark:text-[#C5D8EB] hover:text-[#153A59] dark:hover:text-white'
                }`}
              >
                {activeTab === 'career' && (
                  <motion.span
                    layoutId={`leader-tab-pill-${leader.id}`}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#176EAD] to-[#3199D5] shadow-[0_8px_18px_-6px_rgba(23,110,173,0.6)]"
                  />
                )}
                <Briefcase className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Career</span>
              </button>
            </div>
          </div>

          <div className="mt-6 flex-1 rounded-2xl border border-[#DCEBF8] dark:border-[#315578] bg-[#F7FBFF]/80 dark:bg-[#19334E]/80 p-5 sm:p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'about' ? (
                <motion.div
                  key="about"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: VIYA_EASE }}
                  className="space-y-4 text-sm sm:text-[0.96rem] leading-relaxed text-[#35526B] dark:text-[#D9E7F5]"
                >
                  {leader.aboutParagraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="career"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: VIYA_EASE }}
                  className="space-y-4 text-sm sm:text-[0.96rem] leading-relaxed text-[#35526B] dark:text-[#D9E7F5]"
                >
                  {leader.careerParagraph && <p>{leader.careerParagraph}</p>}
                  {leader.careerItems && (
                    <ul className="space-y-3">
                      {leader.careerItems.map((milestone, mIdx) => (
                        <li
                          key={mIdx}
                          className="flex items-start gap-3 pb-3 border-b last:border-b-0 last:pb-0 border-[#DCEBF8] dark:border-[#2E5073]"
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
    </motion.div>
  );
}

export function EvLeadership() {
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
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <div className="viya-surface pt-16 md:pt-[72px]">
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#F4FAFF] dark:bg-[#1B344D] py-16 sm:py-20 lg:py-24 border-b viya-border"
      >
        <motion.div
          style={reducedMotion ? undefined : { y: bgY }}
          className="pointer-events-none absolute -inset-y-8 inset-x-0 will-change-transform"
        >
          <SafeImage
            src="/assets/ev/leadership/ev-leadership-banner.jpg"
            alt="Viya EV Solutions Leadership"
            className="h-full w-full object-cover object-center opacity-28 dark:opacity-35"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#F4FAFF]/95 via-[#ECF8F3]/85 to-[#E6F4FE]/55 dark:from-[#1B344D]/92 dark:via-[#22415E]/82 dark:to-[#1B344D]/60" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#3199D5]/12 dark:bg-[#3B9BE0]/18 blur-[110px]" />
          <div className="absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-[#00B557]/10 dark:bg-[#55B5F2]/14 blur-[110px]" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {LEADERSHIP_TEAM.map((leader, idx) => (
              <EvLeaderCard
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
