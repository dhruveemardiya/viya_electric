import React, { useEffect, useRef } from 'react';
import { animate, motion, useReducedMotion } from 'framer-motion';
import {
  Eye,
  Handshake,
  Lightbulb,
  Settings,
  ShieldCheck,
  UserRound,
  Users,
  Wrench,
} from 'lucide-react';
import { SafeImage } from '../../components/SafeImage';
import { SOLAR_ABOUT_DATA } from '../../data/solarData';
import {
  ClipReveal,
  DirectionalReveal,
  ImageMaskReveal,
  StaggerGroup,
  StaggerItem,
  VIYA_EASE,
} from '../../components/MotionPrimitives';

function CoreValueVector({ id, className = '' }: { id: string; className?: string }) {
  switch (id) {
    case 'safety':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-safety-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF9EC" />
              <stop offset="100%" stopColor="#F3E2BC" />
            </linearGradient>
            <radialGradient id="val-safety-glow" cx="50%" cy="42%" r="48%">
              <stop offset="0%" stopColor="#E8C77A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFF9EC" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="val-safety-shield" x1="200" y1="54" x2="200" y2="236" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3D18B" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#87976A" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-safety-bg)" />
          <rect width="400" height="300" fill="url(#val-safety-glow)" />
          <g stroke="#B8862D" strokeOpacity="0.14" strokeWidth="1">
            <line x1="0" y1="75" x2="400" y2="75" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="0" y1="225" x2="400" y2="225" />
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
          </g>
          <circle cx="200" cy="148" r="106" stroke="#87976A" strokeOpacity="0.34" strokeDasharray="4 6" className="viya-value-orbit" />
          <circle cx="200" cy="148" r="88" stroke="#D9A441" strokeOpacity="0.38" strokeWidth="1.2" className="viya-value-pulse" />
          <path d="M200 56L274 86V146C274 196 242 228 200 246C158 228 126 196 126 146V86L200 56Z" fill="url(#val-safety-shield)" stroke="#9A6E21" strokeWidth="2" />
          <path d="M200 72L258 96V145C258 185 233 211 200 226C167 211 142 185 142 145V96L200 72Z" stroke="#6F8254" strokeOpacity="0.65" strokeWidth="1.25" />
          <path d="M174 148L192 166L228 126" stroke="#9A6E21" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center group-hover:scale-110" />
          <line x1="200" y1="246" x2="200" y2="264" stroke="#9A6E21" strokeWidth="1.75" />
          <line x1="176" y1="264" x2="224" y2="264" stroke="#9A6E21" strokeWidth="1.75" />
          <line x1="186" y1="272" x2="214" y2="272" stroke="#6F8254" strokeOpacity="0.75" strokeWidth="1.5" />
          <line x1="194" y1="280" x2="206" y2="280" stroke="#B8862D" strokeOpacity="0.65" strokeWidth="1.5" />
        </svg>
      );
    case 'quality':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-qual-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF9EC" />
              <stop offset="100%" stopColor="#EFE5CC" />
            </linearGradient>
            <linearGradient id="val-qual-cell" x1="80" y1="60" x2="320" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D9A441" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#87976A" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#E8C77A" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-qual-bg)" />
          <g transform="translate(200 150) rotate(-14) translate(-200 -150)">
            <rect x="76" y="64" width="248" height="172" rx="8" fill="url(#val-qual-cell)" stroke="#9A6E21" strokeWidth="2" />
            <line x1="76" y1="121" x2="324" y2="121" stroke="#6F8254" strokeOpacity="0.55" strokeWidth="1.3" />
            <line x1="76" y1="178" x2="324" y2="178" stroke="#6F8254" strokeOpacity="0.55" strokeWidth="1.3" />
            <line x1="138" y1="64" x2="138" y2="236" stroke="#6F8254" strokeOpacity="0.55" strokeWidth="1.3" />
            <line x1="200" y1="64" x2="200" y2="236" stroke="#6F8254" strokeOpacity="0.55" strokeWidth="1.3" />
            <line x1="262" y1="64" x2="262" y2="236" stroke="#6F8254" strokeOpacity="0.55" strokeWidth="1.3" />
            {[138, 200, 262].map((cx) =>
              [121, 178].map((cy) => (
                <rect
                  key={`${cx}-${cy}`}
                  x={cx - 5}
                  y={cy - 5}
                  width="10"
                  height="10"
                  transform={`rotate(45 ${cx} ${cy})`}
                  fill="#B8862D"
                  fillOpacity="0.92"
                />
              ))
            )}
          </g>
          <g className="origin-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-95">
            <path d="M52 54V36H78" stroke="#B8862D" strokeWidth="2.2" />
            <path d="M348 54V36H322" stroke="#B8862D" strokeWidth="2.2" />
            <path d="M52 246V264H78" stroke="#B8862D" strokeWidth="2.2" />
            <path d="M348 246V264H322" stroke="#B8862D" strokeWidth="2.2" />
          </g>
          <path d="M120 0L215 0L135 300L50 300L120 0Z" fill="#FFFFFF" fillOpacity="0.28" className="viya-value-sheen" />
        </svg>
      );
    case 'respect':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-resp-bg" x1="0" y1="0" x2="0" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF9EC" />
              <stop offset="100%" stopColor="#EDE6D1" />
            </linearGradient>
            <radialGradient id="val-resp-sun" cx="50%" cy="38%" r="44%">
              <stop offset="0%" stopColor="#E8C77A" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#FFF9EC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-resp-bg)" />
          <rect width="400" height="300" fill="url(#val-resp-sun)" />
          <circle cx="200" cy="112" r="42" fill="#F3D18B" fillOpacity="0.45" stroke="#B8862D" strokeWidth="1.75" className="viya-value-pulse" />
          <circle cx="200" cy="112" r="66" stroke="#87976A" strokeOpacity="0.4" strokeDasharray="3 5" className="viya-value-orbit" />
          <g stroke="#6F8254" strokeWidth="1.75">
            <path d="M58 232V178L102 152L146 178V232H58Z" fill="#E8EFE0" />
            <path d="M62 174L102 150L142 174" stroke="#B8862D" strokeWidth="2.8" />
            <path d="M156 232V156L200 132L244 156V232H156Z" fill="#F7E8C6" />
            <path d="M160 153L200 130L240 153" stroke="#9A6E21" strokeWidth="2.8" />
            <path d="M254 232V174L298 150L342 174V232H254Z" fill="#E8EFE0" />
            <path d="M258 171L298 148L338 171" stroke="#B8862D" strokeWidth="2.8" />
          </g>
          <line x1="36" y1="232" x2="364" y2="232" stroke="#6F8254" strokeWidth="2" />
          <path d="M102 232C132 256 168 256 200 232C232 256 268 256 298 232" stroke="#87976A" strokeOpacity="0.7" strokeWidth="1.75" />
        </svg>
      );
    case 'entrepreneurship':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-ent-bg" x1="0" y1="300" x2="400" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5EAD0" />
              <stop offset="100%" stopColor="#FFF9EC" />
            </linearGradient>
            <linearGradient id="val-ent-beam" x1="70" y1="240" x2="330" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#87976A" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#B8862D" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-ent-bg)" />
          <rect x="54" y="198" width="56" height="62" rx="4" fill="#E8EFE0" stroke="#6F8254" strokeWidth="1.5" />
          <rect x="128" y="162" width="56" height="98" rx="4" fill="#F1EBD6" stroke="#87976A" strokeWidth="1.5" />
          <rect x="202" y="122" width="56" height="138" rx="4" fill="#F7E8C6" stroke="#B8862D" strokeWidth="1.5" />
          <rect x="276" y="78" width="64" height="182" rx="4" fill="#F3D18B" stroke="#9A6E21" strokeWidth="1.75" />
          <line x1="62" y1="214" x2="102" y2="214" stroke="#6F8254" strokeOpacity="0.65" strokeWidth="1.5" />
          <line x1="136" y1="180" x2="176" y2="180" stroke="#87976A" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="210" y1="142" x2="250" y2="142" stroke="#B8862D" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="286" y1="100" x2="330" y2="100" stroke="#9A6E21" strokeOpacity="0.75" strokeWidth="1.5" />
          <g className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1">
            <path d="M58 180L152 134L228 96L318 46" stroke="url(#val-ent-beam)" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M300 44L320 45L314 64" stroke="#9A6E21" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="318" cy="46" r="5" fill="#D9A441" stroke="#9A6E21" strokeWidth="1.2" className="viya-value-pulse" />
          </g>
        </svg>
      );
    case 'innovation':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-inn-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF9EC" />
              <stop offset="100%" stopColor="#F0E4C4" />
            </linearGradient>
            <radialGradient id="val-inn-core" cx="50%" cy="50%" r="45%">
              <stop offset="0%" stopColor="#E8C77A" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#FFF9EC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-inn-bg)" />
          <rect width="400" height="300" fill="url(#val-inn-core)" />
          <g className="viya-value-orbit">
            <ellipse cx="200" cy="150" rx="132" ry="52" stroke="#6F8254" strokeOpacity="0.38" strokeWidth="1.5" transform="rotate(-18 200 150)" />
          </g>
          <g className="viya-value-orbit-reverse">
            <ellipse cx="200" cy="150" rx="132" ry="52" stroke="#B8862D" strokeOpacity="0.42" strokeWidth="1.5" transform="rotate(18 200 150)" />
          </g>
          <polygon points="200,66 266,104 266,196 200,234 134,196 134,104" fill="#F8EBD0" fillOpacity="0.92" stroke="#9A6E21" strokeWidth="2" />
          <polygon points="200,92 244,118 244,182 200,208 156,182 156,118" fill="#FFFDF7" stroke="#6F8254" strokeWidth="1.6" />
          <path d="M164 150H180L190 124L204 176L216 140L224 150H236" stroke="#B8862D" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="viya-value-pulse" />
          <circle cx="200" cy="66" r="4.5" fill="#6F8254" />
          <circle cx="266" cy="104" r="4.5" fill="#6F8254" />
          <circle cx="266" cy="196" r="4.5" fill="#D9A441" />
          <circle cx="200" cy="234" r="4.5" fill="#6F8254" />
          <circle cx="134" cy="196" r="4.5" fill="#6F8254" />
          <circle cx="134" cy="104" r="4.5" fill="#D9A441" />
        </svg>
      );
    case 'sustainability':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-sus-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF9EC" />
              <stop offset="100%" stopColor="#E6EFE0" />
            </linearGradient>
            <radialGradient id="val-sus-glow" cx="65%" cy="32%" r="48%">
              <stop offset="0%" stopColor="#A8B89A" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFF9EC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-sus-bg)" />
          <rect width="400" height="300" fill="url(#val-sus-glow)" />
          <circle cx="200" cy="150" r="92" stroke="#6F8254" strokeOpacity="0.38" strokeWidth="1.6" strokeDasharray="6 6" className="viya-value-orbit" />
          <g className="viya-value-float">
            <path d="M126 190C126 118 186 78 274 84C272 172 222 216 146 212" fill="#87976A" fillOpacity="0.28" stroke="#5E7047" strokeWidth="2.2" />
            <path d="M124 218C166 174 210 132 270 88" stroke="#5E7047" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M178 166L178 134" stroke="#6F8254" strokeOpacity="0.78" strokeWidth="1.6" />
            <path d="M210 136L210 108" stroke="#6F8254" strokeOpacity="0.78" strokeWidth="1.6" />
            <path d="M180 164L214 164" stroke="#6F8254" strokeOpacity="0.78" strokeWidth="1.6" />
          </g>
          <circle cx="134" cy="96" r="24" fill="#F3D18B" fillOpacity="0.52" stroke="#B8862D" strokeWidth="1.75" className="viya-value-pulse" />
          <circle cx="134" cy="96" r="10" fill="#D9A441" />
          <path d="M40 246Q200 218 360 246" stroke="#87976A" strokeOpacity="0.65" strokeWidth="1.75" />
        </svg>
      );
    case 'working-together':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-wrk-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF9EC" />
              <stop offset="100%" stopColor="#EFE5C9" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-wrk-bg)" />
          <g strokeWidth="1.75">
            <rect x="64" y="88" width="118" height="84" rx="8" fill="#E8EFE0" stroke="#6F8254" className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1" />
            <rect x="142" y="128" width="118" height="84" rx="8" fill="#F7E8C6" fillOpacity="0.94" stroke="#B8862D" />
            <rect x="218" y="88" width="118" height="84" rx="8" fill="#E8EFE0" fillOpacity="0.94" stroke="#6F8254" className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
          </g>
          <line x1="123" y1="130" x2="201" y2="170" stroke="#B8862D" strokeWidth="2" strokeDasharray="3 4" />
          <line x1="277" y1="130" x2="201" y2="170" stroke="#B8862D" strokeWidth="2" strokeDasharray="3 4" />
          <line x1="123" y1="130" x2="277" y2="130" stroke="#6F8254" strokeOpacity="0.7" strokeWidth="1.6" />
          <circle cx="123" cy="130" r="8" fill="#FFF9EC" stroke="#6F8254" strokeWidth="2.5" />
          <circle cx="277" cy="130" r="8" fill="#FFF9EC" stroke="#6F8254" strokeWidth="2.5" />
          <circle cx="201" cy="170" r="10" fill="#D9A441" stroke="#FFFDF7" strokeWidth="2" className="viya-value-pulse" />
          <line x1="64" y1="244" x2="336" y2="244" stroke="#87976A" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
      );
    case 'integrity':
    default:
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-int-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF9EC" />
              <stop offset="100%" stopColor="#F2E3C2" />
            </linearGradient>
            <linearGradient id="val-int-prism" x1="200" y1="54" x2="200" y2="246" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3D18B" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#87976A" stopOpacity="0.24" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-int-bg)" />
          <line x1="200" y1="26" x2="200" y2="274" stroke="#B8862D" strokeOpacity="0.48" strokeDasharray="3 5" />
          <line x1="60" y1="150" x2="340" y2="150" stroke="#87976A" strokeOpacity="0.35" />
          <polygon points="200,52 292,150 200,248 108,150" fill="url(#val-int-prism)" stroke="#9A6E21" strokeWidth="2" className="origin-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
          <polygon points="200,84 260,150 200,216 140,150" fill="#FFFDF7" fillOpacity="0.88" stroke="#6F8254" strokeWidth="1.6" />
          <line x1="200" y1="52" x2="200" y2="248" stroke="#87976A" strokeOpacity="0.55" />
          <line x1="108" y1="150" x2="292" y2="150" stroke="#87976A" strokeOpacity="0.55" />
          <circle cx="200" cy="150" r="10" fill="#D9A441" className="viya-value-pulse" />
          <circle cx="200" cy="150" r="22" stroke="#9A6E21" strokeOpacity="0.52" strokeWidth="1.4" className="viya-value-orbit" />
        </svg>
      );
  }
}

