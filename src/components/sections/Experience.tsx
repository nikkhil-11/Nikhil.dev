import { PencilLine } from 'lucide-react';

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
          Still scaffolding: every role, school and certificate below is a blank for you
          to fill — nothing has been invented on your behalf. The one real value is your
          start date, counted from <code className="font-mono text-[0.92em] text-violet">CAREER_START</code>.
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
                    <Fillable value={e.org} />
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

        <p className="mt-[clamp(24px,3vw,34px)] flex items-center gap-2.5 rounded-[14px]
                      border border-dashed border-violet/40 bg-violet/5 px-[18px] py-3.5
                      text-[0.86rem] text-muted">
          <PencilLine className="h-4 w-4 shrink-0 text-violet" strokeWidth={1.8} />
          <span>
            Every <span className="placeholder-token">[bracketed]</span> value lives in one
            place — <code className="font-mono text-[0.9em] text-violet">src/data/experience.ts</code>
            {' '}— so filling this in is a single edit, not a hunt through markup.
          </span>
        </p>
      </div>
    </section>
  );
}
