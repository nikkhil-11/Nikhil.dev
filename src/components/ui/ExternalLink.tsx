'use client';

import type { ReactNode } from 'react';

import { toast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';

interface Props {
  /** Empty string means "not filled in yet" — the link says so instead of dying. */
  href: string;
  /** Human name of the missing value, used in the toast. */
  kind: string;
  children: ReactNode;
  className?: string;
}

/**
 * An outbound link that behaves honestly when the URL has not been set.
 * Never renders a dead anchor and never invents a destination.
 */
export function ExternalLink({ href, kind, children, className }: Props) {
  const classes = cn(
    'inline-flex items-center gap-2 text-[0.9rem] text-muted transition-colors hover:text-accent',
    className,
  );

  if (href) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={() =>
        toast({
          title: 'Link not set',
          body: `Add the ${kind} to src/data/site.ts and this goes live.`,
        })
      }
    >
      {children}
    </button>
  );
}
