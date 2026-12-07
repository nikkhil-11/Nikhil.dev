import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ImageIcon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { PlaceholderBadge } from '@/components/ui/Placeholder';
import { PageTransition } from '@/components/animations/PageTransition';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { getProject, projects, caseStudySlugs } from '@/data/projects';
import type { CaseStep } from '@/types';

/** Next 16 hands route params to the page as a promise. */
interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Case study not found' };

  return {
    title: `${project.title} — ${project.categoryLabel}`,
    description: project.tagline,
    openGraph: { title: project.title, description: project.tagline, type: 'article' },
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

function Block({
  number, heading, children,
}: { number: string; heading: string; children: React.ReactNode }) {
  return (
    <ScrollReveal
      as="section"
      className="mt-[clamp(32px,4.5vw,54px)] grid gap-[clamp(16px,3vw,44px)]
                 border-t border-line-soft pt-[clamp(32px,4.5vw,54px)]
                 md:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)]"
    >
      <h2 className="text-[clamp(1.2rem,2.4vw,1.65rem)] tracking-[-0.03em]">
        <span className="mono-label mb-2.5 block text-[0.6rem] font-medium
                         tracking-[0.18em] text-accent">
          {number}
        </span>
        {heading}
      </h2>
      <div>{children}</div>
    </ScrollReveal>
  );
}

function Paras({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((p, i) => (
        <p key={i} className="mb-3.5 max-w-[66ch] text-muted last:mb-0">{p}</p>
      ))}
    </>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {items.map((f) => (
        <li key={f} className="relative pl-5 text-muted">
          <span aria-hidden="true"
                className="absolute left-0.5 top-[0.62em] h-1.5 w-1.5 rounded-full
                           bg-accent opacity-75" />
          {f}
        </li>
      ))}
    </ul>
  );
}