function CoreValueCard({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  return (
    <StaggerItem direction="up" className="h-full">
      <article className="group flex h-full items-center gap-4 pb-5 border-b border-[#E6DAC2] dark:border-[#345577]">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#D9A441]/55 bg-[#FFF6E3] dark:bg-[#2E465B] shadow-[0_10px_24px_-10px_rgba(184,134,45,0.28)] dark:shadow-[0_10px_24px_-10px_rgba(16,28,42,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
          <CoreValueVector
            id={id}
            className="block h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <h3 className="font-display text-[15px] font-extrabold leading-snug tracking-tight viya-heading transition-colors duration-200 group-hover:text-[#9A6F21] dark:group-hover:text-[#F3D18B] xl:text-base">
            {title}
          </h3>
          <div className="mt-2 h-[2px] w-12 overflow-hidden rounded-full bg-[#EDE2CC] dark:bg-[#2E4D6E]">
            <div className="h-full w-full origin-left scale-x-[0.42] bg-gradient-to-r from-[#D9A441] to-[#F3D18B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
          </div>
        </div>
      </article>
    </StaggerItem>
  );
}

const CAPABILITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'project-management': Settings,
  communication: UserRound,
  'problem-solving': Lightbulb,
  'construction-knowledge': Wrench,
  'team-leadership': Users,
  'client-relations': Handshake,
};

function SolarClickZoomImage({
  src,
  srcSet,
  sizes,
  alt,
  fallbackLabel,
  ariaLabel,
  priority = false,
  objectPosition = 'object-center',
}: {
  src: string;
  srcSet?: string;
  sizes: string;
  alt: string;
  fallbackLabel: string;
  ariaLabel: string;
  priority?: boolean;
  objectPosition?: string;
}) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const animCleanupRef = useRef<ReturnType<typeof animate> | null>(null);
  const prefersReduced = !!useReducedMotion();

  useEffect(() => {
    return () => {
      animCleanupRef.current?.stop();
    };
  }, []);

  const handleTrigger = () => {
    if (prefersReduced || !mediaRef.current) return;
    animCleanupRef.current?.stop();
    animCleanupRef.current = animate(
      mediaRef.current,
      { scale: [1.08, 1] },
      { duration: 0.72, ease: VIYA_EASE }
    );
  };

  return (
    <button
      type="button"
      onClick={handleTrigger}
      aria-label={ariaLabel}
      className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border viya-border bg-[#F7F0E3] dark:bg-[#304B62] shadow-lg text-left cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-[#D9A441] focus-visible:outline-offset-4"
    >
      <motion.div
        ref={mediaRef}
        initial={prefersReduced ? { scale: 1 } : { scale: 1.08 }}
        className="h-full w-full origin-center will-change-transform"
      >
        <SafeImage
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          priority={priority}
          loading={priority ? undefined : 'eager'}
          fallbackLabel={fallbackLabel}
          className={`h-full w-full object-cover ${objectPosition}`}
        />
      </motion.div>
    </button>
  );
}

export function SolarAbout() {
  return (
    <div className="viya-surface pt-[76px] sm:pt-[84px]">
      <section
        id="about-us"
        className="relative overflow-hidden bg-gradient-to-br from-[#FFF9EE] via-[#FFFAF0] to-[#FFF3D9] dark:from-[#263B50] dark:via-[#304B62] dark:to-[#354F63] text-[#34352F] dark:text-[#FFF8E8] border-b viya-border"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14] dark:opacity-[0.09]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(217, 164, 65, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 164, 65, 0.35) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <div className="relative z-10 viya-container py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <ClipReveal immediate>
                <p className="text-sm font-semibold text-[#B8862D] dark:text-[#E8C77A]">
                  {SOLAR_ABOUT_DATA.eyebrow}
                </p>
                <h1 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-[#34352F] dark:text-[#FFF8E8]">
                  {SOLAR_ABOUT_DATA.heading}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#34352F]/90 dark:text-[#FFF3D9]/90 sm:text-lg">
                  {SOLAR_ABOUT_DATA.intro}
                </p>
              </ClipReveal>
            </div>
            <div className="flex flex-col justify-center lg:col-span-6">
              <SolarClickZoomImage
                src={SOLAR_ABOUT_DATA.heroImage}
                srcSet="/assets/hero_viya_solar-sm.webp 680w, /assets/hero_viya_solar.webp 1280w"
                sizes="(max-width: 1023px) 95vw, 48vw"
                alt="Viya Solar Solution monocrystalline photovoltaic installation at sunrise"
                fallbackLabel="Viya Solar Solution Installation"
                ariaLabel="Zoom out Viya Solar Solution image to reveal full view"
                priority
                objectPosition="object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="core-values" className="viya-surface py-14 sm:py-16 lg:py-20 overflow-x-clip">
        <div className="viya-container">
          <ClipReveal className="max-w-3xl">
            <p className="text-sm font-semibold viya-primary-text">
              {SOLAR_ABOUT_DATA.coreValuesHeading}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight viya-heading sm:text-4xl">
              {SOLAR_ABOUT_DATA.coreValuesTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed viya-body">
              {SOLAR_ABOUT_DATA.coreValuesIntro}
            </p>
          </ClipReveal>

          <StaggerGroup
            stagger={0.055}
            delayChildren={0.04}
            className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-4 xl:gap-5"
          >
            {SOLAR_ABOUT_DATA.coreValuesDetailed.map((val) => (
              <CoreValueCard
                key={val.id}
                id={val.id}
                title={val.title}
              />
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section
        id="vision-mission"
        className="border-y viya-border viya-surface-secondary py-16 sm:py-20 lg:py-24 overflow-x-clip"
      >
        <div className="viya-container">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-2">
            <article className="group flex h-full flex-col">
              <SolarClickZoomImage
                src={SOLAR_ABOUT_DATA.visionImage}
                srcSet="/assets/vision_clean_horizon-sm.webp 600w, /assets/vision_clean_horizon.webp 1000w"
                sizes="(max-width: 1023px) 95vw, 46vw"
                alt="Expansive utility-scale solar farm at golden hour representing Viya Solar vision"
                fallbackLabel="Our Vision"
                ariaLabel="Zoom out Our Vision image to reveal full view"
                objectPosition="object-center"
              />
              <DirectionalReveal direction="left" className="flex flex-1 flex-col pt-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tech text-xs font-semibold viya-primary-text">01.</span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border viya-border bg-[#FFF9EE] text-[#B8862D] transition-colors duration-200 group-hover:border-[#D9A441]/55 dark:bg-[#263B50] dark:text-[#E8C77A]">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight viya-heading sm:text-3xl">
                  {SOLAR_ABOUT_DATA.visionHeading}
                </h2>
                <p className="mt-4 text-base leading-[1.7] viya-body">
                  {SOLAR_ABOUT_DATA.visionBody}
                </p>
              </DirectionalReveal>
            </article>

            <article className="group flex h-full flex-col">
              <SolarClickZoomImage
                src={SOLAR_ABOUT_DATA.missionImage}
                srcSet="/assets/mission_solar_precision-sm.webp 600w, /assets/mission_solar_precision.webp 1000w"
                sizes="(max-width: 1023px) 95vw, 46vw"
                alt="Solar project engineers inspecting commercial rooftop panels representing Viya Solar mission"
                fallbackLabel="Our Mission"
                ariaLabel="Zoom out Our Mission image to reveal full view"
                objectPosition="object-[50%_25%]"
              />
              <DirectionalReveal direction="right" className="flex flex-1 flex-col pt-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tech text-xs font-semibold viya-primary-text">02.</span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border viya-border bg-[#FFF9EE] text-[#B8862D] transition-colors duration-200 group-hover:border-[#D9A441]/55 dark:bg-[#263B50] dark:text-[#E8C77A]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight viya-heading sm:text-3xl">
                  {SOLAR_ABOUT_DATA.missionHeading}
                </h2>
                <p className="mt-4 text-base leading-[1.7] viya-body">
                  {SOLAR_ABOUT_DATA.missionBody}
                </p>
              </DirectionalReveal>
            </article>
          </div>
        </div>
      </section>

      <section id="capabilities" className="viya-surface py-16 sm:py-20 lg:py-24 overflow-x-clip">
        <div className="viya-container">
          <ClipReveal className="max-w-3xl">
            <p className="text-sm font-semibold viya-primary-text">
              {SOLAR_ABOUT_DATA.capabilitiesEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight viya-heading sm:text-4xl">
              {SOLAR_ABOUT_DATA.capabilitiesHeading}
            </h2>
          </ClipReveal>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
            {SOLAR_ABOUT_DATA.capabilities.map((cap, idx) => {
              const IconComp = CAPABILITY_ICONS[cap.id] || Settings;
              return (
                <DirectionalReveal key={cap.id} direction="scale" delay={idx * 0.06} className="h-full">
                  <article className="group flex h-full flex-col sm:flex-row items-start gap-6 pb-8 border-b border-[#E9DFC9] dark:border-[#637487]">
                    <div className="relative w-36 h-28 sm:w-40 sm:h-32 shrink-0">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-tl-[44px] rounded-br-[44px] rounded-tr-[12px] rounded-bl-[12px] border border-[#87976A]/45 bg-gradient-to-br from-[#F3D18B]/28 to-[#87976A]/22 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:translate-y-2"
                      />
                      <ImageMaskReveal
                        delay={idx * 0.05}
                        className="relative z-10 h-full w-full rounded-tl-[44px] rounded-br-[44px] rounded-tr-[12px] rounded-bl-[12px] border border-[#D9A441]/45 dark:border-[#E8C77A]/40 shadow-[0_12px_26px_-10px_rgba(180,140,68,0.28)]"
                      >
                        <SafeImage
                          src={cap.image}
                          alt={cap.imageAlt}
                          fallbackLabel={cap.title}
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                        />
                      </ImageMaskReveal>
                      <span className="absolute -bottom-2.5 -right-2.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFF9EE] dark:border-[#263B50] bg-gradient-to-br from-[#E8C77A] to-[#D9A441] text-[#292A26] shadow-md">
                        <IconComp className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-mono-tech text-xs font-semibold viya-primary-text">
                        {String(idx + 1).padStart(2, '0')}.
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold tracking-tight viya-heading">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed viya-body sm:text-[15px]">
                        {cap.description}
                      </p>
                    </div>
                  </article>
                </DirectionalReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
