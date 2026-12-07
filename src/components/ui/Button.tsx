'use client';

import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { MagneticButton } from '@/components/animations/MagneticButton';

type Variant = 'outline' | 'accent';
type Size = 'sm' | 'md';

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Full width inside its container. */
  block?: boolean;
  /** Label shown next to the custom cursor on hover. */
  cursorLabel?: string;
  /** Turn off the magnetic pull — useful inside dense toolbars. */
  magnetic?: boolean;
  icon?: ReactNode;
}

interface LinkProps extends CommonProps {
  href: string;
  /** Force a new tab. Absolute URLs do this already. */
  external?: boolean;
  onClick?: () => void;
}

interface ActionProps extends CommonProps,
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> {
  href?: never;
  external?: never;
}

export type ButtonProps = LinkProps | ActionProps;

const base =
  'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden ' +
  'rounded-full border font-medium transition-[color,border-color] duration-300 ease-smooth ' +
  'disabled:cursor-not-allowed';

const sizes: Record<Size, string> = {
  sm: 'px-[18px] py-2.5 text-[0.82rem]',
  md: 'px-[26px] py-3.5 text-[0.9rem]',
};

const variants: Record<Variant, string> = {
  outline: 'border-line text-ink hover:border-accent hover:text-[#0A0C07]',
  accent: 'border-accent bg-accent font-semibold text-[#0A0C07] hover:border-ink hover:text-bg',
};

const sweeps: Record<Variant, string> = {
  outline: 'bg-accent',
  accent: 'bg-ink',
};

function isLink(props: ButtonProps): props is LinkProps {
  return typeof (props as LinkProps).href === 'string';
}

export function Button(props: ButtonProps) {
  const {
    children, variant = 'outline', size = 'md',
    className, block, cursorLabel, magnetic = true, icon,
  } = props;

  const classes = cn(base, sizes[size], variants[variant], block && 'w-full', className);

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-0 translate-y-full transition-transform duration-[450ms]',
          'ease-smooth group-hover:translate-y-0',
          sweeps[variant],
        )}
      />
      <span className="relative z-10">{children}</span>
      {icon ? <span className="relative z-10 flex shrink-0">{icon}</span> : null}
    </>
  );

  let node: ReactNode;

  if (isLink(props)) {
    const newTab = props.external || /^https?:\/\//.test(props.href);
    node = newTab ? (
      <a
        className={classes}
        data-cursor={cursorLabel}
        href={props.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={props.onClick}
      >
        {inner}
      </a>
    ) : (
      <Link
        className={classes}
        data-cursor={cursorLabel}
        href={props.href}
        onClick={props.onClick}
      >
        {inner}
      </Link>
    );
  } else {
    const {
      children: _c, variant: _v, size: _s, className: _cl, block: _b,
      cursorLabel: _cu, magnetic: _m, icon: _i, href: _h, external: _e,
      ...rest
    } = props;
    node = (
      <button className={classes} data-cursor={cursorLabel} {...rest}>
        {inner}
      </button>
    );
  }

  return magnetic ? <MagneticButton>{node}</MagneticButton> : <>{node}</>;
}
