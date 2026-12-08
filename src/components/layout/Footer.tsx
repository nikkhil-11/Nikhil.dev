'use client';

import { ArrowUp } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { navigation } from '@/data/navigation';
import { site } from '@/data/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Footer() {
  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-[1] overflow-hidden border-t border-line
                       bg-gradient-to-b from-surface/40 to-bg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[2.2vw] overflow-hidden
                   [mask-image:linear-gradient(transparent,#000_90%)]"
      >
        <span className="block whitespace-nowrap text-center font-display text-[19vw]
                         font-black leading-[0.8] tracking-[-0.05em] text-transparent
                         [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]">
          {site.wordmark}
        </span>
      </div>

      <div className="shell relative z-[1] pb-6 pt-[clamp(48px,7vw,80px)]">
        <div className="grid gap-[clamp(26px,4vw,46px)] border-b border-line-soft
                        pb-[clamp(34px,5vw,54px)] sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="flex flex-col items-start gap-4">
            <a href="#top" className="group flex items-center gap-2.5"
               aria-label={`${site.name}, back to top`}>
              <span className="grid h-[30px] w-[30px] place-content-center rounded-[9px]
                               bg-accent font-display text-[0.95rem] font-black text-[#0A0C07]
                               transition-transform duration-500 ease-smooth
                               group-hover:-rotate-[8deg]">
                N
              </span>
              <span className="font-display text-[0.9rem] font-extrabold">
                NIKHIL<span className="text-accent">.</span>DEV
              </span>
            </a>
            <p className="text-[0.92rem] text-muted">
              Engineering digital experiences.
              <br />
              Building what&apos;s next.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col items-start gap-2.5">
            <p className="mono-label mb-1.5 text-muted opacity-70">Sections</p>
            {navigation.slice(1).map((n) => (
              <a key={n.id} href={n.href}
                 className="text-[0.9rem] text-muted transition-[color,transform] duration-300
                            ease-smooth hover:translate-x-[3px] hover:text-accent">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-2.5">
            <p className="mono-label mb-1.5 text-muted opacity-70">Elsewhere</p>
            <ExternalLink href={site.links.github} kind="GitHub URL">GitHub</ExternalLink>
            <ExternalLink href={site.links.linkedin} kind="LinkedIn URL">LinkedIn</ExternalLink>
            <a href={`mailto:${site.email}`}
               className="text-[0.9rem] text-muted transition-colors hover:text-accent">
              Email
            </a>
            <a href={`tel:${site.phone}`}
               className="text-[0.9rem] text-muted transition-colors hover:text-accent">
              Phone
            </a>
          </div>

          <div className="flex flex-col items-start gap-2.5">
            <p className="mono-label mb-1.5 text-muted opacity-70">Start something</p>
            <Button href="#contact" cursorLabel="Talk">Let&apos;s Talk</Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3
                        pt-5 text-muted">
          <p className="mono-label">© {year} {site.name}. All rights reserved.</p>
          <p className="mono-label opacity-55">
            Built with Next.js, TypeScript &amp; a lot of small decisions
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
            className="mono-label group inline-flex items-center gap-2 rounded-full border
                       border-line px-4 py-2.5 text-muted transition-colors
                       hover:border-accent hover:text-accent"
          >
            Back to top
            <ArrowUp className="h-[13px] w-[13px] transition-transform duration-500
                                ease-smooth group-hover:-translate-y-[3px]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
