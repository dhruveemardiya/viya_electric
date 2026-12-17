import React, { Component, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DivisionType } from '../data/siteData';
import EvCinematicEntrance from './transitions/EvCinematicEntrance';
import SolarCinematicEntrance from './transitions/SolarCinematicEntrance';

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
          <EvCinematicEntrance
            key="ev"
            onNavigateReady={onNavigateReady}
            onComplete={onComplete}
          />
        </TransitionErrorBoundary>
      )}
      {targetSection === 'solar' && (
        <TransitionErrorBoundary key="solar-boundary" onFallback={handleErrorFallback}>
          <SolarCinematicEntrance
            key="solar"
            onNavigateReady={onNavigateReady}
            onComplete={onComplete}
          />
        </TransitionErrorBoundary>
      )}
    </AnimatePresence>
  );
}
