'use client';

import dynamic from 'next/dynamic';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Fillable } from '@/components/ui/Placeholder';
import { TextReveal } from '@/components/animations/TextReveal';
import { site } from '@/data/site';
import { skills } from '@/data/skills';

const OrbScene = dynamic(() => import('@/components/three/OrbScene'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="absolute inset-0 grid place-content-center
                 [background:radial-gradient(circle_at_50%_46%,rgba(120,101,255,0.2),transparent_62%)]"
    >
      <span className="mono-label text-[0.6rem] text-muted">Loading scene</span>
    </div>
  ),
});

const TAPE = [
  'Next.js', 'React', 'TypeScript', 'Node.js', 'Express',
  'MongoDB', 'PostgreSQL', 'Tailwind', 'REST APIs',
];

function rise(delay: number) {
  return { animation: `rise .85s cubic-bezier(.19,1,.22,1) ${delay}s both` };
}

export function Hero() {
  const chips = skills.filter((s) => s.featured).slice(0, 3);

  return (
    <section
      id="top"
      className="relative z-[1] flex min-h-[100svh] flex-col justify-center pt-[104px]
                 lg:pt-[118px]"
    >
      <span aria-hidden="true" className="rail-label mono-label max-xl:hidden">
        01 — Index
      </span>

      <div className="shell grid flex-1 items-center gap-[clamp(32px,5vw,72px)]
                      lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)]">
        {/* container-type lets the wordmark below size to this column, not the viewport. */}
        <div className="[container-type:inline-size]">
          <div style={rise(1.05)}
               className="mb-[22px] inline-flex items-center gap-2.5 rounded-full border
                          border-line bg-accent/[0.045] py-1.5 pl-2 pr-3.5">
            <span className="grid h-4 w-4 shrink-0 place-content-center">
              <span className="h-1.5 w-1.5 animate-pulse-ring rounded-full bg-accent" />
            </span>
            <span className="mono-label">{site.availableLabel}</span>
          </div>

          <p style={rise(1.15)} className="mono-label mb-3.5 text-accent">
            {site.role}
            <span className="mx-[0.6em] text-muted opacity-60">/</span>
            {site.stackLabel}
          </p>

          <h1
            aria-label={site.name}
            /* 24cqw, not vw: "NIKHIL" measures 4.06em wide, so it only clears this
               column when the type stays under ~24.6% of the column's own width. */
            className="mb-[clamp(20px,3vw,30px)] text-[clamp(3.4rem,24cqw,9.5rem)]
                       font-black leading-[0.84] tracking-[-0.055em]"
            style={{ fontStretch: '118%' }}
          >
            <TextReveal text="NIKHIL" delay={0.95} />
            <span className="ml-[0.1em] -mt-[0.04em] block text-transparent
                             [-webkit-text-stroke:1.4px_rgba(245,245,247,0.42)]">
              <TextReveal text="DEV" delay={1.28} />
            </span>
          </h1>

          <h2 style={rise(1.5)}
              className="mb-5 text-[clamp(1.32rem,3vw,2.3rem)] font-bold leading-[1.1]
                         tracking-[-0.025em]">
            <span className="block">{site.heroHeadline[0]}</span>
            <span className="block">
              {site.heroHeadline[1]?.replace(' Matter.', ' ')}
              <span className="text-accent">Matter.</span>
            </span>
          </h2>

          <p style={rise(1.62)} className="mb-[30px] max-w-[46ch] text-muted">
            {site.heroIntro}
          </p>

          <div style={rise(1.74)} className="mb-[38px] flex flex-wrap gap-3">
            <Button href="#work" variant="accent" cursorLabel="View"
                    icon={<ArrowRight className="h-[15px] w-[15px]" />}>
              Explore My Work
            </Button>
            <Button href="#contact" cursorLabel="Talk">Let&apos;s Talk</Button>
          </div>

          <dl style={rise(1.86)}
              className="grid grid-cols-2 gap-x-5 gap-y-4 border-t border-line-soft pt-6
                         sm:flex sm:flex-wrap sm:gap-x-[34px] sm:gap-y-3">
            {site.meta.map((m, i) => (
              <div key={m.label} className={i === 0 ? 'col-span-2 sm:col-auto' : undefined}>
                <dt className="mono-label mb-1.5 text-muted">{m.label}</dt>
                <dd className="text-[0.9rem] font-medium"><Fillable value={m.value} /></dd>
              </div>
            ))}
          </dl>
        </div>

        <div style={rise(1.3)} className="relative mx-auto w-full max-w-[560px]">
          <div className="relative aspect-square overflow-hidden rounded-[26px] border
                          border-line
                          [background:radial-gradient(circle_at_50%_46%,rgba(120,101,255,0.2),transparent_62%),linear-gradient(170deg,rgba(21,24,33,0.9),rgba(8,9,13,0.6))]">
            <OrbScene />

            <div aria-hidden="true"
                 className="absolute left-1/2 top-1/2 -ml-[38%] -mt-[38%] aspect-square w-[76%]
                            animate-spin-slow rounded-full border border-accent/[0.14]">
              <span className="absolute -top-[3px] left-1/2 -ml-[2.5px] h-[5px] w-[5px]
                               rounded-full bg-accent shadow-[0_0_10px_#B8FF45]" />
            </div>

            <div aria-hidden="true"
                 className="mono-label absolute inset-x-0 bottom-0 flex justify-between
                            border-t border-line-soft bg-gradient-to-b from-transparent
                            to-bg/55 px-4 py-3.5 text-[0.6rem] text-muted">
              <span>geo.icosphere</span>
              <span className="text-accent">react-three-fiber</span>
            </div>

            <p className="sr-only">
              Decorative rotating wireframe sphere that reacts to cursor movement.
            </p>
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-sm:hidden">
            {chips.map((s, i) => (
              <span
                key={s.name}
                className="mono-label absolute rounded-full border border-line bg-card/80
                           px-3 py-[7px] text-[0.62rem] backdrop-blur-md"
                style={{
                  top: ['8%', 'auto', '44%'][i],
                  bottom: ['auto', '20%', 'auto'][i],
                  right: ['-4%', 'auto', '-9%'][i],
                  left: ['auto', '-6%', 'auto'][i],
                }}
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-[clamp(34px,6vh,62px)] overflow-hidden border-y border-line-soft py-3.5
                   [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        style={rise(1.95)}
      >
        <div className="flex w-max animate-tape gap-[26px] font-mono text-[0.68rem]
                        uppercase tracking-[0.2em] text-muted">
          {[...TAPE, ...TAPE, ...TAPE].map((t, i) => (
            <span key={`${t}-${i}`}>
              {t}
              <span className="ml-[26px] text-accent opacity-70">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
