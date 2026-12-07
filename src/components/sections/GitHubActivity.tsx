import { Github } from 'lucide-react';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { site } from '@/data/site';

const LANGUAGES = ['TypeScript', 'JavaScript', 'CSS', 'Other'];
const REPO_SLOTS = [
  { lang: 'TypeScript', dot: '#4F8CC9', note: 'Short description pulled from the repository, or written by hand if you would rather.' },
  { lang: 'JavaScript', dot: '#E3C04A', note: 'A second pinned project. Keep these to things you would happily have someone read.' },
  { lang: 'TypeScript', dot: '#4F8CC9', note: 'Library, CLI, or that one experiment that turned out better than expected.' },
  { lang: 'CSS',        dot: '#9B7BE8', note: "Leave a slot for whatever you're building right now." },
];

function Waiting() {
  return (
    <span className="mono-label inline-flex shrink-0 items-center gap-[7px] whitespace-nowrap
                     rounded-full border border-dashed border-white/[0.18] px-3 py-1.5
                     text-[0.56rem] text-muted">
      <span className="h-[5px] w-[5px] animate-pulse-ring rounded-full bg-violet" />
      Awaiting API
    </span>
  );
}

function PanelHead({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2.5">
      <div>
        <p className="mono-label text-accent">{label}</p>
        <p className="mt-1.5 text-[0.82rem] text-muted">{sub}</p>
      </div>
      <Waiting />
    </div>
  );
}

const panel =
  'col-span-12 flex flex-col gap-[18px] rounded-[18px] border border-line bg-card ' +
  'p-[clamp(20px,2.6vw,28px)]';

/**
 * Deliberately unpopulated. The section is wired for the GitHub REST API but
 * shows no contribution counts, stars or forks until real data is fetched —
 * inventing those numbers would be the one unforgivable thing on a dev portfolio.
 */
export function GitHubActivity() {
  return (
    <section id="code" className="relative z-[1] border-t border-line-soft
                                  py-[clamp(86px,13vh,160px)]">
      <span aria-hidden="true" className="rail-label mono-label max-xl:hidden">
        07 — Activity
      </span>

      <div className="shell">
        <SectionHeading eyebrow="Developer Activity" title="Code. Commit." accent="Create."
                        accentStyle="fill">
          Wired for the GitHub REST API but deliberately unpopulated — no invented
          commit counts, no fake stars. Set{' '}
          <code className="font-mono text-[0.85em] text-violet">NEXT_PUBLIC_GITHUB_USER</code>{' '}
          and fetch into these panels.
        </SectionHeading>

        <div className="grid grid-cols-12 gap-[clamp(14px,2vw,20px)]">
          <ScrollReveal className={panel}>
            <PanelHead label="Contribution graph" sub="One cell per day, last 12 months" />
            <div aria-hidden="true"
                 className="grid grid-flow-col grid-rows-7 gap-[3px] overflow-x-auto pb-1">
              {Array.from({ length: 53 * 7 }, (_, i) => (
                <span key={i}
                      className="h-[11px] w-[11px] rounded-[2.5px] border border-white/[0.035]
                                 bg-white/[0.045]" />
              ))}
            </div>
            <p className="sr-only">Contribution heatmap placeholder. No data is loaded.</p>

            <div className="flex flex-wrap items-center gap-1.5 text-muted">
              <span className="mono-label">Less</span>
              {['bg-white/[0.045]', 'bg-accent/20', 'bg-accent/40', 'bg-accent/70', 'bg-accent']
                .map((c) => (
                  <span key={c} className={`h-[11px] w-[11px] rounded-[2.5px] border
                                            border-white/5 ${c}`} />
                ))}
              <span className="mono-label">More</span>
              <ExternalLink href={site.links.github} kind="GitHub URL"
                            className="font-mono text-[0.62rem] tracking-[0.06em] sm:ml-auto">
                <Github className="h-3.5 w-3.5" />
                github.com/
                <span className="placeholder-token">
                  {site.githubUser || '[username]'}
                </span>
              </ExternalLink>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.06} className={`${panel} md:col-span-6`}>
            <PanelHead label="Language mix" sub="Computed from repository metadata" />
            <div className="flex flex-col gap-3.5">
              {LANGUAGES.map((l) => (
                <div key={l}
                     className="grid grid-cols-[5.6rem_1fr_2rem] items-center gap-3
                                text-[0.8rem] sm:grid-cols-[7.2rem_1fr_2.4rem] sm:text-[0.85rem]">
                  <span>{l}</span>
                  <span className="h-1.5 overflow-hidden rounded bg-white/[0.06]">
                    <span className="block h-full w-0 bg-gradient-to-r from-violet to-accent" />
                  </span>
                  <span className="mono-label text-right tabular-nums text-muted">—</span>
                </div>
              ))}
            </div>
            <p className="mono-label text-[0.58rem] text-muted opacity-60">
              Bars stay empty until real repository data is fetched.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className={`${panel} md:col-span-6`}>
            <p className="mono-label text-accent">Technology highlights</p>
            <ul className="m-0 flex list-none flex-col p-0">
              {[
                ['Typed end to end', 'Shared types between client and server, so a schema change breaks the build instead of production.'],
                ['Readable history', 'Conventional commits and small pull requests — the diff should be reviewable in one sitting.'],
                ['Automated checks', 'Lint, typecheck and tests in CI before anything reaches a deploy preview.'],
              ].map(([title, note], i) => (
                <li key={title}
                    className={`flex flex-col gap-1.5 border-line-soft py-3.5
                                ${i === 0 ? 'pt-0' : 'border-t'}`}>
                  <b className="text-[0.93rem] font-semibold">{title}</b>
                  <span className="text-[0.87rem] text-muted">{note}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.18} className={panel}>
            <PanelHead label="Featured repositories" sub="Pin up to four from your profile" />
            <ul className="m-0 grid list-none gap-px overflow-hidden rounded-[14px]
                           bg-line-soft p-0 [grid-template-columns:repeat(auto-fit,minmax(230px,1fr))]">
              {REPO_SLOTS.map((r, i) => (
                <li key={i} className="flex flex-col gap-2.5 bg-bg p-[18px]
                                       transition-colors duration-500 hover:bg-surface">
                  <span className="font-mono text-[0.72rem] tracking-[0.06em] text-violet">
                    [repo-name]
                  </span>
                  <p className="flex-1 text-[0.86rem] text-muted">{r.note}</p>
                  <span className="mono-label flex flex-wrap items-center gap-[7px]
                                   text-[0.56rem] text-muted">
                    <span className="h-[7px] w-[7px] shrink-0 rounded-full"
                          style={{ background: r.dot }} />
                    {r.lang}
                    <span className="opacity-40">·</span>Stars —
                    <span className="opacity-40">·</span>Forks —
                  </span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
