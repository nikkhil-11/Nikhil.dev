'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ToastDetail {
  title: string;
  body?: string;
}

const EVENT = 'nd:toast';

/** Fire a toast from anywhere, including non-React code. */
export function toast(detail: ToastDetail): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<ToastDetail>(EVENT, { detail }));
}

export function ToastHost() {
  const [current, setCurrent] = useState<ToastDetail | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const onToast = (e: Event) => {
      setCurrent((e as CustomEvent<ToastDetail>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setCurrent(null), 4200);
    };

    window.addEventListener(EVENT, onToast);
    return () => {
      window.removeEventListener(EVENT, onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-[260] -translate-x-1/2"
    >
      <AnimatePresence>
        {current ? (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="max-w-[min(440px,calc(100vw-32px))] rounded-2xl border border-line
                       bg-card/95 px-5 py-3.5 text-[0.86rem] leading-relaxed shadow-2xl
                       backdrop-blur-md"
          >
            <b className="font-mono text-[0.76rem] font-medium text-accent">
              {current.title}
            </b>
            {current.body ? <p className="mt-1 text-muted">{current.body}</p> : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
