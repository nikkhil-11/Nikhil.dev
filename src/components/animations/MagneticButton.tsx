'use client';

import { useRef, type ReactNode } from 'react';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Props {
  children: ReactNode;
  /** Pixels of pull at the edge of the element. */
  strength?: number;
}

/**
 * Pulls its child towards the pointer. Disabled on touch devices and
 * whenever reduced motion is requested — there is nothing to fall back to
 * because the element is fully usable without it.
 */
export function MagneticButton({ children, strength = 11 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useReducedMotion();
  const active = fine && !reduced;

  if (!active) return <>{children}</>;

  const onMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
    el.style.transform = `translate(${dx * strength}px, ${dy * strength * 0.72}px)`;
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = '';
  };

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-flex transition-transform duration-500 ease-smooth"
    >
      {children}
    </span>
  );
}
