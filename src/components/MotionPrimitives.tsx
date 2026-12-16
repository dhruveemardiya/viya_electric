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
      initial={{ opacity: 0, clipPath: 'inset(0 0 14% 0)', y: 16 }}
      animate={immediate ? { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 }}
      viewport={immediate ? undefined : { once: true, amount: 0.18 }}
      transition={{ duration: 0.68, delay, ease: VIYA_EASE }}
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
      viewport={immediate ? undefined : { once: true, amount: 0.16 }}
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
      viewport={{ once: true, amount: 0.14 }}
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

  const hiddenClip =
    direction === 'left'
      ? 'inset(0% 10% 0% 0% round 14px)'
      : direction === 'right'
        ? 'inset(0% 0% 0% 10% round 14px)'
        : 'inset(7% 0% 0% 0% round 14px)';

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: hiddenClip }}
      animate={immediate ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 14px)' } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 14px)' }}
      viewport={immediate ? undefined : { once: true, amount: 0.16 }}
      transition={{ duration: 0.84, delay, ease: VIYA_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.07 }}
        animate={immediate ? { scale: 1 } : undefined}
        whileInView={immediate ? undefined : { scale: 1 }}
        viewport={immediate ? undefined : { once: true, amount: 0.16 }}
        transition={{ duration: 1.02, delay, ease: VIYA_EASE }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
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
      ? 'from-transparent via-[#176EAD]/55 via-[#00A859]/60 to-transparent'
      : variant === 'solar'
        ? 'from-transparent via-[#D9A441]/55 via-[#E8C77A]/70 to-transparent'
        : 'from-transparent via-[#176EAD]/45 via-[#00A859]/45 via-[#E8C77A]/55 to-transparent';

  if (prefersReduced) {
    return <div className={`h-px w-full bg-gradient-to-r ${gradient} ${className}`} />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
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
          className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#176EAD]/12 dark:bg-[#3BA3E8]/14 blur-[110px]"
        />
        <motion.div
          animate={{ x: ['4%', '-4%', '4%'], opacity: [0.3, 0.52, 0.3] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#00A859]/12 dark:bg-[#1FD17A]/14 blur-[110px]"
        />
      </div>
    );
  }

  if (variant === 'solar') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.07, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-20 right-[6%] h-80 w-80 rounded-full bg-[#F3D18B]/24 dark:bg-[#E8C77A]/14 blur-[110px]"
        />
        <motion.div
          animate={{ x: ['3%', '-3%', '3%'], opacity: [0.22, 0.4, 0.22] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-[12%] h-64 w-96 rounded-full bg-[#E8C77A]/16 dark:bg-[#F3D18B]/10 blur-[110px]"
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: ['-2%', '2%', '-2%'], opacity: [0.3, 0.48, 0.3] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#176EAD]/10 dark:bg-[#3BA3E8]/14 blur-[100px]"
      />
      <motion.div
        animate={{ y: ['2%', '-2%', '2%'], opacity: [0.28, 0.45, 0.28] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[#E8C77A]/18 dark:bg-[#E8C77A]/12 blur-[100px]"
      />
    </div>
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
