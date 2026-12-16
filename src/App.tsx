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
import { RouteView, VIYA_EASE } from './components/MotionPrimitives';
import { DivisionTransitionOverlay, Intro3DLogo } from './components/Transitions';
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
  const [splitToken] = useState(0);
  const [targetSection, setTargetSection] = useState<DivisionType | null>(null);
  const [introRunId, setIntroRunId] = useState<number | null>(1);
  const introCounterRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const handleIntroComplete = useCallback(() => {
    setIntroRunId(null);
  }, []);

  const activeDivision: DivisionType = pathname.startsWith('/ev')
    ? 'ev'
    : pathname.startsWith('/solar')
      ? 'solar'
      : 'portal';

  const handleSwitchDivision = useCallback(
    (target: DivisionType) => {
      if (targetSection !== null || introRunId !== null) return;

      const dest = target === 'ev' ? '/ev/' : target === 'solar' ? '/solar/' : '/';
      const currentClean = pathname.replace(/\/+$/, '') || '/';
      const destClean = dest.replace(/\/+$/, '') || '/';

      if (currentClean === destClean && target !== 'portal') {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }

      if (prefersReduced) {
        if (target === 'portal') {
          setResetToken((prev) => prev + 1);
        }
        navigate(dest);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      clearTimers();

      if (target === 'portal') {
        introCounterRef.current += 1;
        setIntroRunId(introCounterRef.current);
        setResetToken((prev) => prev + 1);
        if (currentClean !== '/') {
          navigate('/');
        }
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }

      setTargetSection(target);

      const switchDelay = target === 'ev' ? 1860 : 1320;
      const clearDelay = target === 'ev' ? 1980 : 1420;

      const switchTimer = window.setTimeout(() => {
        navigate(dest);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, switchDelay);

      const clearTimer = window.setTimeout(() => {
        setTargetSection(null);
      }, clearDelay);

      timersRef.current.push(switchTimer, clearTimer);
    },
    [pathname, navigate, prefersReduced, clearTimers, targetSection, introRunId]
  );

  const handlePortalLogoClick = useCallback(() => {
    handleSwitchDivision('portal');
  }, [handleSwitchDivision]);

  const isIntroActive = introRunId !== null;

  return (
    <div data-viya-division={activeDivision} className="min-h-screen flex flex-col viya-surface">
      <ScrollToTop />
      {isIntroActive && (
        <Intro3DLogo key={introRunId} onComplete={handleIntroComplete} />
      )}
      <DivisionTransitionOverlay targetSection={targetSection} />
      <Header
        section={activeDivision}
        onSwitchDivision={handleSwitchDivision}
        hideLogoDuringIntro={isIntroActive && !prefersReduced}
      />

      <motion.main
        key={`division-shell-${activeDivision}`}
        initial={prefersReduced ? false : { opacity: 0.72, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: prefersReduced ? 0 : 0.55, ease: VIYA_EASE }}
        className={`flex-1 will-change-transform ${activeDivision === 'portal' ? '' : 'md:pt-[44px]'}`}
      >
        <RouteView routeKey={pathname}>
          <Routes>
            <Route
              path="/"
              element={
                <PortalHome
                  resetToken={resetToken}
                  splitToken={splitToken}
                  skipInitialSplit={isIntroActive}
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
