'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Fades route content in on navigation. Keyed on the pathname so a case-study
 * page and the home page do not cross-fade into each other mid-scroll.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  if (reduced) return <>{children}</>;

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
    >
      {children}
    </motion.div>
  );
}
