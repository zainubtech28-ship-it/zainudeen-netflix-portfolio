import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Original, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />
        {project.motif === 'jewellery' && (
          <g transform="translate(216 36)" fill="none" stroke={a} strokeOpacity="0.88">
            <polygon points="74,8 128,54 74,162 20,54" strokeWidth="2.2" />
            <polygon points="74,26 108,54 74,132 40,54" strokeWidth="1" strokeOpacity="0.45" />
            <line x1="20" y1="54" x2="128" y2="54" strokeWidth="1.6" strokeOpacity="0.7" />
            <line x1="50" y1="8" x2="98" y2="8" strokeWidth="1.6" strokeOpacity="0.7" />
            <line x1="50" y1="8" x2="40" y2="54" strokeWidth="1.2" strokeOpacity="0.5" />
            <line x1="98" y1="8" x2="108" y2="54" strokeWidth="1.2" strokeOpacity="0.5" />
            <line x1="74" y1="8" x2="74" y2="162" strokeWidth="1" strokeOpacity="0.3" />
            <circle cx="132" cy="18" r="3" fill={a} fillOpacity="0.8" />
            <path d="M12 104 v14 M5 111 h14" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
          </g>
        )}
        {project.motif === 'birthday' && (
          <g transform="translate(198 46)" fill="none" stroke={a}>
            <rect x="0" y="22" width="154" height="106" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M4 28 L77 84 L150 28" strokeWidth="2" strokeOpacity="0.75" strokeLinejoin="round" />
            <path d="M4 122 L54 76 M150 122 L100 76" strokeWidth="1.2" strokeOpacity="0.35" />
            <circle cx="77" cy="22" r="18" fill={a} fillOpacity="0.18" strokeWidth="1.8" />
            <path d="M77 10 v24 M65 22 h24" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.85" />
            <circle cx="152" cy="18" r="4" fill={a} fillOpacity="0.85" />
            <circle cx="164" cy="40" r="2.5" fill={a} fillOpacity="0.6" />
            <path d="M18 148 h118" strokeWidth="1.6" strokeDasharray="10 8" strokeOpacity="0.45" />
          </g>
        )}
        {project.motif === 'inventory' && (
          <g transform="translate(196 42)" fill="none" stroke={a}>
            <rect x="0" y="102" width="28" height="60" rx="5" strokeWidth="1.8" strokeOpacity="0.55" />
            <rect x="38" y="68" width="28" height="94" rx="5" strokeWidth="1.8" strokeOpacity="0.75" fill={a} fillOpacity="0.12" />
            <rect x="76" y="34" width="28" height="128" rx="5" strokeWidth="1.8" strokeOpacity="0.9" fill={a} fillOpacity="0.22" />
            <rect x="114" y="12" width="28" height="150" rx="5" strokeWidth="1.8" strokeOpacity="0.7" />
            <path d="M-8 174 h166" strokeWidth="2" strokeOpacity="0.75" />
            <path d="M12 88 L52 54 L90 22 L128 0" strokeWidth="1.6" strokeOpacity="0.6" strokeDasharray="6 6" />
            <circle cx="14" cy="88" r="4" fill={a} fillOpacity="0.85" />
            <circle cx="90" cy="22" r="4" fill={a} fillOpacity="0.9" />
            <path d="M-6 188 h132" strokeWidth="1" strokeOpacity="0.3" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 24 32" className="h-[1.1em] w-auto" aria-hidden>
        <path d="M5 7 H19 L5 25 H19" fill="none" stroke="#e5132b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
