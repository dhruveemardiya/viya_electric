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
  const isPortal = section === 'portal';
  const isEvSection = section === 'ev';
  const isNightView = section === 'solar' && isNight;
  const transparentLogoSrc = useTransparentViyaLogo();
  const activeDivision: 'ev' | 'solar' | null =
    section === 'ev' ? 'ev' : section === 'solar' ? 'solar' : null;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 28 : false
  );
  const scrolledRef = useRef(scrolled);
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
      const next = scrolledRef.current ? y > 10 : y > 28;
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
  }, [location.pathname]);

  const isTransparentHeroHeader = false;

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
      initial={prefersReduced || hideLogoDuringIntro ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
      onMouseLeave={() => setHoveredTarget(null)}
      className={`pointer-events-none fixed top-0 left-0 right-0 z-50 ${prefersReduced ? '' : 'transition-[padding] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]'
        } ${scrolled ? 'pt-2 sm:pt-3 px-2.5 sm:px-5 lg:px-8' : 'pt-0 px-0'
        }`}
    >
      <div
        className={`${isTransparentHeroHeader ? '' : 'viya-glass-header'} pointer-events-auto relative mx-auto overflow-hidden ${prefersReduced
            ? ''
            : 'transition-[max-width,border-radius,background-color,box-shadow,border-color,backdrop-filter] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]'
          } ${scrolled
            ? isPortal
              ? 'max-w-[1440px] rounded-2xl border border-[#C5DECF]/90 shadow-[0_18px_44px_-14px_rgba(27,49,75,0.22),inset_0_1px_0_rgba(255,255,255,0.92)]'
              : isEvSection
                ? 'max-w-[1440px] rounded-2xl border backdrop-blur-xl border-[#B5E2C3]/95 shadow-[0_18px_44px_-14px_rgba(4,120,59,0.20),inset_0_1px_0_rgba(255,255,255,0.92)]'
                : 'max-w-[1440px] rounded-2xl border backdrop-blur-xl border-[#CFE0F0]/85 dark:border-sky-300/25 shadow-[0_18px_44px_-14px_rgba(14,40,68,0.26),inset_0_1px_0_rgba(255,255,255,0.88)] dark:shadow-[0_20px_50px_-14px_rgba(2,10,20,0.85),inset_0_1px_0_rgba(147,197,253,0.22)]'
            : 'max-w-[2560px] rounded-none border-0 shadow-none'
          }`}
        style={{ backgroundColor: 'var(--viya-header-bg)' }}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${isPortal
              ? 'bg-gradient-to-b from-white/80 via-[#F4F9F3]/25 to-transparent'
              : isEvSection
                ? 'bg-gradient-to-b from-white/85 via-[#EFFBF3]/35 to-transparent'
                : 'bg-gradient-to-b from-white/45 via-white/10 to-transparent dark:from-sky-200/[0.08] dark:via-transparent dark:to-transparent'
            }`}
        />
        {scrolled && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-90 ${section === 'solar'
                ? 'bg-gradient-to-r from-transparent via-[#D9A441] to-transparent'
                : section === 'ev'
                  ? 'bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822]'
                  : 'bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#7A9B43]'
              }`}
          />
        )}
        <div
          className={`relative z-10 flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-2 min-[375px]:gap-3 sm:gap-4 ${prefersReduced ? '' : 'transition-[height,padding] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]'
            } ${scrolled
              ? 'mx-auto w-full px-3.5 sm:px-6 lg:px-7 h-[56px] sm:h-[60px]'
              : 'viya-container h-[76px] sm:h-[84px]'
            }`}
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
              className="group relative inline-flex items-center focus-visible:outline-2 focus-visible:outline-[var(--viya-primary)] focus-visible:outline-offset-4 rounded-lg cursor-pointer"
            >
              <div
                id="viya-header-logo-target"
                className={`relative w-auto flex items-center justify-start shrink-0 ${prefersReduced ? '' : 'transition-[height,opacity,background-color,border-color,padding] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  } ${isNightView
                    ? `rounded-xl px-2 sm:px-2.5 py-1 border shadow-[0_8px_22px_-8px_rgba(3,12,24,0.65)] ${section === 'solar'
                      ? 'bg-[#FFFDF7]/96 border-[#F3D18B]/50'
                      : 'bg-[#F8FBFF]/96 border-sky-200/40'
                    }`
                    : ''
                  } ${scrolled
                    ? isNightView
                      ? 'h-[40px] min-[375px]:h-[44px] sm:h-[46px] md:h-[48px]'
                      : 'h-[38px] min-[375px]:h-[42px] sm:h-[46px] md:h-[48px]'
                    : isNightView
                      ? 'h-[50px] min-[375px]:h-[56px] sm:h-[62px] md:h-[68px]'
                      : 'h-[50px] min-[375px]:h-[58px] sm:h-[68px] md:h-[74px]'
                  } ${hideLogoDuringIntro ? 'opacity-0' : 'opacity-100'}`}
              >
                <span className="relative flex h-full w-auto items-center">
                  <SafeImage
                    src={transparentLogoSrc}
                    alt="Viya Electric Private Limited"
                    priority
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
                </span>
              </div>
            </motion.a>
          </motion.div>

          <LayoutGroup id="viya-header-divisions">
            <div
              role="tablist"
              aria-label="Select Viya Electric Division"
              className={`hidden md:inline-flex justify-self-center items-center gap-1 rounded-full border backdrop-blur-xl ${prefersReduced ? '' : 'transition-[padding,border-color,background-color,box-shadow] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]'
                } ${scrolled ? 'p-1' : 'p-1.5'} ${isPortal
                  ? 'border-[#C5DECF]/95 bg-[#F6FAF5]/95 shadow-[0_10px_28px_-12px_rgba(27,49,75,0.18),inset_0_1px_1px_rgba(255,255,255,0.95)]'
                  : isEvSection
                    ? 'border-[#BBE4C8]/95 bg-[#F2FBF5]/95 shadow-[0_10px_28px_-12px_rgba(0,166,81,0.20),inset_0_1px_1px_rgba(255,255,255,0.95)]'
                    : 'border-white/75 dark:border-sky-300/25 bg-white/55 dark:bg-[#0E243C]/55 shadow-[0_10px_28px_-12px_rgba(23,110,173,0.25),inset_0_1px_1px_rgba(255,255,255,0.85)] dark:shadow-[0_10px_28px_-12px_rgba(4,12,24,0.65),inset_0_1px_0_rgba(147,197,253,0.18)]'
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
                    className={`relative flex items-center gap-2 overflow-hidden rounded-full text-xs font-extrabold tracking-wider transition-[padding,color] duration-300 cursor-pointer whitespace-nowrap shrink-0 ${scrolled ? 'px-4 py-1.5' : 'px-4.5 py-2'
                      } ${isSelected
                        ? 'text-white'
                        : isPortal
                          ? 'text-[#182D46]/90 hover:text-[#0D69AD]'
                          : isEvSection
                            ? 'text-[#0B3B24]/85 hover:text-[#009B4D]'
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
                        className={`absolute inset-0 rounded-full overflow-hidden ${isEv
                            ? 'viya-active-gradient-ev shadow-[0_6px_22px_-4px_rgba(0,166,81,0.68)]'
                            : 'viya-active-gradient-solar shadow-[0_6px_22px_-4px_rgba(245,158,11,0.58)]'
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent"
                        />
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-3 bottom-0 h-[2px] rounded-full ${isEv
                              ? 'bg-gradient-to-r from-[#BEF264]/85 via-emerald-200 to-[#5EEAD4]/85'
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
                        className={`pointer-events-none absolute inset-0 rounded-full ${isEv
                            ? isPortal
                              ? 'bg-gradient-to-r from-[#1B314B]/10 to-[#0D69AD]/14'
                              : isEvSection
                                ? 'bg-gradient-to-r from-[#76C822]/16 to-[#00A651]/16'
                                : 'bg-gradient-to-r from-[#176EAD]/12 to-[#00B557]/12 dark:from-[#3B9BE0]/20 dark:to-[#00B557]/18'
                            : isPortal
                              ? 'bg-gradient-to-r from-[#7A9B43]/14 to-[#0D69AD]/10'
                              : isEvSection
                                ? 'bg-gradient-to-r from-[#00A651]/10 to-[#76C822]/16'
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
                        className={`h-4 w-4 transition-all duration-200 ${isSelected
                            ? isEv
                              ? 'text-lime-200 drop-shadow-[0_0_6px_rgba(163,230,53,0.8)]'
                              : 'text-amber-200 drop-shadow-[0_0_6px_rgba(253,230,138,0.8)]'
                            : isPortal
                              ? isEv
                                ? 'text-[#0D69AD]'
                                : 'text-[#7A9B43]'
                              : isEvSection
                                ? isEv
                                  ? 'text-[#00A651]'
                                  : 'text-[#D97706]'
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
            {activeDivision ? (
              <Link
                to={activeDivision === 'ev' ? '/ev/contact-us/' : '/solar/contact-us/'}
                className={`group/enq hidden lg:inline-flex items-center gap-1.5 rounded-full viya-btn-primary text-xs whitespace-nowrap shrink-0 transition-[padding] duration-300 ${scrolled ? 'min-h-[34px] px-3.5 py-1.5' : 'min-h-[40px] px-4.5 py-2'
                  } ${activeDivision === 'solar' ? 'font-bold' : 'font-semibold'}`}
              >
                <span>Make an Enquiry</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/enq:translate-x-1" />
              </Link>
            ) : (
              <a
                href="#enquiry"
                onClick={(e) => {
                  const targetEl = document.getElementById('enquiry');
                  if (targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
                  }
                }}
                className={`group/enq hidden lg:inline-flex items-center gap-1.5 rounded-full viya-btn-primary text-xs font-semibold whitespace-nowrap shrink-0 transition-[padding] duration-300 ${scrolled ? 'min-h-[34px] px-3.5 py-1.5' : 'min-h-[40px] px-4.5 py-2'
                  }`}
              >
                <span>Make an Enquiry</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/enq:translate-x-1" />
              </a>
            )}
            {section === 'solar' && (
              <ThemeToggle inverted={false} compact solar />
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center border transition-colors cursor-pointer ${isPortal
                  ? 'rounded-lg border-[#C5DECF] bg-white text-[#182D46] hover:border-[#7A9B43]'
                  : isEvSection
                    ? 'rounded-lg border-[#BFE5CC] bg-white text-[#0B3B24] hover:border-[#00A651]'
                    : section === 'solar'
                      ? 'viya-solar-icon-btn rounded-xl viya-border bg-[var(--viya-card)] text-[var(--viya-heading)] hover:border-[#D9A441]'
                      : 'rounded-lg viya-border bg-[var(--viya-card)] text-[var(--viya-heading)] hover:border-[var(--viya-primary)]'
                }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Existing Mobile Menu Animation – Preserved */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className={`viya-glass-header relative z-10 md:hidden max-h-[calc(100dvh-5.5rem)] overflow-y-auto overflow-x-hidden border-t shadow-2xl ${isPortal
                  ? 'border-[#C5DECF] bg-[#F7FBF8]/96'
                  : isEvSection
                    ? 'border-[#BFE5CC] bg-[#F6FCF8]/96'
                    : 'border-white/55 dark:border-sky-300/20 bg-[#F3F8FD]/90 dark:bg-[#11263E]/90'
                }`}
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
                          className={`relative overflow-hidden flex items-center justify-center gap-1 min-[375px]:gap-1.5 sm:gap-2 rounded-xl py-2.5 px-1.5 min-[375px]:px-2 sm:px-3 text-[10px] min-[375px]:text-[11px] sm:text-xs font-extrabold tracking-normal min-[375px]:tracking-wide sm:tracking-wider transition-colors duration-200 cursor-pointer ${isSelected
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
                              className={`absolute inset-0 rounded-xl overflow-hidden ${isEv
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
                            className={`group/mnav flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${activeDivision === 'solar' ? 'rounded-xl active:scale-[0.98]' : 'rounded-lg'
                              } ${active
                                ? 'bg-[var(--viya-bg-section)] text-[var(--viya-primary)]'
                                : activeDivision === 'solar'
                                  ? 'text-[var(--viya-heading)] hover:bg-[#FFF5DC]/70 dark:hover:bg-[#354F63]/70'
                                  : 'text-[var(--viya-heading)] hover:bg-[var(--viya-bg-secondary)]'
                              }`}
                          >
                            <span>{item.label}</span>
                            <ArrowRight
                              className={`h-4 w-4 opacity-60 ${activeDivision === 'solar'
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

                <div className="pt-3 border-t viya-border flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="/"
                      onClick={handleLogoClick}
                      className={
                        section === 'solar'
                          ? 'inline-flex min-h-[40px] items-center justify-center rounded-xl viya-solar-btn-subtle px-3.5 py-2 text-xs font-semibold whitespace-nowrap'
                          : 'inline-flex min-h-[40px] items-center justify-center rounded-lg border viya-border bg-[var(--viya-card)] px-3.5 py-2 text-xs font-semibold viya-heading'
                      }
                    >
                      <span>Main Company Portal</span>
                    </a>
                    {activeDivision ? (
                      <Link
                        to={activeDivision === 'ev' ? '/ev/contact-us/' : '/solar/contact-us/'}
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl viya-btn-primary px-4 py-2 text-xs font-bold whitespace-nowrap"
                      >
                        <span>Make an Enquiry</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href="#enquiry"
                        onClick={(e) => {
                          setMobileOpen(false);
                          const targetEl = document.getElementById('enquiry');
                          if (targetEl) {
                            e.preventDefault();
                            targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
                          }
                        }}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl viya-btn-primary px-4 py-2 text-xs font-bold whitespace-nowrap"
                      >
                        <span>Make an Enquiry</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  {section === 'solar' && <ThemeToggle solar />}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Centered Content-Sized Sub-Navigation Tab Strip – Transparent Outer Area */}
      <AnimatePresence initial={false}>
        {menuDivision && (
          <motion.div
            key="division-subnav-bar"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none relative z-10 hidden md:flex w-full justify-center overflow-hidden bg-transparent pb-3 -mb-3"
          >
            <nav
              aria-label={
                menuDivision === 'ev' ? 'EV Solutions Navigation' : 'Solar Solutions Navigation'
              }
              className={`pointer-events-auto -mt-px mx-auto w-fit max-w-full rounded-b-[18px] border border-t-0 px-4 lg:px-6 py-2 backdrop-blur-[14px] transition-[background-color,border-color,padding,box-shadow] duration-300 ${isNightView
                  ? 'bg-[rgba(14,32,56,0.88)] border-sky-200/15 shadow-[0_14px_30px_-10px_rgba(2,10,20,0.72),inset_0_-1px_0_rgba(125,211,252,0.12)]'
                  : isPortal
                    ? 'bg-white/95 border-[#C5DECF]/90 shadow-[0_12px_28px_-10px_rgba(27,49,75,0.18),inset_0_-1px_0_rgba(255,255,255,0.9)]'
                    : menuDivision === 'solar'
                      ? 'bg-[#FFFDF6]/92 border-[#E6D1A3]/90 shadow-[0_12px_28px_-10px_rgba(180,140,68,0.22),inset_0_-1px_0_rgba(255,255,255,0.85)]'
                      : 'bg-[#F9FEFA]/95 border-[#B7E3C6]/95 shadow-[0_12px_28px_-10px_rgba(4,120,59,0.18),inset_0_-1px_0_rgba(255,255,255,0.92)]'
                }`}
            >
              <AnimatePresence mode="wait">
                <motion.ul
                  key={menuDivision}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-2 md:gap-4 lg:gap-8"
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
                          className={`group relative inline-flex items-center rounded-full px-2.5 lg:px-3.5 text-[12.5px] lg:text-[13px] font-semibold tracking-wide transition-[padding,color,background-color] duration-250 whitespace-nowrap ${scrolled ? 'py-1' : 'py-1.5'
                            } ${active
                              ? isPortal
                                ? 'bg-[#EFF6EA] text-[#182D46] font-bold'
                                : menuDivision === 'solar'
                                  ? 'bg-[#D9A441]/14 text-[var(--viya-primary)] font-bold dark:bg-[#E8C77A]/15'
                                  : 'bg-[#00A651]/12 text-[#04783B] font-bold'
                              : isPortal
                                ? 'text-[#2C455D] hover:bg-[#EDF6FB] hover:text-[#182D46]'
                                : menuDivision === 'ev'
                                  ? 'text-[#214633] hover:bg-[#00A651]/10 hover:text-[#04783B]'
                                  : 'text-[var(--viya-body)] hover:bg-[var(--viya-primary)]/[0.08] hover:text-[var(--viya-heading)]'
                            }`}
                        >
                          <span>{item.label}</span>
                          {active ? (
                            <motion.span
                              layoutId={`viya-subnav-active-underline-${menuDivision}`}
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className={`absolute left-3 right-3 bottom-0 h-[2px] rounded-full ${isPortal
                                  ? 'bg-gradient-to-r from-[#1B314B] via-[#0D69AD] to-[#7A9B43]'
                                  : menuDivision === 'solar'
                                    ? 'bg-gradient-to-r from-[#D9A441] via-[#E8C77A] to-[#87976A] shadow-[0_0_10px_rgba(232,199,122,0.7)]'
                                    : 'bg-gradient-to-r from-[#04783B] via-[#00A651] to-[#76C822] shadow-[0_0_10px_rgba(0,166,81,0.45)]'
                                }`}
                            />
                          ) : (
                            <span
                              className={`absolute left-3 right-3 bottom-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 rounded-full ${isPortal
                                  ? 'bg-gradient-to-r from-[#0D69AD] to-[#7A9B43]'
                                  : menuDivision === 'solar'
                                    ? 'bg-gradient-to-r from-[#D9A441]/85 to-[#E8C77A]/85'
                                    : 'bg-gradient-to-r from-[#00A651]/80 to-[#76C822]/85'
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
          </motion.div>
        )}
      </AnimatePresence>

    </motion.header>
  );
}
