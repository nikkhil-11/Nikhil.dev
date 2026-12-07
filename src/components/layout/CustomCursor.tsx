'use client';

import { useEffect, useRef, useState } from 'react';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { lerp } from '@/lib/utils';

const GROW_SELECTOR =
  'a,button,[role="tab"],input,textarea,[data-cursor],[data-grow]';

/**
 * A lagging ring, an instant dot, and an optional label read from
 * data-cursor. Never rendered on touch devices or under reduced motion,
 * where the native cursor is the right answer.
 */
export function CustomCursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useReducedMotion();
  const active = fine && !reduced;

  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    if (!active) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);
      if (dot.current) dot.current.style.transform = `translate(${mx}px, ${my}px)`;
      if (label.current) {
        label.current.style.transform = `translate(${mx + 16}px, ${my + 16}px)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(GROW_SELECTOR);
      setGrown(Boolean(el));
      const text = el?.dataset.cursor ?? '';
      if (label.current) {
        label.current.textContent = text;
        label.current.style.opacity = text ? '1' : '0';
      }
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      rx = lerp(rx, mx, 0.18);
      ry = lerp(ry, my, 0.18);
      if (ring.current) {
        ring.current.style.transform = `translate(${rx.toFixed(2)}px, ${ry.toFixed(2)}px)`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [active]);

  if (!active) return null;

  const base = 'pointer-events-none fixed left-0 top-0 z-[250] rounded-full';
  const shown = visible ? 'opacity-100' : 'opacity-0';

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className={`${base} ${shown} border border-accent/60 transition-[opacity,width,height,margin,background-color]
                    duration-300 ease-smooth ${
                      grown
                        ? '-ml-[30px] -mt-[30px] h-[60px] w-[60px] bg-accent/10'
                        : '-ml-[17px] -mt-[17px] h-[34px] w-[34px]'
                    }`}
      />
      <div
        ref={dot}
        aria-hidden="true"
        className={`${base} ${shown} -ml-[2.5px] -mt-[2.5px] h-[5px] w-[5px] bg-accent
                    transition-opacity duration-300`}
      />
      <div
        ref={label}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[251] rounded-full bg-accent
                   px-2.5 py-[5px] font-mono text-[0.6rem] uppercase tracking-[0.16em]
                   text-[#0A0C07] opacity-0 transition-opacity duration-200"
      />
    </>
  );
}
