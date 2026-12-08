'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  useCallback, useEffect, useRef, useSyncExternalStore, type RefObject,
} from 'react';
import { createPortal } from 'react-dom';

import { Button } from '@/components/ui/Button';
import { site } from '@/data/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { clamp } from '@/lib/utils';

const EASE = [0.19, 1, 0.22, 1] as const;

/** Kept in sync with the panel's Tailwind width so the open animation can be
 *  measured before the panel has ever been painted. */
const PANEL_W = 470;
const GUTTER = 28;

export interface Origin {
  x: number;
  y: number;
  scale: number;
}

/**
 * Where the panel grows from: the delta between the form's centre and the
 * viewport centre, where the panel ends up. Measured at open time, so the
 * modal appears to come out of the form the visitor just submitted rather
 * than arriving from nowhere.
 */
export function originFrom(anchor: HTMLElement | null): Origin {
  const fallback = { x: 0, y: 0, scale: 0.9 };
  if (typeof window === 'undefined' || !anchor) return fallback;

  const a = anchor.getBoundingClientRect();
  if (!a.width || !a.height) return fallback;

  // Clamped to the viewport: if the form is scrolled out of sight the panel
  // should still start from somewhere on screen, not fly in from 9,000px away.
  const halfW = window.innerWidth / 2;
  const halfH = window.innerHeight / 2;

  return {
    x: clamp(a.left + a.width / 2 - halfW, -halfW, halfW),
    y: clamp(a.top + a.height / 2 - halfH, -halfH, halfH),
    scale: clamp(a.width / Math.min(PANEL_W, window.innerWidth - GUTTER), 0.45, 1.3),
  };
}

interface PanelProps {
  onClose: () => void;
  origin: Origin;
  name: string;
  subject: string;
}

function Panel({ onClose, origin, name, subject }: PanelProps) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape to dismiss, and keep Tab inside the dialog while it is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Lock the page behind the dialog, and hand focus over to it.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const motionProps = reduced
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.2 },
      }
    : {
        initial: { opacity: 0, x: origin.x, y: origin.y, scale: origin.scale },
        animate: { opacity: 1, x: 0, y: 0, scale: 1 },
        exit: { opacity: 0, x: origin.x, y: origin.y, scale: origin.scale },
        transition: { duration: 0.74, ease: EASE },
      };

  return (
    <div className="fixed inset-0 z-[240] grid place-items-center p-[14px]">
      {/* Backdrop — the glow sits over the form, so the eye is led back to it. */}
      <motion.button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="absolute inset-0 cursor-default bg-bg/75 backdrop-blur-md"
        style={{
          backgroundImage:
            `radial-gradient(420px circle at calc(50% + ${origin.x}px) calc(50% + ${origin.y}px),` +
            'rgba(184,255,69,0.10), transparent 70%)',
        }}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sent-title"
        aria-describedby="sent-body"
        {...motionProps}
        className="relative w-[min(470px,100%)] overflow-hidden rounded-[26px] border
                   border-line p-[clamp(24px,4vw,36px)] shadow-2xl backdrop-blur-xl
                   [background:linear-gradient(160deg,rgba(21,24,33,0.98),rgba(8,9,13,0.94))]"
      >
        {/* Concentric rings, echoing the contact section behind it. */}
        <div aria-hidden="true"
             className="pointer-events-none absolute inset-0 z-0
                        [mask-image:radial-gradient(ellipse_80%_70%_at_82%_8%,#000_8%,transparent_70%)]">
          {[120, 210, 300].map((w, i) => (
            <span key={w}
                  className="absolute left-[82%] top-[6%] aspect-square rounded-full border"
                  style={{
                    width: `${w}px`,
                    margin: `-${w / 2}px 0 0 -${w / 2}px`,
                    borderColor: ['rgba(184,255,69,.22)', 'rgba(120,101,255,.20)', 'rgba(255,255,255,.06)'][i],
                  }} />
          ))}
        </div>

        <div className="relative z-[1]">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-0 top-0 grid h-9 w-9 place-items-center rounded-full
                       border border-line text-muted transition-colors duration-300
                       hover:border-accent hover:text-accent"
          >
            <X size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>

          {/* Check mark, drawn rather than dropped in. */}
          <motion.svg
            viewBox="0 0 44 44"
            className="mb-6 h-11 w-11"
            aria-hidden="true"
            initial={reduced ? undefined : { scale: 0.6, opacity: 0 }}
            animate={reduced ? undefined : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
          >
            <circle cx="22" cy="22" r="20.5" fill="rgba(184,255,69,0.08)"
                    stroke="#B8FF45" strokeOpacity="0.45" strokeWidth="1" />
            <motion.path
              d="M13.5 22.5 L19.5 28.5 L31 17"
              fill="none"
              stroke="#B8FF45"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduced ? undefined : { pathLength: 0 }}
              animate={reduced ? undefined : { pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.34, ease: 'easeOut' }}
            />
          </motion.svg>

          <p className="mono-label mb-3.5 flex items-center gap-[11px] text-accent">
            <span aria-hidden="true" className="h-px w-[26px] bg-accent opacity-70" />
            Message sent
          </p>

          <h2 id="sent-title"
              className="mb-3 text-[clamp(1.6rem,4.6vw,2.2rem)] leading-[1.02] tracking-[-0.04em]">
            Thanks{name ? `, ${name.split(' ')[0]}` : ''}.
            <br />
            <span className="text-accent">It&apos;s in my inbox.</span>
          </h2>

          <p id="sent-body" className="mb-6 max-w-[40ch] text-[0.92rem] leading-relaxed text-muted">
            I read everything that comes through here and usually reply within a
            day or two. If it&apos;s urgent, the phone number on the left is faster.
          </p>

          <ul className="m-0 mb-7 list-none border-t border-line-soft p-0">
            {([
              ['Subject', subject],
              ['Sent to', site.email],
            ] as const).map(([label, value]) => (
              <li key={label}
                  className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1 border-b
                             border-line-soft py-3">
                <span className="mono-label w-full shrink-0 text-muted sm:w-[5.6rem]">
                  {label}
                </span>
                <span className="min-w-0 break-words text-[0.9rem] font-medium text-ink">
                  {value}
                </span>
              </li>
            ))}
          </ul>

          <Button type="button" variant="accent" block magnetic={false}
                  cursorLabel="Close" onClick={onClose}>
            Done
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

interface Props {
  open: boolean;
  onClose: () => void;
  /** The form to return focus to once the dialog closes. */
  anchorRef: RefObject<HTMLElement | null>;
  /** Where the panel grows from — measure with `originFrom` as you open it. */
  origin: Origin;
  name: string;
  subject: string;
}

/** Server render has no document to portal into; this flips true on hydration. */
const noopSubscribe = () => () => {};

/**
 * Confirmation shown after the contact form delivers. Rendered in a portal:
 * the form sits inside transformed, animated ancestors, and a fixed-position
 * child of a transformed element is positioned against that element rather
 * than the viewport.
 */
export function SuccessModal({ open, onClose, anchorRef, origin, name, subject }: Props) {
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);

  // Give focus back to where it came from once the dialog closes.
  const close = useCallback(() => {
    onClose();
    anchorRef.current?.querySelector<HTMLElement>('#f-name')?.focus();
  }, [onClose, anchorRef]);

  if (!hydrated) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <Panel key="sent" onClose={close} origin={origin} name={name} subject={subject} />
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