function Steps({ items }: { items: readonly CaseStep[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {items.map((s) => (
        <li key={s.title} className="relative pl-5 text-muted">
          <span aria-hidden="true"
                className="absolute left-0.5 top-[0.62em] h-1.5 w-1.5 rounded-full
                           bg-accent opacity-75" />
          <b className="font-semibold text-ink">{s.title}</b> — {s.detail}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.caseStudy) notFound();

  const study = project.caseStudy;
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  /**
   * Sections are numbered by position, not hardcoded, and a section with
   * nothing honest to say is dropped rather than filled. Challenges, results
   * and screenshots only exist once the work has actually been recorded.
   */
  const blocks = ([
    { heading: 'Project overview', content: <Paras items={study.overview} /> },
    { heading: 'Problem statement', content: <Paras items={study.problem} /> },
    { heading: 'Proposed solution', content: <Paras items={study.solution} /> },
    {
      heading: 'Technology stack',
      content: (
        <div className="flex flex-wrap gap-[7px]">
          {project.stack.map((s) => (
            <span key={s}
                  className="mono-label rounded-full border border-line bg-card
                             px-3.5 py-[7px] text-[0.6rem] text-muted">
              {s}
            </span>
          ))}
        </div>
      ),
    },
    { heading: 'Development process', content: <Steps items={study.process} /> },
    { heading: 'Key features', content: <Bullets items={study.features} /> },
    study.screenshots > 0 && {
      heading: 'Screenshots',
      content: (
        <>
          <div className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
            {Array.from({ length: study.screenshots }, (_, i) => (
              <div key={i}
                   className="grid aspect-[16/10] place-content-center justify-items-center
                              gap-2 rounded-[14px] border border-dashed border-white/[0.17]
                              text-muted
                              [background:linear-gradient(160deg,rgba(21,24,33,0.9),rgba(16,18,24,0.4))]">
                <ImageIcon className="h-6 w-6 opacity-50" strokeWidth={1.6} />
                <span className="mono-label text-[0.56rem]">Screenshot {i + 1}</span>
              </div>
            ))}
          </div>
          <p className="mt-3.5 text-muted">
            Drop real captures in here — swap the placeholders for{' '}
            <code className="font-mono text-[0.9em] text-violet">next/image</code> and the
            grid takes any aspect ratio.
          </p>
        </>
      ),
    },
    study.challenges.length > 0 && {
      heading: 'Challenges & solutions',
      content: <Steps items={study.challenges} />,
    },
    study.results.length > 0 && {
      heading: 'Results',
      content: <Paras items={study.results} />,
    },
    {
      heading: 'Live project & source',
      content: (
        <div className="flex flex-wrap gap-3">
          {project.demoUrl ? (
            <Button href={project.demoUrl} variant="accent" external>Live Project</Button>
          ) : (
            <span className="mono-label inline-flex items-center gap-2.5 rounded-full
                             border border-dashed border-line px-[18px] py-3.5
                             text-[0.6rem] text-muted">
              Live URL not set
            </span>
          )}
          {project.repoUrl ? (
            <Button href={project.repoUrl} external>Source Code</Button>
          ) : (
            <span className="mono-label inline-flex items-center gap-2.5 rounded-full
                             border border-dashed border-line px-[18px] py-3.5
                             text-[0.6rem] text-muted">
              Repository URL not set
            </span>
          )}
        </div>
      ),
    },
  ] as const).filter(Boolean) as { heading: string; content: React.ReactNode }[];

  return (
    <PageTransition>
      <article className="shell relative z-[1] pb-[clamp(60px,10vw,120px)]
                          pt-[clamp(110px,14vw,170px)]">
        <Link
          href="/#work"
          className="mono-label mb-[clamp(30px,4vw,44px)] inline-flex items-center gap-2
                     text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All work
        </Link>

        {project.placeholder ? (
          <div className="mb-[clamp(30px,4vw,44px)]">
            <PlaceholderBadge>
              Placeholder case study — structure ready for your real project
            </PlaceholderBadge>
          </div>
        ) : null}

        <header className="mb-[clamp(40px,6vw,70px)]">
          <p className="mono-label mb-5 text-accent">{project.categoryLabel}</p>
          <h1 className="mb-5 text-[clamp(2.3rem,8vw,5.4rem)] tracking-[-0.05em]">
            {project.title}
          </h1>
          <p className="mb-7 max-w-[52ch] text-[clamp(1rem,1.9vw,1.24rem)] text-muted">
            {project.tagline}
          </p>

          <dl className="grid gap-px overflow-hidden rounded-2xl border border-line-soft
                         bg-line-soft [grid-template-columns:repeat(auto-fit,minmax(140px,1fr))]">
            {Object.entries(project.facts).map(([k, v]) => (
              <div key={k} className="bg-card px-[18px] py-4">
                <dt className="mono-label mb-1.5 text-[0.58rem] text-muted">{k}</dt>
                <dd className="m-0 text-[0.92rem] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        {blocks.map((b, i) => (
          <Block key={b.heading} number={String(i + 1).padStart(2, '0')} heading={b.heading}>
            {b.content}
          </Block>
        ))}

        <nav aria-label="More work"
             className="mt-[clamp(48px,7vw,86px)] border-t border-line-soft pt-[clamp(28px,4vw,44px)]">
          <p className="mono-label mb-3.5 text-muted">Next project</p>
          <Link href={`/projects/${next.slug}`}
                className="group flex flex-wrap items-center justify-between gap-4">
            <span className="font-display text-[clamp(1.8rem,5vw,3.2rem)] font-extrabold
                             tracking-[-0.045em] transition-transform duration-500
                             ease-smooth group-hover:translate-x-1.5">
              {next.title}
            </span>
            <ArrowRight className="h-6 w-6 text-accent transition-transform duration-500
                                   ease-smooth group-hover:translate-x-1.5" />
          </Link>
        </nav>
      </article>
    </PageTransition>
  );
}
