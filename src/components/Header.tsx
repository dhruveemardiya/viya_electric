import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, Sun, X, Zap } from 'lucide-react';
import { ThemeToggle, useTheme } from '../context/ThemeContext';
import { DivisionType, EV_NAV_ITEMS, NavItem, SOLAR_NAV_ITEMS } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { useTransparentViyaLogo } from './TransparentViyaLogo';

interface HeaderProps {
  section: DivisionType;
  onSwitchDivision: (target: DivisionType) => void;
  hideLogoDuringIntro?: boolean;
}

export function Header({
  section,
  onSwitchDivision,
  hideLogoDuringIntro = false,
}: HeaderProps) {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const { isNight } = useTheme();
  const transparentLogoSrc = useTransparentViyaLogo();
  const activeDivision: 'ev' | 'solar' | null =
    section === 'ev' ? 'ev' : section === 'solar' ? 'solar' : null;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const [hoveredTarget, setHoveredTarget] = useState<'portal' | 'ev' | 'solar' | null>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let rafId = 0;
    const syncScrollState = () => {
      rafId = 0;
      const y = window.scrollY;
      // Hysteresis prevents rapid toggling/flicker near the top threshold
      const next = scrolledRef.current ? y > 12 : y > 28;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncScrollState);
    };

    syncScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isTransparentHeroHeader = isNight && section === 'portal' && !scrolled && !mobileOpen;

  const isNavActive = (item: NavItem) => {
    const current = location.pathname.replace(/\/+$/, '') || '/';
    const target = item.to.replace(/\/+$/, '') || '/';
    return item.exact ? current === target : current === target || current.startsWith(target + '/');
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    onSwitchDivision('portal');
  };

  const handleDivisionSelect = (target: 'ev' | 'solar') => {
    setMobileOpen(false);
    onSwitchDivision(target);
  };

  const menuDivision =
    hoveredTarget === 'ev' || hoveredTarget === 'solar' ? hoveredTarget : activeDivision;
  const subnavItems =
    menuDivision === 'ev' ? EV_NAV_ITEMS : menuDivision === 'solar' ? SOLAR_NAV_ITEMS : [];

  return (
    <motion.header
      initial={prefersReduced || hideLogoDuringIntro ? false : { opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      onMouseLeave={() => setHoveredTarget(null)}
      className={`viya-glass-header fixed top-0 left-0 right-0 z-50 ${
        prefersReduced ? '' : 'transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
      } ${
        isTransparentHeroHeader
          ? 'bg-[#091828]/42 border-b border-white/18 shadow-[0_14px_40px_-14px_rgba(3,12,24,0.72),inset_0_1px_0_rgba(255,255,255,0.16)]'
          : scrolled
            ? 'backdrop-blur-xl border-b border-[#CFE0F0]/80 dark:border-sky-300/25 shadow-[0_14px_38px_-12px_rgba(16,45,74,0.24),inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[0_16px_44px_-12px_rgba(4,12,24,0.82),inset_0_1px_0_rgba(147,197,253,0.2)]'
            : 'border-b border-white/60 dark:border-sky-300/20 shadow-[0_12px_36px_-14px_rgba(21,58,89,0.22),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_14px_40px_-12px_rgba(4,12,24,0.72),inset_0_1px_0_rgba(147,197,253,0.18)]'
      }`}
      style={isTransparentHeroHeader ? undefined : { backgroundColor: 'var(--viya-header-bg)' }}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isTransparentHeroHeader
            ? 'bg-gradient-to-b from-white/[0.08] via-transparent to-transparent'
            : 'bg-gradient-to-b from-white/45 via-white/10 to-transparent dark:from-sky-200/[0.08] dark:via-transparent dark:to-transparent'
        }`}
      />
      <div
        className={`relative z-10 viya-container flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-2 min-[375px]:gap-3 sm:gap-4 ${
          prefersReduced ? '' : 'transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
        } ${scrolled ? 'h-[60px] sm:h-[64px]' : 'h-[76px] sm:h-[84px]'}`}
      >
        <motion.div
          initial={prefersReduced || hideLogoDuringIntro ? false : { opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0 justify-self-start"
        >
          <motion.a
            href="/"
            onClick={handleLogoClick}
            onMouseEnter={() => setHoveredTarget('portal')}
            onMouseLeave={() => setHoveredTarget(null)}
            whileHover={prefersReduced ? undefined : { scale: 1.05 }}
            whileTap={prefersReduced ? undefined : { scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            aria-label="Viya Electric Private Limited — Go to Main Company Portal"
            title="Switch to Viya Electric Main Company Portal"
            className="group relative inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#176EAD] focus-visible:outline-offset-4 rounded-lg cursor-pointer"
          >
            <div
              id="viya-header-logo-target"
              className={`relative w-auto flex items-center justify-start shrink-0 ${
                prefersReduced ? '' : 'transition-[height,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
              } ${
                scrolled
                  ? 'h-[42px] sm:h-[48px] md:h-[52px]'
                  : 'h-[50px] min-[375px]:h-[58px] sm:h-[68px] md:h-[74px]'
              } ${hideLogoDuringIntro ? 'opacity-0' : 'opacity-100'}`}
            >
              <SafeImage
                src={transparentLogoSrc}
                alt="Viya Electric Private Limited"
                className="relative z-10 h-full w-auto object-contain select-none"
              />
              {!prefersReduced && (section === 'portal' || hoveredTarget === 'portal') && (
                <span
                  aria-hidden="true"
                  style={{
                    WebkitMaskImage: `url('${transparentLogoSrc}')`,
                    maskImage: `url('${transparentLogoSrc}')`,
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    maskPosition: 'center',
                  }}
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                >
                  <span className="viya-header-shimmer block h-full w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
                </span>
              )}
            </div>
          </motion.a>
        </motion.div>

        <LayoutGroup id="viya-header-divisions">
          <div
            role="tablist"
            aria-label="Select Viya Electric Division"
            className={`hidden md:inline-flex justify-self-center items-center gap-1 rounded-2xl border backdrop-blur-xl ${
              prefersReduced ? '' : 'transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
            } ${scrolled ? 'p-1' : 'p-1.5'} ${
              isTransparentHeroHeader
                ? 'border-white/25 bg-white/10 shadow-[0_8px_28px_-6px_rgba(4,16,32,0.65),inset_0_1px_0_rgba(255,255,255,0.2)]'
                : 'border-white/75 dark:border-sky-300/25 bg-white/50 dark:bg-[#0E243C]/50 shadow-[0_10px_28px_-12px_rgba(23,110,173,0.25),inset_0_1px_1px_rgba(255,255,255,0.85)] dark:shadow-[0_10px_28px_-12px_rgba(4,12,24,0.65),inset_0_1px_0_rgba(147,197,253,0.18)]'
            }`}
          >
            {[
              { id: 'ev' as const, label: 'EV SOLUTIONS', icon: Zap },
              { id: 'solar' as const, label: 'SOLAR SOLUTIONS', icon: Sun },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeDivision === tab.id;
              const isHovered = hoveredTarget === tab.id;
              const isEv = tab.id === 'ev';

              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleDivisionSelect(tab.id)}
                  onMouseEnter={() => setHoveredTarget(tab.id)}
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-center gap-2 overflow-hidden rounded-xl px-4.5 text-xs font-extrabold tracking-wider transition-[padding,color] duration-300 cursor-pointer whitespace-nowrap shrink-0 ${
                    scrolled ? 'py-1.5' : 'py-2'
                  } ${
                    isSelected
                      ? 'text-white'
                      : isTransparentHeroHeader
                        ? 'text-sky-100/90 hover:text-white'
                        : 'text-[var(--viya-heading)]/85 hover:text-[var(--viya-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="viya-division-active-pill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 32, mass: 0.9 }
                      }
                      className={`absolute inset-0 rounded-xl overflow-hidden ${
                        isEv
                          ? 'viya-active-gradient-ev shadow-[0_6px_22px_-4px_rgba(23,110,173,0.75)]'
                          : 'viya-active-gradient-solar shadow-[0_6px_22px_-4px_rgba(245,158,11,0.58)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3 bottom-0 h-[2px] rounded-full ${
                          isEv
                            ? 'bg-gradient-to-r from-sky-200/80 via-emerald-300 to-sky-200/80'
                            : 'bg-gradient-to-r from-amber-200/80 via-yellow-200 to-amber-200/80'
                        }`}
                      />
                      {!prefersReduced && (
                        <span
                          aria-hidden="true"
                          className="viya-header-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                        />
                      )}
                    </motion.span>
                  )}

                  {!isSelected && (
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{ opacity: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className={`pointer-events-none absolute inset-0 rounded-xl ${
                        isEv
                          ? isTransparentHeroHeader
                            ? 'bg-gradient-to-r from-[#176EAD]/35 to-[#00B557]/25 shadow-[inset_0_0_16px_rgba(56,189,248,0.22)]'
                            : 'bg-gradient-to-r from-[#176EAD]/12 to-[#00B557]/12 dark:from-[#3B9BE0]/20 dark:to-[#00B557]/18'
                          : isTransparentHeroHeader
                            ? 'bg-gradient-to-r from-[#176EAD]/35 to-[#F59E0B]/28 shadow-[inset_0_0_16px_rgba(245,158,11,0.22)]'
                            : 'bg-gradient-to-r from-[#176EAD]/12 to-[#F59E0B]/14 dark:from-[#3B9BE0]/20 dark:to-[#F59E0B]/20'
                      }`}
                    />
                  )}

                  <motion.span
                    aria-hidden="true"
                    className="relative z-10 inline-flex items-center justify-center"
                    animate={
                      prefersReduced
                        ? undefined
                        : isSelected || isHovered
                          ? { scale: 1.08 }
                          : { scale: 1 }
                    }
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Icon
                      className={`h-4 w-4 transition-all duration-200 ${
                        isSelected
                          ? isEv
                            ? 'text-emerald-200 drop-shadow-[0_0_6px_rgba(110,231,183,0.75)]'
                            : 'text-amber-200 drop-shadow-[0_0_6px_rgba(253,230,138,0.8)]'
                          : isEv
                            ? 'text-[#176EAD] dark:text-[#55B5F2]'
                            : 'text-[#E5930B] dark:text-amber-300'
                      }`}
                    />
                  </motion.span>
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>
        </LayoutGroup>

        <div className="flex items-center justify-self-end gap-1.5 min-[375px]:gap-2.5 shrink-0">
          {activeDivision && (
            <Link
              to={activeDivision === 'ev' ? '/ev/contact-us/' : '/solar/contact-us/'}
              className={
                activeDivision === 'solar'
                  ? 'group/enq hidden lg:inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold viya-btn-primary whitespace-nowrap shrink-0'
                  : 'hidden lg:inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold viya-btn-primary whitespace-nowrap shrink-0'
              }
            >
              <span>Make an Enquiry</span>
              <ArrowRight
                className={`h-3.5 w-3.5 ${
                  activeDivision === 'solar'
                    ? 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/enq:translate-x-1'
                    : ''
                }`}
              />
            </Link>
          )}
          <ThemeToggle inverted={isTransparentHeroHeader} compact solar={section === 'solar'} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden inline-flex h-10 w-10 items-center justify-center border transition-colors cursor-pointer ${
              isTransparentHeroHeader
                ? 'rounded-lg border-white/25 bg-white/10 text-white hover:bg-white/20'
                : section === 'solar'
                  ? 'viya-solar-icon-btn rounded-xl viya-border bg-[var(--viya-card)] text-[var(--viya-heading)] hover:border-[#D9A441]'
                  : 'rounded-lg viya-border bg-[var(--viya-card)] text-[var(--viya-heading)] hover:border-[var(--viya-primary)]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Existing EV & Solar Menu Animation – Preserved */}
      <AnimatePresence initial={false}>
        {menuDivision && (
          <motion.div
            key="division-subnav-bar"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 hidden md:block overflow-hidden border-t transition-colors ${
              isTransparentHeroHeader
                ? 'border-white/18 bg-[#091828]/78 backdrop-blur-xl'
                : 'border-white/55 dark:border-sky-300/15 bg-white/45 dark:bg-[#0E233A]/55 backdrop-blur-xl'
            }`}
          >
            <div
              className={`viya-container flex items-center justify-center ${
                prefersReduced ? '' : 'transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
              } ${scrolled ? 'h-9.5' : 'h-11'}`}
            >
              <nav
                aria-label={
                  menuDivision === 'ev' ? 'EV Solutions Navigation' : 'Solar Solutions Navigation'
                }
                className="flex items-center justify-center max-w-full overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  <motion.ul
                    key={menuDivision}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-5 lg:gap-8"
                  >
                    {subnavItems.map((item, idx) => {
                      const active = isNavActive(item);
                      return (
                        <motion.li
                          key={item.to}
                          initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.2,
                            delay: prefersReduced ? 0 : idx * 0.03,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                          className="shrink-0"
                        >
                          <Link
                            to={item.to}
                            aria-current={active ? 'page' : undefined}
                            onClick={() => setHoveredTarget(null)}
                            className={`group relative inline-flex items-center py-2.5 text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap ${
                              active
                                ? isTransparentHeroHeader
                                  ? 'text-sky-300 font-bold'
                                  : 'text-[var(--viya-primary)] font-bold'
                                : isTransparentHeroHeader
                                  ? 'text-sky-100/90 hover:text-white'
                                  : 'text-[var(--viya-body)] hover:text-[var(--viya-heading)]'
                            }`}
                          >
                            <span>{item.label}</span>
                            {active ? (
                              <motion.span
                                layoutId={`viya-subnav-active-underline-${menuDivision}`}
                                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                className={`absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full ${
                                  menuDivision === 'solar'
                                    ? 'bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A] shadow-[0_0_12px_rgba(232,199,122,0.75)]'
                                    : 'bg-gradient-to-r from-[#176EAD] to-[#3199D5] shadow-[0_0_10px_rgba(49,153,213,0.7)]'
                                }`}
                              />
                            ) : (
                              <span
                                className={`absolute left-0 right-0 bottom-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 rounded-full ${
                                  menuDivision === 'solar'
                                    ? 'bg-gradient-to-r from-[#D9A441]/85 to-[#E8C77A]/85'
                                    : 'bg-[#3199D5]/70'
                                }`}
                              />
                            )}
                          </Link>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                </AnimatePresence>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Existing Mobile Menu Animation – Preserved */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="viya-glass-header relative z-10 md:hidden overflow-hidden border-t border-white/55 dark:border-sky-300/20 bg-[#F3F8FD]/82 dark:bg-[#11263E]/82 shadow-2xl"
          >
            <div className="viya-container py-4 space-y-4">
              <LayoutGroup id="viya-mobile-divisions">
                <div
                  role="tablist"
                  aria-label="Mobile Division Switcher"
                  className="grid grid-cols-2 gap-1.5 rounded-2xl p-1.5 bg-[var(--viya-bg-section)] border viya-border"
                >
                  {[
                    { id: 'ev' as const, label: 'EV SOLUTIONS', icon: Zap },
                    { id: 'solar' as const, label: 'SOLAR SOLUTIONS', icon: Sun },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isSelected = activeDivision === tab.id;
                    const isEv = tab.id === 'ev';
                    return (
                      <motion.button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                        onClick={() => handleDivisionSelect(tab.id)}
                        className={`relative overflow-hidden flex items-center justify-center gap-1 min-[375px]:gap-1.5 sm:gap-2 rounded-xl py-2.5 px-1.5 min-[375px]:px-2 sm:px-3 text-[10px] min-[375px]:text-[11px] sm:text-xs font-extrabold tracking-normal min-[375px]:tracking-wide sm:tracking-wider transition-colors duration-200 cursor-pointer ${
                          isSelected
                            ? 'text-white'
                            : 'text-[var(--viya-heading)] hover:bg-[var(--viya-card)]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="viya-mobile-division-active-pill"
                            transition={
                              prefersReduced
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 360, damping: 32, mass: 0.9 }
                            }
                            className={`absolute inset-0 rounded-xl overflow-hidden ${
                              isEv
                                ? 'viya-active-gradient-ev shadow-md'
                                : 'viya-active-gradient-solar shadow-md'
                            }`}
                          >
                            {!prefersReduced && (
                              <span
                                aria-hidden="true"
                                className="viya-header-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                              />
                            )}
                          </motion.span>
                        )}
                        <Icon className="relative z-10 h-3 min-[375px]:h-3.5 w-3 min-[375px]:w-3.5 shrink-0" />
                        <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </LayoutGroup>

              {activeDivision ? (
                <AnimatePresence mode="wait">
                  <motion.nav
                    key={activeDivision}
                    initial={{ opacity: 0, x: activeDivision === 'ev' ? -12 : 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: activeDivision === 'ev' ? 12 : -12 }}
                    transition={{ duration: 0.2 }}
                    aria-label={
                      activeDivision === 'ev'
                        ? 'EV Solutions Mobile Navigation'
                        : 'Solar Solutions Mobile Navigation'
                    }
                    className="flex flex-col gap-1"
                  >
                    {subnavItems.map((item) => {
                      const active = isNavActive(item);
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          aria-current={active ? 'page' : undefined}
                          className={`group/mnav flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                            activeDivision === 'solar' ? 'rounded-xl active:scale-[0.98]' : 'rounded-lg'
                          } ${
                            active
                              ? 'bg-[var(--viya-bg-section)] text-[var(--viya-primary)]'
                              : activeDivision === 'solar'
                                ? 'text-[var(--viya-heading)] hover:bg-[#FFF5DC]/70 dark:hover:bg-[#354F63]/70'
                                : 'text-[var(--viya-heading)] hover:bg-[var(--viya-bg-secondary)]'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowRight
                            className={`h-4 w-4 opacity-60 ${
                              activeDivision === 'solar'
                                ? 'transition-transform duration-200 group-hover/mnav:translate-x-1 group-hover/mnav:opacity-100 group-hover/mnav:text-[#D9A441]'
                                : ''
                            }`}
                          />
                        </Link>
                      );
                    })}
                  </motion.nav>
                </AnimatePresence>
              ) : (
                <p className="px-1 text-xs leading-relaxed viya-muted">
                  Choose EV Solutions or Solar Solutions above to explore dedicated products,
                  projects, leadership, careers, and contact details.
                </p>
              )}

              <div className="pt-3 border-t viya-border flex flex-wrap items-center justify-between gap-3">
                <a
                  href="/"
                  onClick={handleLogoClick}
                  className={
                    section === 'solar'
                      ? 'inline-flex min-h-[40px] items-center justify-center rounded-xl viya-solar-btn-subtle px-4 py-2 text-xs font-semibold whitespace-nowrap'
                      : 'rounded-lg border viya-border bg-[var(--viya-card)] px-3.5 py-2 text-xs font-semibold viya-heading'
                  }
                >
                  <span>Main Company Portal</span>
                </a>
                <ThemeToggle solar={section === 'solar'} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
