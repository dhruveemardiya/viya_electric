import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const VIYA_EASE = [0.16, 1, 0.3, 1] as const;

export function ClipReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
      viewport={immediate ? undefined : { once: true, amount: 'some' }}
      transition={{ duration: 0.56, delay, ease: VIYA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function DirectionalReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'scale';
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    direction === 'left'
      ? { opacity: 0, x: -28 }
      : direction === 'right'
        ? { opacity: 0, x: 28 }
        : direction === 'up'
          ? { opacity: 0, y: 22 }
          : { opacity: 0, scale: 0.96 };

  return (
    <motion.div
      initial={initial}
      animate={immediate ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={immediate ? undefined : { once: true, amount: 'some' }}
      transition={{ duration: 0.62, delay, ease: VIYA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.08,
  delayChildren = 0.04,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const hidden =
    direction === 'left'
      ? { opacity: 0, x: -22 }
      : direction === 'right'
        ? { opacity: 0, x: 22 }
        : direction === 'scale'
          ? { opacity: 0, scale: 0.96 }
          : { opacity: 0, y: 20 };

  return (
    <motion.div
      variants={{
        hidden,
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: 0.56, ease: VIYA_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TiltSurface({
  children,
  className = '',
  intensity = 5.5,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [intensity, -intensity]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-intensity, intensity]), {
    stiffness: 220,
    damping: 26,
  });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: '1100px' }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={(e) => {
          const el = ref.current;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          mx.set((e.clientX - rect.left) / rect.width - 0.5);
          my.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ImageMaskReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
  direction = 'bottom',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  direction?: 'bottom' | 'left' | 'right';
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  const initialOffset =
    direction === 'left'
      ? { opacity: 0, x: -16, scale: 1.03 }
      : direction === 'right'
        ? { opacity: 0, x: 16, scale: 1.03 }
        : { opacity: 0, y: 14, scale: 1.03 };

  return (
    <motion.div
      initial={initialOffset}
      animate={immediate ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={immediate ? undefined : { once: true, amount: 'some' }}
      transition={{ duration: 0.66, delay, ease: VIYA_EASE }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  className = '',
  offset = 22,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (prefersReduced) {
    return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="h-[112%] w-full -mt-[6%] will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function EnergyDividerLine({
  variant = 'portal',
  className = '',
}: {
  variant?: 'portal' | 'ev' | 'solar';
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const gradient =
    variant === 'ev'
      ? 'from-transparent via-[#00A651]/60 via-[#76C822]/65 to-transparent'
      : variant === 'solar'
        ? 'from-[#184E8A]/75 via-[#739A32]/75 to-[#E3A02B]/70'
        : 'from-transparent via-[#7A9B43]/55 via-[#0D69AD]/50 to-transparent';

  if (prefersReduced) {
    return <div className={`h-px w-full bg-gradient-to-r ${gradient} ${className}`} />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, ease: VIYA_EASE }}
      style={{ transformOrigin: variant === 'solar' ? 'right center' : 'left center' }}
      className={`h-px w-full bg-gradient-to-r ${gradient} ${className}`}
    />
  );
}

export function AmbientDivisionField({
  variant,
}: {
  variant: 'ev' | 'solar' | 'portal';
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  if (variant === 'ev') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: ['-4%', '4%', '-4%'], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#76C822]/14 blur-[110px]"
        />
        <motion.div
          animate={{ x: ['4%', '-4%', '4%'], opacity: [0.3, 0.52, 0.3] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#0D9488]/14 blur-[110px]"
        />
      </div>
    );
  }

  if (variant === 'solar') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-[6%] h-80 w-80 rounded-full bg-[#F3C852]/20 blur-3xl" />
        <div className="absolute bottom-0 left-[12%] h-64 w-96 rounded-full bg-[#1F68B5]/12 blur-3xl" />
        <div className="absolute top-[38%] -left-16 h-64 w-64 rounded-full bg-[#739A32]/12 blur-3xl" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: ['-2%', '2%', '-2%'], opacity: [0.3, 0.48, 0.3] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#7A9B43]/12 blur-[100px]"
      />
      <motion.div
        animate={{ y: ['2%', '-2%', '2%'], opacity: [0.28, 0.45, 0.28] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[#0D69AD]/12 blur-[100px]"
      />
    </div>
  );
}

export function SolarWaveTransition({
  fillColor,
  flip = false,
  className = '',
}: {
  fillColor: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full overflow-hidden leading-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 86"
        preserveAspectRatio="none"
        className="block w-full h-[36px] sm:h-[52px] lg:h-[68px]"
      >
        <path
          d="M0,48 C280,92 610,4 960,46 C1180,72 1330,28 1440,14 L1440,86 L0,86 Z"
          fill={fillColor}
          fillOpacity="0.34"
        />
        <path
          d="M0,62 C320,16 680,88 1060,34 C1240,8 1360,30 1440,42 L1440,86 L0,86 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}

export function SolarOrbitalHalo({
  className = '',
  variant = 'dark',
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) {
  const innerCircleClass =
    variant === 'light'
      ? 'border-[#184E8A]/15 shadow-[0_0_70px_-18px_rgba(243,200,82,0.3)]'
      : 'border-white/22 shadow-[0_0_64px_-20px_rgba(243,200,82,0.24)]';
  const outerCircleClass =
    variant === 'light'
      ? 'border-dashed border-[#739A32]/26'
      : 'border-dashed border-[#F3C852]/26';

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className={`absolute left-1/2 top-[12%] -translate-x-1/2 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] rounded-full border opacity-60 ${innerCircleClass}`}
      />
      <div
        className={`absolute left-1/2 top-[10%] -translate-x-1/2 h-[380px] w-[380px] sm:h-[500px] sm:w-[500px] rounded-full border opacity-75 ${outerCircleClass}`}
      />
    </div>
  );
}

/**
 * Unified GPU-composited Solar signature image reveal: directional fade &
 * scale settle on pure transform/opacity + lightweight sunlight sweep.
 */
export function SolarCinematicImage({
  children,
  className = '',
  delay = 0,
  direction = 'top',
  hoverZoom = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'top' | 'left' | 'right';
  hoverZoom?: boolean;
}) {
  const prefersReduced = !!useReducedMotion();
  if (prefersReduced) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  const initialState =
    direction === 'left'
      ? { opacity: 0.2, x: -14, scale: 1.025 }
      : direction === 'right'
        ? { opacity: 0.2, x: 14, scale: 1.025 }
        : { opacity: 0.2, y: 12, scale: 1.025 };

  return (
    <motion.div
      initial={initialState}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay, ease: VIYA_EASE }}
      className={`group/solar-img relative overflow-hidden ${className}`}
    >
      <div
        className={`h-full w-full ${
          hoverZoom
            ? 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/solar-img:scale-[1.035]'
            : ''
        }`}
      >
        {children}
      </div>

      <motion.span
        aria-hidden="true"
        initial={{ x: '-120%', opacity: 0 }}
        whileInView={{ x: '220%', opacity: [0, 0.55, 0] }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.85, delay: delay + 0.18, ease: VIYA_EASE }}
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#FFE8A3]/34 to-transparent"
      />
    </motion.div>
  );
}

export function RouteView({
  children,
  routeKey,
}: {
  children: React.ReactNode;
  routeKey: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div key={routeKey}>{children}</div>;
  }

  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: VIYA_EASE }}
    >
      {children}
    </motion.div>
  );
}
