import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useNavigationType,
} from 'react-router-dom';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { DivisionType } from './data/siteData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BackToTopButton } from './components/BackToTopButton';
import { RouteView, VIYA_EASE } from './components/MotionPrimitives';
import { DivisionTransitionOverlay } from './components/Transitions';

const PortalHome = lazy(() => import('./pages/PortalHome').then((m) => ({ default: m.PortalHome })));
const EvHome = lazy(() => import('./pages/ev/EvHome').then((m) => ({ default: m.EvHome })));
const EvAbout = lazy(() => import('./pages/ev/EvAbout').then((m) => ({ default: m.EvAbout })));
const EvLeadership = lazy(() => import('./pages/ev/EvLeadership').then((m) => ({ default: m.EvLeadership })));
const EvProducts = lazy(() => import('./pages/ev/EvProducts').then((m) => ({ default: m.EvProducts })));
const EvCareer = lazy(() => import('./pages/ev/EvCareer').then((m) => ({ default: m.EvCareer })));
const EvContact = lazy(() => import('./pages/ev/EvContact').then((m) => ({ default: m.EvContact })));
const SolarHome = lazy(() => import('./pages/solar/SolarHome').then((m) => ({ default: m.SolarHome })));
const SolarAbout = lazy(() => import('./pages/solar/SolarAbout').then((m) => ({ default: m.SolarAbout })));
const SolarLeadership = lazy(() => import('./pages/solar/SolarLeadership').then((m) => ({ default: m.SolarLeadership })));
const SolarProjects = lazy(() => import('./pages/solar/SolarProjects').then((m) => ({ default: m.SolarProjects })));
const SolarCareer = lazy(() => import('./pages/solar/SolarCareer').then((m) => ({ default: m.SolarCareer })));
const SolarContact = lazy(() => import('./pages/solar/SolarContact').then((m) => ({ default: m.SolarContact })));

const DIVISION_FAVICONS: Record<DivisionType, { href: string; type: string }> = {
  portal: { href: '/assets/viya/viya-logo-white-bg.png', type: 'image/png' },
  ev: { href: '/assets/viya/viya-favicon.png', type: 'image/png' },
  solar: { href: '/assets/viya/viya-favicon.png', type: 'image/png' },
};

