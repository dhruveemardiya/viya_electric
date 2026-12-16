import React, { useRef } from 'react';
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
  ParallaxFrame,
  StaggerGroup,
  StaggerItem,
  TiltSurface,
} from '../../components/MotionPrimitives';

function CoreValueVector({ id, className = '' }: { id: string; className?: string }) {
  switch (id) {
    case 'safety':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-safety-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0C1F33" />
              <stop offset="100%" stopColor="#143250" />
            </linearGradient>
            <radialGradient id="val-safety-glow" cx="50%" cy="42%" r="48%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#0C1F33" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="val-safety-shield" x1="200" y1="54" x2="200" y2="236" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-safety-bg)" />
          <rect width="400" height="300" fill="url(#val-safety-glow)" />
          <g stroke="#38BDF8" strokeOpacity="0.12" strokeWidth="1">
            <line x1="0" y1="75" x2="400" y2="75" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="0" y1="225" x2="400" y2="225" />
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
          </g>
          <circle cx="200" cy="148" r="106" stroke="#38BDF8" strokeOpacity="0.22" strokeDasharray="4 6" className="viya-value-orbit" />
          <circle cx="200" cy="148" r="88" stroke="#F59E0B" strokeOpacity="0.25" strokeWidth="1" className="viya-value-pulse" />
          <path d="M200 56L274 86V146C274 196 242 228 200 246C158 228 126 196 126 146V86L200 56Z" fill="url(#val-safety-shield)" stroke="#7DD3FC" strokeWidth="1.75" />
          <path d="M200 72L258 96V145C258 185 233 211 200 226C167 211 142 185 142 145V96L200 72Z" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M174 148L192 166L228 126" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center group-hover:scale-110" />
          <line x1="200" y1="246" x2="200" y2="264" stroke="#7DD3FC" strokeWidth="1.5" />
          <line x1="176" y1="264" x2="224" y2="264" stroke="#7DD3FC" strokeWidth="1.5" />
          <line x1="186" y1="272" x2="214" y2="272" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="194" y1="280" x2="206" y2="280" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
      );
    case 'quality':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-qual-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0E2136" />
              <stop offset="100%" stopColor="#193A5C" />
            </linearGradient>
            <linearGradient id="val-qual-cell" x1="80" y1="60" x2="320" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#0C2A47" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-qual-bg)" />
          <g transform="translate(200 150) rotate(-14) translate(-200 -150)">
            <rect x="76" y="64" width="248" height="172" rx="8" fill="url(#val-qual-cell)" stroke="#7DD3FC" strokeWidth="1.75" />
            <line x1="76" y1="121" x2="324" y2="121" stroke="#BAE6FD" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="76" y1="178" x2="324" y2="178" stroke="#BAE6FD" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="138" y1="64" x2="138" y2="236" stroke="#BAE6FD" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="200" y1="64" x2="200" y2="236" stroke="#BAE6FD" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="262" y1="64" x2="262" y2="236" stroke="#BAE6FD" strokeOpacity="0.45" strokeWidth="1.2" />
            {[138, 200, 262].map((cx) =>
              [121, 178].map((cy) => (
                <rect
                  key={`${cx}-${cy}`}
                  x={cx - 5}
                  y={cy - 5}
                  width="10"
                  height="10"
                  transform={`rotate(45 ${cx} ${cy})`}
                  fill="#F59E0B"
                  fillOpacity="0.85"
                />
              ))
            )}
          </g>
          <g className="origin-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-95">
            <path d="M52 54V36H78" stroke="#FBBF24" strokeWidth="2" />
            <path d="M348 54V36H322" stroke="#FBBF24" strokeWidth="2" />
            <path d="M52 246V264H78" stroke="#FBBF24" strokeWidth="2" />
            <path d="M348 246V264H322" stroke="#FBBF24" strokeWidth="2" />
          </g>
          <path d="M120 0L215 0L135 300L50 300L120 0Z" fill="#FDE68A" fillOpacity="0.09" className="viya-value-sheen" />
        </svg>
      );
    case 'respect':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-resp-bg" x1="0" y1="0" x2="0" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10253B" />
              <stop offset="100%" stopColor="#0A1726" />
            </linearGradient>
            <radialGradient id="val-resp-sun" cx="50%" cy="38%" r="42%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#10253B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-resp-bg)" />
          <rect width="400" height="300" fill="url(#val-resp-sun)" />
          <circle cx="200" cy="112" r="42" fill="#F59E0B" fillOpacity="0.18" stroke="#FBBF24" strokeWidth="1.5" className="viya-value-pulse" />
          <circle cx="200" cy="112" r="66" stroke="#FBBF24" strokeOpacity="0.22" strokeDasharray="3 5" className="viya-value-orbit" />
          <g stroke="#7DD3FC" strokeWidth="1.5">
            <path d="M58 232V178L102 152L146 178V232H58Z" fill="#132D49" />
            <path d="M62 174L102 150L142 174" stroke="#FBBF24" strokeWidth="2.5" />
            <path d="M156 232V156L200 132L244 156V232H156Z" fill="#18385A" />
            <path d="M160 153L200 130L240 153" stroke="#FBBF24" strokeWidth="2.5" />
            <path d="M254 232V174L298 150L342 174V232H254Z" fill="#132D49" />
            <path d="M258 171L298 148L338 171" stroke="#FBBF24" strokeWidth="2.5" />
          </g>
          <line x1="36" y1="232" x2="364" y2="232" stroke="#38BDF8" strokeWidth="1.75" />
          <path d="M102 232C132 256 168 256 200 232C232 256 268 256 298 232" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.5" />
        </svg>
      );
    case 'entrepreneurship':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-ent-bg" x1="0" y1="300" x2="400" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0A192A" />
              <stop offset="100%" stopColor="#163554" />
            </linearGradient>
            <linearGradient id="val-ent-beam" x1="70" y1="240" x2="330" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-ent-bg)" />
          <rect x="54" y="198" width="56" height="62" rx="4" fill="#122B45" stroke="#38BDF8" strokeOpacity="0.45" />
          <rect x="128" y="162" width="56" height="98" rx="4" fill="#153454" stroke="#38BDF8" strokeOpacity="0.6" />
          <rect x="202" y="122" width="56" height="138" rx="4" fill="#1A4066" stroke="#7DD3FC" strokeOpacity="0.75" />
          <rect x="276" y="78" width="64" height="182" rx="4" fill="#1F4D7A" stroke="#FBBF24" strokeWidth="1.5" />
          <line x1="62" y1="214" x2="102" y2="214" stroke="#38BDF8" strokeOpacity="0.4" />
          <line x1="136" y1="180" x2="176" y2="180" stroke="#38BDF8" strokeOpacity="0.5" />
          <line x1="210" y1="142" x2="250" y2="142" stroke="#7DD3FC" strokeOpacity="0.55" />
          <line x1="286" y1="100" x2="330" y2="100" stroke="#FDE68A" strokeOpacity="0.7" />
          <g className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1">
            <path d="M58 180L152 134L228 96L318 46" stroke="url(#val-ent-beam)" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M300 44L320 45L314 64" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="318" cy="46" r="5" fill="#FBBF24" className="viya-value-pulse" />
          </g>
        </svg>
      );
    case 'innovation':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-inn-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#091829" />
              <stop offset="100%" stopColor="#122F4D" />
            </linearGradient>
            <radialGradient id="val-inn-core" cx="50%" cy="50%" r="45%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#091829" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-inn-bg)" />
          <rect width="400" height="300" fill="url(#val-inn-core)" />
          <g className="viya-value-orbit">
            <ellipse cx="200" cy="150" rx="132" ry="52" stroke="#38BDF8" strokeOpacity="0.24" strokeWidth="1.2" transform="rotate(-18 200 150)" />
          </g>
          <g className="viya-value-orbit-reverse">
            <ellipse cx="200" cy="150" rx="132" ry="52" stroke="#F59E0B" strokeOpacity="0.28" strokeWidth="1.2" transform="rotate(18 200 150)" />
          </g>
          <polygon points="200,66 266,104 266,196 200,234 134,196 134,104" fill="#12304F" fillOpacity="0.88" stroke="#7DD3FC" strokeWidth="1.75" />
          <polygon points="200,92 244,118 244,182 200,208 156,182 156,118" fill="#0D2238" stroke="#FBBF24" strokeWidth="1.4" />
          <path d="M164 150H180L190 124L204 176L216 140L224 150H236" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="viya-value-pulse" />
          <circle cx="200" cy="66" r="4" fill="#38BDF8" />
          <circle cx="266" cy="104" r="4" fill="#38BDF8" />
          <circle cx="266" cy="196" r="4" fill="#FBBF24" />
          <circle cx="200" cy="234" r="4" fill="#38BDF8" />
          <circle cx="134" cy="196" r="4" fill="#38BDF8" />
          <circle cx="134" cy="104" r="4" fill="#FBBF24" />
        </svg>
      );
    case 'sustainability':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-sus-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0A202D" />
              <stop offset="100%" stopColor="#0E2E3B" />
            </linearGradient>
            <radialGradient id="val-sus-glow" cx="65%" cy="32%" r="48%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0A202D" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-sus-bg)" />
          <rect width="400" height="300" fill="url(#val-sus-glow)" />
          <circle cx="200" cy="150" r="92" stroke="#34D399" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 6" className="viya-value-orbit" />
          <g className="viya-value-float">
            <path d="M126 190C126 118 186 78 274 84C272 172 222 216 146 212" fill="#10B981" fillOpacity="0.15" stroke="#34D399" strokeWidth="2" />
            <path d="M124 218C166 174 210 132 270 88" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
            <path d="M178 166L178 134" stroke="#6EE7B7" strokeOpacity="0.65" strokeWidth="1.4" />
            <path d="M210 136L210 108" stroke="#6EE7B7" strokeOpacity="0.65" strokeWidth="1.4" />
            <path d="M180 164L214 164" stroke="#6EE7B7" strokeOpacity="0.65" strokeWidth="1.4" />
          </g>
          <circle cx="134" cy="96" r="24" fill="#F59E0B" fillOpacity="0.24" stroke="#FBBF24" strokeWidth="1.5" className="viya-value-pulse" />
          <circle cx="134" cy="96" r="10" fill="#FBBF24" />
          <path d="M40 246Q200 218 360 246" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.5" />
        </svg>
      );
    case 'working-together':
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-wrk-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0C1E33" />
              <stop offset="100%" stopColor="#163657" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-wrk-bg)" />
          <g strokeWidth="1.6">
            <rect x="64" y="88" width="118" height="84" rx="8" fill="#133152" stroke="#38BDF8" className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1" />
            <rect x="142" y="128" width="118" height="84" rx="8" fill="#19426B" fillOpacity="0.92" stroke="#FBBF24" />
            <rect x="218" y="88" width="118" height="84" rx="8" fill="#133152" fillOpacity="0.9" stroke="#7DD3FC" className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
          </g>
          <line x1="123" y1="130" x2="201" y2="170" stroke="#FBBF24" strokeWidth="1.8" strokeDasharray="3 4" />
          <line x1="277" y1="130" x2="201" y2="170" stroke="#FBBF24" strokeWidth="1.8" strokeDasharray="3 4" />
          <line x1="123" y1="130" x2="277" y2="130" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="123" cy="130" r="8" fill="#0C1E33" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="277" cy="130" r="8" fill="#0C1E33" stroke="#7DD3FC" strokeWidth="2.5" />
          <circle cx="201" cy="170" r="10" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2" className="viya-value-pulse" />
          <line x1="64" y1="244" x2="336" y2="244" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="1.2" />
        </svg>
      );
    case 'integrity':
    default:
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="val-int-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0B1C2E" />
              <stop offset="100%" stopColor="#14304C" />
            </linearGradient>
            <linearGradient id="val-int-prism" x1="200" y1="54" x2="200" y2="246" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#val-int-bg)" />
          <line x1="200" y1="26" x2="200" y2="274" stroke="#FBBF24" strokeOpacity="0.4" strokeDasharray="3 5" />
          <line x1="60" y1="150" x2="340" y2="150" stroke="#38BDF8" strokeOpacity="0.2" />
          <polygon points="200,52 292,150 200,248 108,150" fill="url(#val-int-prism)" stroke="#7DD3FC" strokeWidth="1.75" className="origin-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
          <polygon points="200,84 260,150 200,216 140,150" fill="#0D2339" fillOpacity="0.85" stroke="#FBBF24" strokeWidth="1.5" />
          <line x1="200" y1="52" x2="200" y2="248" stroke="#BAE6FD" strokeOpacity="0.45" />
          <line x1="108" y1="150" x2="292" y2="150" stroke="#BAE6FD" strokeOpacity="0.45" />
          <circle cx="200" cy="150" r="10" fill="#F59E0B" className="viya-value-pulse" />
          <circle cx="200" cy="150" r="22" stroke="#FBBF24" strokeOpacity="0.4" className="viya-value-orbit" />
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
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--val-mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--val-my', `${e.clientY - rect.top}px`);
  };

  return (
    <StaggerItem direction="up" className="h-full">
      <TiltSurface intensity={3.5} className="h-full">
        <article
          ref={cardRef}
          onMouseMove={handleMouseMove}
          className="group relative flex h-full flex-row items-center gap-3.5 overflow-hidden rounded-2xl border border-[#E6DAC2] dark:border-[#345577] bg-white dark:bg-[#1C3550] p-3 shadow-[0_8px_24px_-14px_rgba(180,140,68,0.16)] dark:shadow-[0_12px_30px_-16px_rgba(4,16,30,0.55)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#D9A441]/80 dark:hover:border-[#E8C77A]/80 hover:shadow-[0_18px_38px_-14px_rgba(217,164,65,0.24)] dark:hover:shadow-[0_18px_38px_-14px_rgba(232,199,122,0.22)] sm:p-3.5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(200px circle at var(--val-mx, 50%) var(--val-my, 50%), rgba(232, 199, 122, 0.16), transparent 72%)',
            }}
          />

          <div className="relative z-10 aspect-[4/3] w-[84px] shrink-0 overflow-hidden rounded-xl border border-[#2B527A]/55 bg-[#0C1F33] shadow-[0_8px_20px_-10px_rgba(12,31,51,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] sm:w-[92px] xl:w-[96px]">
            <CoreValueVector
              id={id}
              className="block h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-[#F3D18B]/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          </div>

          <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-center">
            <h3 className="font-display text-[15px] font-extrabold leading-snug tracking-tight viya-heading transition-colors duration-200 group-hover:text-[#9A6F21] dark:group-hover:text-[#F3D18B] xl:text-base">
              {title}
            </h3>
            <div className="mt-2 h-[2px] w-12 overflow-hidden rounded-full bg-[#EDE2CC] dark:bg-[#2E4D6E]">
              <div className="h-full w-full origin-left scale-x-[0.42] bg-gradient-to-r from-[#D9A441] to-[#F3D18B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
            </div>
          </div>
        </article>
      </TiltSurface>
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

