import React, { Component, Suspense, lazy, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DivisionType } from '../data/siteData';

const EvCinematicEntrance = lazy(() => import('./transitions/EvCinematicEntrance'));
const SolarCinematicEntrance = lazy(() => import('./transitions/SolarCinematicEntrance'));

function TransitionBackdropFallback({ target }: { target: DivisionType }) {
  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] w-screen min-h-[100svh] h-[100svh] pointer-events-auto ${
        target === 'ev'
          ? 'bg-[#04172E]'
          : target === 'solar'
            ? 'bg-[#FBF2DA]'
            : 'bg-[#F4FAFF]'
      }`}
    />
  );
}

interface TransitionErrorBoundaryProps {
  onFallback: () => void;
  children: React.ReactNode;
}

class TransitionErrorBoundary extends Component<
  TransitionErrorBoundaryProps,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onFallback();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function DivisionTransitionOverlay({
  targetSection,
  onNavigateReady,
  onComplete,
}: {
  targetSection: DivisionType | null;
  onNavigateReady: () => void;
  onComplete: () => void;
}) {
  const handleErrorFallback = useCallback(() => {
    onNavigateReady();
    onComplete();
  }, [onNavigateReady, onComplete]);

  return (
    <AnimatePresence>
      {targetSection === 'ev' && (
        <TransitionErrorBoundary key="ev-boundary" onFallback={handleErrorFallback}>
          <Suspense fallback={<TransitionBackdropFallback target="ev" />}>
            <EvCinematicEntrance
              key="ev"
              onNavigateReady={onNavigateReady}
              onComplete={onComplete}
            />
          </Suspense>
        </TransitionErrorBoundary>
      )}
      {targetSection === 'solar' && (
        <TransitionErrorBoundary key="solar-boundary" onFallback={handleErrorFallback}>
          <Suspense fallback={<TransitionBackdropFallback target="solar" />}>
            <SolarCinematicEntrance
              key="solar"
              onNavigateReady={onNavigateReady}
              onComplete={onComplete}
            />
          </Suspense>
        </TransitionErrorBoundary>
      )}
    </AnimatePresence>
  );
}
