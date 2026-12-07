'use client';

import { useState } from 'react';

import { ProjectCard } from '@/components/ui/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { projectCategories, projects } from '@/data/projects';
import type { ProjectCategory } from '@/types';
import { cn } from '@/lib/utils';

type Filter = ProjectCategory | 'all';

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative z-[1] border-t border-line-soft
                                  py-[clamp(86px,13vh,160px)]">
      <span aria-hidden="true" className="rail-label mono-label max-xl:hidden">
        04 — Work
      </span>

      <div className="shell">
        <SectionHeading
          eyebrow="Selected Works"
          title="Turning Ideas Into"
          accent="Digital Reality."
        >
          Two live builds, each with a full case study behind it. Everything — copy,
          previews and links — lives in <code className="font-mono text-[0.85em] text-violet">
          src/data/projects.ts</code>, and the cards update themselves.
        </SectionHeading>

        <ScrollReveal>
          <div role="group" aria-label="Filter projects by category"
               className="mb-[clamp(26px,4vw,42px)] flex flex-wrap gap-2">
            {projectCategories.map((c) => {
              const on = filter === c.id;
              const count = c.id === 'all'
                ? projects.length
                : projects.filter((p) => p.category === c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(c.id)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-[17px] py-2.5',
                    'text-[0.83rem] transition-colors duration-300',
                    on
                      ? 'border-accent bg-accent font-semibold text-[#0A0C07]'
                      : 'border-line text-muted hover:border-white/25 hover:text-ink',
                  )}
                >
                  {c.label}
                  <span className="mono-label text-[0.6rem] opacity-70">
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {shown.length ? (
          <div className="grid grid-cols-12 gap-[clamp(14px,2vw,22px)]">
            {shown.map((p) => (
              <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} />
            ))}
          </div>
        ) : (
          <p className="mono-label py-10 text-center text-muted">
            No projects in that category yet.
          </p>
        )}
      </div>
    </section>
  );
}
