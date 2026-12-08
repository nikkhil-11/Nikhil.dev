import Image from 'next/image';

import portrait from '@/assets/portrait.jpg';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { Fillable } from '@/components/ui/Placeholder';
import { about } from '@/data/site';

export function About() {
  return (
    <section id="about" className="relative z-[1] border-t border-line-soft
                                   py-[clamp(86px,13vh,160px)]">
      <span aria-hidden="true" className="rail-label mono-label max-xl:hidden">
        02 — Profile
      </span>

      <div className="shell">
        <SectionHeading eyebrow="About" title="Beyond" accent="The Code.">
          I&apos;m Nikhil, a MERN stack developer who cares as much about how something
          feels to use as whether it ships. Below is how I think about the work.
        </SectionHeading>

        <div className="grid gap-[clamp(30px,5vw,78px)] lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)]">
          <aside className="flex flex-col gap-[26px] self-start lg:sticky lg:top-[104px]">
            <ScrollReveal>
              <figure className="group m-0 flex flex-col gap-3">
                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-[18px]
                             border border-line
                             [background:linear-gradient(165deg,rgba(21,24,33,0.95),rgba(16,18,24,0.5))]"
                >
                  <Image
                    src={portrait}
                    alt="Portrait of Nikhil"
                    fill
                    priority
                    placeholder="blur"
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover object-[50%_22%] transition-transform duration-700
                               ease-out group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0
                               [background:linear-gradient(180deg,transparent_45%,rgba(8,9,13,0.55))]"
                  />
                </div>
                <figcaption className="mono-label text-[0.58rem] text-muted opacity-65">
                  Nikhil — MERN Stack Developer
                </figcaption>
              </figure>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <dl className="m-0 flex flex-col border-t border-line-soft">
                {about.facts.map((f) => (
                  <div key={f.label}
                       className="flex items-baseline justify-between gap-3.5 border-b
                                  border-line-soft py-3.5">
                    <dt className="mono-label shrink-0 text-muted">{f.label}</dt>
                    <dd className="m-0 text-right text-[0.86rem] font-medium">
                      <Fillable value={f.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>
          </aside>

          <div>
            <ScrollReveal>
              <p className="mb-[clamp(38px,5vw,58px)] max-w-[40ch] font-display
                            text-[clamp(1.22rem,2.5vw,1.82rem)] font-semibold leading-[1.3]
                            tracking-[-0.02em]">
                {about.intro}
              </p>
            </ScrollReveal>

            <div className="mb-[clamp(38px,5vw,58px)] flex flex-col gap-px overflow-hidden
                            rounded-2xl bg-line-soft">
              {about.creeds.map((c, i) => (
                <ScrollReveal key={c.number} delay={i * 0.08}>
                  <article className="grid grid-cols-[auto_1fr] gap-x-[clamp(18px,3vw,30px)]
                                      gap-y-1 bg-bg p-[clamp(22px,3vw,32px)]
                                      transition-colors duration-500 hover:bg-surface">
                    <span className="mono-label row-span-2 pt-1 text-accent opacity-80">
                      {c.number}
                    </span>
                    <h3 className="mb-2.5 text-[1.02rem] font-bold tracking-[-0.015em]">
                      {c.title}
                    </h3>
                    <p className="max-w-[58ch] text-[0.94rem] text-muted">{c.body}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <div className="rounded-[18px] border border-line p-[clamp(22px,3vw,32px)]
                              [background:linear-gradient(150deg,rgba(21,24,33,0.8),rgba(8,9,13,0.3))]">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2.5">
                  <p className="mono-label flex items-center gap-[11px] text-accent">
                    <span aria-hidden="true" className="h-px w-[26px] bg-accent opacity-70" />
                    Currently Exploring
                  </p>
                  <span className="mono-label inline-flex items-center gap-[7px] text-muted">
                    <span className="h-[5px] w-[5px] animate-pulse-ring rounded-full bg-accent" />
                    In progress
                  </span>
                </div>

                <ul className="m-0 flex list-none flex-col p-0">
                  {about.exploring.map((e, i) => (
                    <li key={e.n}
                        className={`grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1.5
                                    border-line-soft py-3 sm:grid-cols-[auto_auto_1fr]
                                    ${i === 0 ? 'pt-0' : 'border-t'}`}>
                      <span className="mono-label text-accent opacity-70">{e.n}</span>
                      <b className="text-[0.95rem] font-semibold sm:whitespace-nowrap">
                        {e.title}
                      </b>
                      <span className="col-start-2 text-[0.9rem] text-muted sm:col-start-3">
                        {e.note}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mono-label mt-[18px] text-[0.58rem] text-muted opacity-60">
                  Editable list — swap these for whatever you&apos;re learning this month.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
