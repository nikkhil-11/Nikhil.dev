'use client';

import { useEffect, useRef, useState } from 'react';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { processPhases } from '@/data/process';
import { clamp, cn } from '@/lib/utils';

export function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const [fill, setFill] = useState(0);
  const [live, setLive] = useState(-1);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const list = listRef.current;
      if (!list) return;

      const rect = list.getBoundingClientRect();
      const vh = window.innerHeight;
      setFill(clamp((vh * 0.72 - rect.top) / (rect.height || 1), 0, 1));

      const mid = vh * 0.5;
      const items = Array.from(list.querySelectorAll('li'));
      const idx = items.findIndex((li) => {
        const r = li.getBoundingClientRect();
        return r.top < mid && r.bottom > mid * 0.45;
      });
      setLive(idx);
    };

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="process" className="relative z-[1] border-t border-line-soft
                                     py-[clamp(86px,13vh,160px)]">
      <span aria-hidden="true" className="rail-label mono-label max-xl:hidden">
        05 — Method
      </span>

      <div className="shell">
        <SectionHeading eyebrow="Development Process" title="How I" accent="Build.">
          Five phases, in order, every time. The boring consistency is what makes the
          interesting parts possible.
        </SectionHeading>

        <ol ref={listRef} className="relative m-0 list-none p-0
                                     [--spine:34px] sm:[--spine:56px]">
          <span aria-hidden="true"
                className="absolute bottom-3 top-3 w-px overflow-hidden bg-line"
                style={{ left: 'calc(var(--spine) / 2)' }}>
            <span
              className="absolute inset-0 origin-top bg-gradient-to-b from-accent to-violet
                         shadow-[0_0_10px_rgba(184,255,69,0.5)]"
              style={{ transform: `scaleY(${fill.toFixed(4)})` }}
            />
          </span>

          {processPhases.map((p, i) => {
            const on = i === live;
            return (
              <li key={p.number}
                  className="relative grid gap-x-[clamp(14px,3vw,38px)] border-b
                             border-line-soft py-[clamp(22px,3.4vw,38px)] last:border-b-0
                             [grid-template-columns:var(--spine)_minmax(0,1fr)]">
                <span className={cn('mono-label pt-1.5 transition-colors duration-500',
                                    on ? 'text-accent' : 'text-muted')}>
                  {p.number}
                </span>

                <span aria-hidden="true"
                      className={cn(
                        'absolute -ml-[4.5px] h-[9px] w-[9px] rounded-full border bg-bg',
                        'transition-[background-color,border-color,box-shadow,transform]',
                        'duration-500 ease-smooth',
                        on
                          ? 'scale-125 border-accent bg-accent shadow-[0_0_0_4px_rgba(184,255,69,0.15)]'
                          : 'border-line',
                      )}
                      style={{ left: 'calc(var(--spine) / 2)', top: 'clamp(26px,3.6vw,44px)' }} />

                <div>
                  <h3 className={cn(
                    'mb-3 text-[clamp(1.6rem,4.4vw,3.1rem)] tracking-[-0.045em]',
                    'transition-[color,transform] duration-500 ease-smooth',
                    on ? 'translate-x-1 text-ink' : 'text-ink/40',
                  )}>
                    {p.title}
                  </h3>
                  <p className="mb-4 max-w-[60ch] text-[0.96rem] text-muted">{p.description}</p>
                  <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                    {p.tags.map((t) => (
                      <li key={t} className="mono-label rounded-full border border-line-soft
                                             px-[11px] py-1 text-[0.56rem] text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