export function SolarAbout() {
  return (
    <div className="viya-surface pt-16 md:pt-[72px]">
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
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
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
            <div className="flex flex-col lg:col-span-6">
              <ImageMaskReveal
                immediate
                delay={0.08}
                className="group relative flex-1 min-h-[280px] sm:min-h-[360px] lg:min-h-[400px] rounded-2xl border viya-border bg-[#F7F0E3] dark:bg-[#304B62]"
              >
                <ParallaxFrame offset={18} className="h-full w-full">
                  <SafeImage
                    src={SOLAR_ABOUT_DATA.heroImage}
                    alt="Viya Solar Solution monocrystalline photovoltaic installation at sunrise"
                    loading="eager"
                    fallbackLabel="Viya Solar Solution Installation"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </ParallaxFrame>
              </ImageMaskReveal>
            </div>
          </div>
        </div>
      </section>

      <section id="core-values" className="viya-surface py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
        className="border-y viya-border viya-surface-secondary py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
            <DirectionalReveal direction="left" className="h-full">
              <article className="viya-card group flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="p-3 pb-0">
                  <ImageMaskReveal className="aspect-[4/3] w-full rounded-[12px] border viya-border">
                    <SafeImage
                      src={SOLAR_ABOUT_DATA.visionImage}
                      alt="Expansive utility-scale solar farm at golden hour representing Viya Solar vision"
                      fallbackLabel="Our Vision"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    />
                  </ImageMaskReveal>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tech text-xs font-semibold viya-primary-text">01.</span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border viya-border bg-slate-50 text-[#0369A1] transition-colors duration-200 group-hover:border-sky-500/40 dark:bg-[#0B1929] dark:text-sky-300">
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight viya-heading sm:text-3xl">
                    {SOLAR_ABOUT_DATA.visionHeading}
                  </h2>
                  <p className="mt-4 text-base leading-[1.7] viya-body">
                    {SOLAR_ABOUT_DATA.visionBody}
                  </p>
                </div>
              </article>
            </DirectionalReveal>

            <DirectionalReveal direction="right" className="h-full">
              <article className="viya-card group flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="p-3 pb-0">
                  <ImageMaskReveal delay={0.08} className="aspect-[4/3] w-full rounded-[12px] border viya-border">
                    <SafeImage
                      src={SOLAR_ABOUT_DATA.missionImage}
                      alt="Solar project engineers inspecting commercial rooftop panels representing Viya Solar mission"
                      fallbackLabel="Our Mission"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    />
                  </ImageMaskReveal>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tech text-xs font-semibold viya-primary-text">02.</span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border viya-border bg-slate-50 text-[#0369A1] transition-colors duration-200 group-hover:border-sky-500/40 dark:bg-[#0B1929] dark:text-sky-300">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight viya-heading sm:text-3xl">
                    {SOLAR_ABOUT_DATA.missionHeading}
                  </h2>
                  <p className="mt-4 text-base leading-[1.7] viya-body">
                    {SOLAR_ABOUT_DATA.missionBody}
                  </p>
                </div>
              </article>
            </DirectionalReveal>
          </div>
        </div>
      </section>

      <section id="capabilities" className="viya-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ClipReveal className="max-w-3xl">
            <p className="text-sm font-semibold viya-primary-text">
              {SOLAR_ABOUT_DATA.capabilitiesEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight viya-heading sm:text-4xl">
              {SOLAR_ABOUT_DATA.capabilitiesHeading}
            </h2>
          </ClipReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SOLAR_ABOUT_DATA.capabilities.map((cap, idx) => {
              const IconComp = CAPABILITY_ICONS[cap.id] || Settings;
              return (
                <DirectionalReveal key={cap.id} direction="scale" delay={idx * 0.06} className="h-full">
                  <article className="viya-card group flex h-full flex-col overflow-hidden rounded-2xl">
                    <div className="p-2.5 pb-0">
                      <ImageMaskReveal
                        delay={idx * 0.05}
                        className="h-32 sm:h-36 w-full rounded-[10px] border viya-border"
                      >
                        <SafeImage
                          src={cap.image}
                          alt={cap.imageAlt}
                          fallbackLabel={cap.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                        />
                      </ImageMaskReveal>
                    </div>
                    <div className="flex flex-1 flex-col p-6 pt-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-tech text-xs font-semibold viya-primary-text">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border viya-border bg-slate-50 text-[#0369A1] transition-colors duration-200 group-hover:border-sky-500/50 dark:bg-[#0B1929] dark:text-sky-300">
                          <IconComp className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold tracking-tight viya-heading">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed viya-body sm:text-[15px]">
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