function ScrollToTop() {
  const { pathname, state } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    const typedState = state as { restoreScroll?: boolean } | null;
    if (cleanPath !== '/solar/projects' || (!typedState?.restoreScroll && navType !== 'POP')) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, state, navType]);

  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();

  const [resetToken, setResetToken] = useState(0);
  const [targetSection, setTargetSection] = useState<DivisionType | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const activeDivision: DivisionType = /^\/ev(\/|$)/.test(pathname)
    ? 'ev'
    : /^\/solar(\/|$)/.test(pathname)
      ? 'solar'
      : 'portal';

  useEffect(() => {
    const target = DIVISION_FAVICONS[activeDivision];
    const existingIcons = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel*="icon"]')
    );
    const primary =
      existingIcons.find((node) => node.id === 'viya-dynamic-favicon') ??
      existingIcons[0] ??
      document.createElement('link');

    existingIcons.forEach((node) => {
      if (node !== primary) node.remove();
    });

    primary.id = 'viya-dynamic-favicon';
    primary.rel = 'icon';
    primary.type = target.type;
    if (primary.getAttribute('href') !== target.href) {
      primary.setAttribute('href', target.href);
    }
    if (!primary.parentNode) {
      document.head.appendChild(primary);
    }
  }, [activeDivision]);

  const handleSwitchDivision = useCallback(
    (target: DivisionType) => {
      if (targetSection !== null) return;

      const dest = target === 'ev' ? '/ev/' : target === 'solar' ? '/solar/' : '/';
      const currentClean = pathname.replace(/\/+$/, '') || '/';
      const destClean = dest.replace(/\/+$/, '') || '/';

      if (currentClean === destClean && target !== 'portal') {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }

      if (target === 'portal') {
        clearTimers();
        setResetToken((prev) => prev + 1);
        navigate('/');
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'instant' as ScrollBehavior });
        return;
      }

      if (prefersReduced) {
        navigate(dest);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      clearTimers();
      setTargetSection(target);

      // Failsafe recovery timer so an unexpected chunk stall can never trap navigation
      const failsafeTimer = window.setTimeout(() => {
        navigate(dest);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        setTargetSection(null);
      }, 7200);
      timersRef.current.push(failsafeTimer);
    },
    [pathname, navigate, prefersReduced, clearTimers, targetSection]
  );

  const handleDivisionNavigateReady = useCallback(() => {
    if (!targetSection || targetSection === 'portal') return;
    navigate(targetSection === 'ev' ? '/ev/' : '/solar/');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [targetSection, navigate]);

  const handleDivisionComplete = useCallback(() => {
    clearTimers();
    setTargetSection(null);
  }, [clearTimers]);

  const handlePortalLogoClick = useCallback(() => {
    handleSwitchDivision('portal');
  }, [handleSwitchDivision]);

  return (
    <div data-viya-division={activeDivision} className="min-h-screen flex flex-col viya-surface overflow-x-clip">
      <ScrollToTop />
      <DivisionTransitionOverlay
        targetSection={targetSection}
        onNavigateReady={handleDivisionNavigateReady}
        onComplete={handleDivisionComplete}
      />
      <Header
        key={`header-reveal-${resetToken}`}
        section={activeDivision}
        onSwitchDivision={handleSwitchDivision}
        hideLogoDuringIntro={false}
      />

      <motion.main
        key={`division-shell-${activeDivision}-${resetToken}`}
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0 : 0.55, delay: prefersReduced ? 0 : 0.08, ease: VIYA_EASE }}
        className={`flex-1 will-change-transform ${activeDivision === 'portal' ? '' : 'md:pt-[44px]'}`}
      >
        <RouteView routeKey={`${pathname}-${resetToken}`}>
          <Suspense fallback={<div aria-hidden="true" className="min-h-[75svh] w-full viya-surface" />}>
            <Routes>
              <Route
                path="/"
                element={
                  <PortalHome
                    key={`portal-home-${resetToken}`}
                    resetToken={resetToken}
                    onSwitchDivision={handleSwitchDivision}
                  />
                }
              />
              <Route path="/ev" element={<EvHome />} />
              <Route path="/ev/" element={<EvHome />} />
              <Route path="/ev/about-us" element={<EvAbout />} />
              <Route path="/ev/about-us/" element={<EvAbout />} />
              <Route path="/ev/leadership" element={<EvLeadership />} />
              <Route path="/ev/leadership/" element={<EvLeadership />} />
              <Route path="/ev/products" element={<EvProducts />} />
              <Route path="/ev/products/" element={<EvProducts />} />
              <Route path="/ev/products/:slug" element={<EvProducts />} />
              <Route path="/ev/career" element={<EvCareer />} />
              <Route path="/ev/career/" element={<EvCareer />} />
              <Route path="/ev/contact-us" element={<EvContact />} />
              <Route path="/ev/contact-us/" element={<EvContact />} />

              <Route path="/solar" element={<SolarHome />} />
              <Route path="/solar/" element={<SolarHome />} />
              <Route path="/solar/about-us" element={<SolarAbout />} />
              <Route path="/solar/about-us/" element={<SolarAbout />} />
              <Route path="/solar/leadership" element={<SolarLeadership />} />
              <Route path="/solar/leadership/" element={<SolarLeadership />} />
              <Route path="/solar/projects" element={<SolarProjects />} />
              <Route path="/solar/projects/" element={<SolarProjects />} />
              <Route path="/solar/projects/:slug" element={<SolarProjects />} />
              <Route path="/solar/career" element={<SolarCareer />} />
              <Route path="/solar/career/" element={<SolarCareer />} />
              <Route path="/solar/contact-us" element={<SolarContact />} />
              <Route path="/solar/contact-us/" element={<SolarContact />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </RouteView>
      </motion.main>

      <Footer
        section={activeDivision}
        onPortalLogoClick={handlePortalLogoClick}
        onSwitchDivision={handleSwitchDivision}
      />

      <BackToTopButton section={activeDivision} hidden={targetSection !== null} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}
