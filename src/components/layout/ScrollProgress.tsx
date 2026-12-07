'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[120] h-[2px] bg-white/5">
      <span
        className="block h-full bg-gradient-to-r from-violet to-accent
                   shadow-[0_0_12px_rgba(184,255,69,0.5)]"
        style={{ width: `${(progress * 100).toFixed(2)}%` }}
      />
    </div>
  );
}
