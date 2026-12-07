'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';

interface Props {
  children: ReactNode;
  delay?: number;
  /** Travel distance in pixels. */
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'section' | 'article';
}

/**
 * Fades and lifts a block into view once. When reduced motion is requested the
 * content renders in its final state immediately — never left at zero opacity.
 */
export function ScrollReveal({
  children, delay = 0, y = 30, className, as = 'div',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduced = useReducedMotion();

  const MotionTag = motion[as] as typeof motion.div;

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.9, delay, ease: [0.19, 1, 0.22, 1] }}
    >
      {children}
    </MotionTag>
  );
}
