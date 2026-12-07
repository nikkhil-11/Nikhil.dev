'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Brand mark, a filling bar, then out of the way. Dismisses on a timer rather
 * than on a load event, so a slow asset can never hold the page hostage.
 */
export function Preloader() {
  const reduced = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), reduced ? 0 : 1250);
    return () => clearTimeout(t);
  }, [reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          aria-hidden="true"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          className="fixed inset-0 z-[300] grid place-content-center justify-items-center
                     gap-[22px] bg-bg"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="relative grid h-16 w-16 place-content-center overflow-hidden
                       rounded-2xl border border-line"
          >
            <span className="font-display text-[2rem] font-black tracking-[-0.05em]">N</span>
            <motion.span
              initial={{ x: '-120%' }}
              animate={{ x: '120%' }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
              className="absolute inset-0 bg-gradient-to-br from-transparent
                         via-accent/35 to-transparent"
            />
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
              className="absolute bottom-[13px] right-[11px] h-[5px] w-[5px]
                         rounded-full bg-accent"
            />
          </motion.div>

          <div className="h-[2px] w-[132px] overflow-hidden rounded-full bg-line">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
              className="block h-full origin-left bg-accent"
            />
          </div>

          <p className="mono-label text-muted">Initialising</p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
