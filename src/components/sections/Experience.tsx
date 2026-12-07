import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { Fillable } from '@/components/ui/Placeholder';
import { TagRow } from '@/components/ui/Tag';
import { timeline } from '@/data/experience';
import { cn } from '@/lib/utils';
import type { TimelineKind } from '@/types';

const KIND_LABEL: Record<TimelineKind, string> = {
  experience: 'Experience',
  education: 'Education',
  certification: 'Certification',
  milestone: 'Milestone',
};

export function Experience() {
  return (
    <section id="experience" className="relative z-[1] border-t border-line-soft
                                        py-[clamp(86px,13vh,160px)]">
      <span aria-hidden="true" className="rail-label mono-label max-xl:hidden">
        06 — Journey
      </span>

      <div className="shell">
        <SectionHeading eyebrow="Experience & Journey" title="The" accent="Timeline.">
          A BCA, then one employer from my first day in the industry to now. Short, and
          all of it real — the tenure counts itself forward from{' '}
          <code className="font-mono text-[0.92em] text-violet">CAREER_START</code>, so the
          number below is never a stale one I forgot to update.
        </SectionHeading>

        <div className="grid grid-cols-12 gap-[clamp(14px,2vw,22px)]">
          {timeline.map((e, i) => {
            const soft = e.kind === 'education' || e.kind === 'certification';
            return (
              <ScrollReveal
                key={e.id}
                delay={(i % 2) * 0.06}
                className={cn('col-span-12', !e.wide && 'md:col-span-6')}
              >
                <article className="flex h-full flex-col gap-3 rounded-[18px] border
                                    border-line p-[clamp(20px,2.6vw,30px)]
                                    transition-[border-color,transform] duration-500 ease-smooth
                                    hover:-translate-y-1 hover:border-violet/45
                                    [background:linear-gradient(155deg,rgba(21,24,33,0.9),rgba(16,18,24,0.4))]">
                  <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2">
                    <span className={cn(
                      'mono-label inline-flex items-center gap-[7px] rounded-full border',
                      'border-line-soft px-3 py-1.5',
                      soft ? 'bg-violet/[0.09] text-violet' : 'bg-accent/[0.06] text-accent',
                    )}>
                      {KIND_LABEL[e.kind]}
                    </span>
                    <span className="mono-label tabular-nums text-muted">
                      <Fillable value={e.when} />
                    </span>
                  </div>

                  <h3 className="text-[clamp(1.25rem,2.6vw,1.72rem)] tracking-[-0.03em]">
                    <Fillable value={e.role} />
                  </h3>

                  <p className="flex flex-wrap items-center gap-2 text-[0.9rem] text-muted">
                    {e.url ? (
                      <a
                        className="underline decoration-line-soft decoration-1 underline-offset-[5px]
                                   transition-colors hover:text-accent hover:decoration-accent/60"
                        href={e.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {e.org}
                      </a>
                    ) : (
                      <Fillable value={e.org} />
                    )}
                    {e.meta ? (
                      <>
                        <span aria-hidden="true" className="opacity-50">·</span>
                        <Fillable value={e.meta} />
                      </>
                    ) : null}
                  </p>

                  <p className="max-w-[58ch] text-[0.94rem] text-muted">{e.description}</p>

                  {e.stack ? <TagRow items={e.stack} className="mt-0.5" /> : null}
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
