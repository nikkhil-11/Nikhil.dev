import type { ReactElement } from 'react';

import { cn } from '@/lib/utils';
import type { Project } from '@/types';

const WASH: Record<Project['art'], string> = {
  a: '[background:radial-gradient(ellipse_at_20%_0%,rgba(120,101,255,0.3),transparent_62%)]',
  b: '[background:radial-gradient(ellipse_at_80%_10%,rgba(184,255,69,0.17),transparent_60%)]',
  c: '[background:radial-gradient(ellipse_at_50%_100%,rgba(120,101,255,0.26),transparent_62%)]',
  d: '[background:radial-gradient(ellipse_at_50%_50%,rgba(184,255,69,0.14),rgba(120,101,255,0.2)_48%,transparent_72%)]',
  e: '[background:radial-gradient(ellipse_at_0%_100%,rgba(184,255,69,0.15),transparent_58%)]',
};

function Shop() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="flex gap-2">
        <span className="h-[7px] w-16 rounded bg-white/15" />
        <span className="h-[7px] w-9 rounded bg-white/15" />
        <span className="h-[7px] w-6 rounded bg-accent/75" />
      </div>
      <div className="grid max-h-[172px] flex-1 grid-cols-6 gap-2 self-center">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={cn(
            'rounded-md border border-line-soft',
            i === 1
              ? 'bg-gradient-to-b from-accent/30 to-accent/5'
              : 'bg-gradient-to-b from-white/[0.12] to-white/[0.03]',
          )} />
        ))}
      </div>
      <div className="h-[9px] overflow-hidden rounded bg-white/[0.08]">
        <span className="block h-full w-[62%] bg-accent/80" />
      </div>
    </div>
  );
}

function Dash() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 3 }, (_, i) => (
          <span key={i} className={cn(
            'h-[26px] rounded-md border',
            i === 0 ? 'border-accent/30 bg-accent/[0.14]' : 'border-line-soft bg-white/[0.07]',
          )} />
        ))}
      </div>
      <svg viewBox="0 0 120 46" preserveAspectRatio="none"
           className="max-h-[148px] min-h-0 w-full flex-1 self-center overflow-visible">
        <path d="M0 40 L15 30 L30 34 L45 20 L60 25 L75 12 L90 17 L105 6 L120 10 L120 46 L0 46 Z"
              fill="rgba(184,255,69,0.13)" />
        <path d="M0 40 L15 30 L30 34 L45 20 L60 25 L75 12 L90 17 L105 6 L120 10"
              fill="none" stroke="#B8FF45" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

function Chat() {
  return (
    <div className="flex h-full flex-col justify-end gap-2">
      <span className="h-[13px] w-[44%] rounded-md bg-white/10" />
      <span className="h-[13px] w-[56%] self-end rounded-md bg-accent/25" />
      <span className="h-[13px] w-[30%] rounded-md bg-white/10" />
      <span className="h-5 w-[66%] self-end rounded-md bg-accent/25" />
      <div className="flex gap-1 pt-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[5px] w-[5px] rounded-full bg-accent opacity-50" />
        ))}
      </div>
    </div>
  );
}

function Prism() {
  return (
    <div className="relative grid h-full place-content-center overflow-hidden">
      <span className="aspect-square w-[clamp(56px,13vw,96px)] rotate-45 animate-[spin360_18s_linear_infinite]
                       rounded-xl border border-accent/50
                       [background:conic-gradient(from_45deg,rgba(184,255,69,0.26),rgba(120,101,255,0.3),rgba(184,255,69,0.26))]" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[12, -14, 166, -168].map((deg) => (
          <span key={deg}
                className="absolute left-1/2 top-1/2 h-px w-[46%] origin-left
                           bg-gradient-to-r from-accent/50 to-transparent"
                style={{ transform: `rotate(${deg}deg)` }} />
        ))}
      </span>
    </div>
  );
}

function Kit() {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="flex gap-[7px]">
        <span className="h-[17px] flex-1 rounded-full border border-line-soft bg-white/[0.07]" />
        <span className="h-[17px] flex-1 rounded-full border border-line-soft bg-white/[0.07]" />
      </div>
      <div className="flex gap-[7px]">
        <span className="h-[17px] flex-1 rounded-full border border-accent/40 bg-accent/20" />
      </div>
      <div className="flex gap-[7px]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[17px] flex-1 rounded-full border border-line-soft bg-white/[0.07]" />
        ))}
      </div>
      <div className="grid max-h-[120px] min-h-0 flex-1 grid-cols-4 gap-[7px]">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} className="rounded-md border border-line-soft bg-white/[0.05]" />
        ))}
      </div>
    </div>
  );
}

const BODIES: Record<Project['art'], () => ReactElement> = {
  a: Shop, b: Dash, c: Chat, d: Prism, e: Kit,
};

/**
 * A distinct abstract preview per project, drawn in CSS so there are no
 * stock images pretending to be real screenshots. Swap the whole block for
 * next/image once you have captures of your own.
 */
export function ProjectArt({ project, wide }: { project: Project; wide?: boolean }) {
  const Body = BODIES[project.art];

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden border-b border-line-soft bg-surface',
        wide ? 'aspect-[21/9] max-h-[318px] max-md:aspect-[16/10] max-md:max-h-[240px]'
             : 'aspect-[16/10] max-h-[286px]',
        WASH[project.art],
      )}
    >
      <span className="absolute inset-0
                       [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]
                       [background-size:26px_26px]" />

      <div className="relative flex items-center gap-1.5 border-b border-line-soft
                      bg-bg/50 px-3.5 py-[11px]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[7px] w-[7px] rounded-full bg-white/[0.17]" />
        ))}
        <span className="mono-label ml-2 text-[0.56rem] text-muted opacity-80">
          {project.slug}
        </span>
      </div>

      <div className="relative h-[calc(100%-36px)] px-5 py-[18px] transition-transform
                      duration-700 ease-smooth group-hover:scale-[1.045]">
        <Body />
      </div>

      {project.placeholder ? (
        <span className="mono-label absolute bottom-[11px] right-3 rounded-full border
                         border-dashed border-white/[0.18] bg-bg/60 px-2.5 py-1
                         text-[0.54rem] text-muted">
          Placeholder preview
        </span>
      ) : null}
    </div>
  );
}
