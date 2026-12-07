'use client';

import Link from 'next/link';
import { ArrowRight, ExternalLink as ExternalIcon, Github } from 'lucide-react';

import { ProjectArt } from '@/components/ui/ProjectArt';
import { TagRow } from '@/components/ui/Tag';
import { toast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

const linkClass =
  'inline-flex items-center gap-[7px] text-[0.84rem] text-muted ' +
  'transition-[color,gap] duration-300 ease-smooth hover:gap-2.5 hover:text-accent';

function MaybeLink({
  href, kind, children,
}: { href: string; kind: string; children: React.ReactNode }) {
  if (href) {
    return (
      <a className={linkClass} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={linkClass}
      onClick={() =>
        toast({
          title: 'Link not set',
          body: `Add the ${kind} to this project in src/data/projects.ts.`,
        })
      }
    >
      {children}
    </button>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className={cn(
        'group col-span-12 flex flex-col overflow-hidden rounded-[20px] border border-line',
        'bg-card transition-[border-color,transform] duration-500 ease-smooth',
        'hover:-translate-y-[5px] hover:border-accent/40',
        project.wide ? 'md:col-span-12' : 'md:col-span-6',
      )}
    >
      <ProjectArt project={project} wide={project.wide} />

      <div className="flex flex-1 flex-col gap-3.5 p-[clamp(20px,2.6vw,30px)]">
        <div className="flex flex-col gap-2.5">
          <p className="mono-label flex gap-2 text-accent">
            {project.categoryLabel}
            <span className="opacity-40">/</span>
            {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className="text-[clamp(1.42rem,3.2vw,2.3rem)] tracking-[-0.04em]
                         transition-transform duration-500 ease-smooth
                         group-hover:translate-x-[5px]">
            {project.title}
          </h3>
        </div>

        <p className="max-w-[58ch] text-[0.95rem] text-muted">{project.summary}</p>

        <TagRow items={project.stack.slice(0, 5)} />

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t
                        border-line-soft pt-4">
          <MaybeLink href={project.demoUrl} kind="live demo URL">
            <ExternalIcon className="h-3.5 w-3.5" />
            Live Demo
          </MaybeLink>

          <MaybeLink href={project.repoUrl} kind="GitHub URL">
            <Github className="h-3.5 w-3.5" />
            GitHub
          </MaybeLink>

          {project.hasCaseStudy ? (
            <Link
              href={`/projects/${project.slug}`}
              data-cursor="Read"
              className={cn(linkClass, 'font-medium text-ink sm:ml-auto')}
            >
              View Case Study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
