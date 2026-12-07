'use client';

import { motion } from 'framer-motion';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface Props {
  text: string;
  /** Seconds before the first character moves. */
  delay?: number;
  /** Seconds between characters. */
  stagger?: number;
  className?: string;
}

/**
 * Character-by-character reveal from behind a mask. The full string stays in the
 * accessibility tree as one label, so a screen reader never spells it out.
 */
export function TextReveal({ text, delay = 0, stagger = 0.055, className }: Props) {
  const reduced = useReducedMotion();
  const chars = Array.from(text);

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn('block overflow-hidden', className)} aria-label={text}>
      {chars.map((c, i) => (
        <motion.span
          key={`${c}-${i}`}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: '105%', rotate: 5, opacity: 0 }}
          animate={{ y: '0%', rotate: 0, opacity: 1 }}
          transition={{
            duration: 0.95,
            delay: delay + i * stagger,
            ease: [0.19, 1, 0.22, 1],
          }}
        >
          {c === ' ' ? ' ' : c}
        </motion.span>
      ))}
    </span>
  );
}

/** Word-level variant, for headlines where per-character is too busy. */
export function WordReveal({ text, delay = 0, stagger = 0.08, className }: Props) {
  const reduced = useReducedMotion();
  if (reduced) return <span className={className}>{text}</span>;

  return (
    <span className={cn('block', className)} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden">
          <motion.span
            aria-hidden="true"
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.8, delay: delay + i * stagger, ease: [0.19, 1, 0.22, 1] }}
          >
            {w}
            {' '}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
