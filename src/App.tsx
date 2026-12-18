import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import { PortalHome } from './pages/PortalHome';
import { EvHome } from './pages/ev/EvHome';
import { EvAbout } from './pages/ev/EvAbout';
import { EvLeadership } from './pages/ev/EvLeadership';
import { EvProducts } from './pages/ev/EvProducts';
import { EvCareer } from './pages/ev/EvCareer';
import { EvContact } from './pages/ev/EvContact';
import { SolarHome } from './pages/solar/SolarHome';
import { SolarAbout } from './pages/solar/SolarAbout';
import { SolarLeadership } from './pages/solar/SolarLeadership';
import { SolarProjects } from './pages/solar/SolarProjects';
import { SolarCareer } from './pages/solar/SolarCareer';
import { SolarContact } from './pages/solar/SolarContact';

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

  const activeDivision: DivisionType = pathname.startsWith('/ev')
    ? 'ev'
    : pathname.startsWith('/solar')
      ? 'solar'
      : 'portal';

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
