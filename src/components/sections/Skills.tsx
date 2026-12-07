'use client';

import { useMemo, useState } from 'react';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { skillCategories, skills, countByCategory } from '@/data/skills';
import type { Skill, SkillCategory } from '@/types';
import { cn } from '@/lib/utils';

type Filter = SkillCategory | 'all';

const CATEGORY_LABEL: Record<SkillCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database',
  tools: 'Tools & workflow',
};

export function Skills() {
  const [filter, setFilter] = useState<Filter>('all');
  const [hovered, setHovered] = useState<Skill | null>(null);
  const [pinned, setPinned] = useState<Skill | null>(null);

  const shown = hovered ?? pinned;

  const resting = useMemo(() => {
    if (filter === 'all') {
      return {
        eyebrow: 'Hover a technology',
        title: `${skills.length} technologies`,
        body: 'Across the front end, the server, the data layer, and the tooling that holds it together.',
      };
    }
    return {
      eyebrow: 'Layer',
      title: `${countByCategory(filter)} in ${CATEGORY_LABEL[filter]}`,
      body: 'Hover or tab through the highlighted technologies to read what each one does here.',
    };
  }, [filter]);

  return (
    <section id="expertise" className="relative z-[1] border-t border-line-soft
                                       py-[clamp(86px,13vh,160px)]">
      <span aria-hidden="true" className="rail-label mono-label max-xl:hidden">
        03 — Stack
      </span>

      <div className="shell">
        <SectionHeading eyebrow="Technical Expertise" title="The" accent="Toolkit.">
          Filter by layer, then hover or focus any technology to read what it does in
          this stack. An editable starting list — prune it to what you actually use.
        </SectionHeading>

        <div className="grid gap-[clamp(28px,4.5vw,64px)] lg:grid-cols-[minmax(0,0.58fr)_minmax(0,1fr)]">
          <div>
            <div role="tablist" aria-label="Skill categories"
                 className="mb-[26px] flex flex-col border-t border-line-soft">
              {skillCategories.map((c) => {
                const on = filter === c.id;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    type="button"
                    aria-selected={on}
                    onClick={() => { setFilter(c.id); setPinned(null); setHovered(null); }}
                    className={cn(
                      'relative flex w-full items-baseline justify-between gap-3.5 border-b',
                      'border-line-soft py-[15px] text-left transition-[color,padding]',
                      'duration-[350ms] ease-smooth',
                      on ? 'pl-3.5 text-ink' : 'pl-0.5 text-muted hover:pl-2.5 hover:text-ink',
                    )}
                  >
                    {on ? (
                      <span aria-hidden="true"
                            className="absolute left-0 top-1/2 -mt-[3px] h-1.5 w-1.5 rounded-full
                                       bg-accent shadow-[0_0_10px_#B8FF45]" />
                    ) : null}
                    <span className="font-display text-[clamp(1.05rem,2.1vw,1.42rem)]
                                     font-bold tracking-[-0.02em]">
                      {c.label}
                    </span>
                    <span className={cn('mono-label tabular-nums',
                                        on ? 'text-accent' : 'opacity-70')}>
                      {String(countByCategory(c.id)).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div aria-live="polite"
                 className="min-h-[188px] rounded-2xl border border-line p-[clamp(20px,3vw,26px)]
                            lg:sticky lg:top-[104px]
                            [background:linear-gradient(150deg,rgba(21,24,33,0.85),rgba(8,9,13,0.35))]">
              <p className="mono-label mb-2.5 text-accent">
                {shown ? CATEGORY_LABEL[shown.category] : resting.eyebrow}
              </p>
              <h3 className="mb-2.5 text-[clamp(1.3rem,2.6vw,1.75rem)] tracking-[-0.03em]">
                {shown ? shown.name : resting.title}
              </h3>
              <p className="max-w-[44ch] text-[0.93rem] text-muted">
                {shown ? shown.blurb : resting.body}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap content-start gap-2.5"
               onMouseLeave={() => setHovered(null)}>
            {skills.map((s) => {
              const dim = filter !== 'all' && s.category !== filter;
              return (
                <button
                  key={s.name}
                  type="button"
                  onMouseEnter={() => setHovered(s)}
                  onFocus={() => setHovered(s)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setPinned(s)}
                  className={cn(
                    'relative rounded-full border border-line bg-card text-ink',
                    'transition-[transform,border-color,color,opacity,filter] duration-300 ease-smooth',
                    'hover:-translate-y-[3px] hover:border-accent hover:text-accent',
                    'focus-visible:-translate-y-[3px] focus-visible:border-accent',
                    s.featured
                      ? 'px-[22px] py-3.5 font-display text-[1.02rem] font-bold tracking-[-0.015em] max-sm:px-[17px] max-sm:text-[0.92rem]'
                      : 'px-[18px] py-[11px] text-[0.88rem] max-sm:px-3.5 max-sm:text-[0.82rem]',
                    dim && 'opacity-[0.22] saturate-[0.3]',
                    pinned?.name === s.name && 'border-accent text-accent',
                  )}
                >
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
