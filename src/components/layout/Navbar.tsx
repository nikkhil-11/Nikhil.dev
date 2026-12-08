'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { desktopNav, navigation } from '@/data/navigation';
import { site } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/lib/utils';

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" onClick={onClick} aria-label={`${site.name}, home`}
       className="group mr-auto flex shrink-0 items-center gap-2.5">
      <span className="grid h-[30px] w-[30px] place-content-center rounded-[9px] bg-accent
                       font-display text-[0.95rem] font-black text-[#0A0C07]
                       transition-transform duration-500 ease-smooth
                       group-hover:-rotate-[8deg] group-hover:scale-105">
        N
      </span>
      <span className="font-display text-[0.9rem] font-extrabold tracking-[0.01em]">
        NIKHIL<span className="text-accent">.</span>DEV
      </span>
    </a>
  );
}

export function Navbar() {
  const ids = useMemo(() => navigation.map((n) => n.id), []);
  const active = useActiveSection(ids);
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, shown: false });
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const el = barRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth, shown: true });
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[140] animate-rise px-[var(--gutter)] pt-3.5"
        style={{ animationDelay: '0.95s' }}
      >
        <div
          className={cn(
            'mx-auto flex max-w-shell items-center gap-[18px] rounded-full border',
            'py-[9px] pl-3.5 pr-2.5 transition-[background-color,border-color,backdrop-filter]',
            'duration-500 ease-smooth',
            stuck
              ? 'border-line bg-surface/70 backdrop-blur-xl backdrop-saturate-150'
              : 'border-transparent',
          )}
        >
          <Wordmark />

          <nav ref={barRef} aria-label="Sections" className="relative hidden gap-0.5 lg:flex">
            <span
              aria-hidden="true"
              className="absolute top-0 h-full rounded-full bg-white/[0.07]
                         transition-[transform,width,opacity] duration-[450ms] ease-smooth"
              style={{
                transform: `translateX(${pill.left}px)`,
                width: pill.width,
                opacity: pill.shown ? 1 : 0,
              }}
            />
            {desktopNav.map((item) => (
              <a
                key={item.id}
                data-id={item.id}
                href={item.href}
                aria-current={active === item.id ? 'true' : undefined}
                className={cn(
                  'relative z-10 rounded-full px-3.5 py-2 text-[0.84rem] transition-colors',
                  active === item.id ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Button href="#contact" variant="accent" size="sm" cursorLabel="Say hi">
              Contact
            </Button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-sheet"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-[38px] w-[38px] flex-col items-center justify-center gap-[5px]
                         rounded-full border border-line lg:hidden"
            >
              <span className={cn(
                'block h-[1.5px] w-[15px] rounded bg-ink transition-transform duration-300 ease-smooth',
                open && 'translate-y-[3.25px] rotate-45',
              )} />
              <span className={cn(
                'block h-[1.5px] w-[15px] rounded bg-ink transition-transform duration-300 ease-smooth',
                open && '-translate-y-[3.25px] -rotate-45',
              )} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-sheet"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-[135] flex flex-col justify-center gap-7
                       overflow-y-auto overscroll-contain bg-bg/95 px-[var(--gutter)]
                       pb-8 pt-20 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Sections" className="flex flex-col gap-0.5">
              {navigation.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06 + i * 0.04, ease: [0.19, 1, 0.22, 1] }}
                  className="flex items-baseline gap-4 border-b border-line-soft py-2.5
                             font-display text-[clamp(1.6rem,7vw,2.6rem)] font-extrabold
                             leading-[1.05] tracking-[-0.035em]"
                >
                  <span className="mono-label shrink-0 text-[0.62rem] text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-wrap justify-between gap-x-5 gap-y-2 text-muted">
              <span className="mono-label">
                {site.available ? site.availableLabel : 'Not currently available'}
              </span>
              <a className="mono-label text-accent" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
