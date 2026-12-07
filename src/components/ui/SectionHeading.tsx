import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { ScrollReveal } from '@/components/animations/ScrollReveal';

interface Props {
  eyebrow: string;
  /** Plain part of the title. */
  title: string;
  /** Rendered as an outlined or accented counterpoint after the title. */
  accent?: string;
  /** 'stroke' outlines the accent word; 'fill' paints it lime. */
  accentStyle?: 'stroke' | 'fill';
  children?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow, title, accent, accentStyle = 'stroke', children, className,
}: Props) {
  return (
    <div
      className={cn(
        'mb-[clamp(44px,7vw,82px)] grid items-end gap-[clamp(20px,4vw,56px)]',
        'md:grid-cols-[minmax(0,1fr)_minmax(0,0.84fr)]',
        className,
      )}
    >
      <div>
        <p className="mono-label mb-5 flex items-center gap-[11px] text-accent">
          <span aria-hidden="true" className="h-px w-[26px] bg-accent opacity-70" />
          {eyebrow}
        </p>
        <ScrollReveal>
          <h2 className="text-[clamp(2.3rem,7vw,5rem)] tracking-[-0.045em]">
            {title}
            {accent ? (
              <>
                {' '}
                <span
                  className={
                    accentStyle === 'fill'
                      ? 'text-accent'
                      : 'text-transparent [-webkit-text-stroke:1.2px_rgba(245,245,247,0.38)]'
                  }
                >
                  {accent}
                </span>
              </>
            ) : null}
          </h2>
        </ScrollReveal>
      </div>

      {children ? (
        <ScrollReveal delay={0.08}>
          <p className="max-w-[50ch] text-[clamp(0.95rem,1.4vw,1.08rem)] text-muted">
            {children}
          </p>
        </ScrollReveal>
      ) : null}
    </div>
  );
}
