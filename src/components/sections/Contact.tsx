'use client';

import { useRef, useState, type FormEvent } from 'react';

import { Button } from '@/components/ui/Button';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { SuccessModal, originFrom, type Origin } from '@/components/ui/SuccessModal';
import { toast } from '@/components/ui/Toast';
import { site } from '@/data/site';
import { cn } from '@/lib/utils';

type Field = 'name' | 'email' | 'subject' | 'message';
type Errors = Partial<Record<Field, string>>;
type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'ok'; message: string; copy?: string }
  | { kind: 'error'; message: string };

const FIELDS: Field[] = ['name', 'email', 'subject', 'message'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Record<Field, string>): Errors {
  const e: Errors = {};
  if (!values.name.trim()) e.name = 'Please fill in your name.';
  if (!values.email.trim()) e.email = 'Please fill in your email.';
  else if (!EMAIL.test(values.email.trim())) {
    e.email = 'That address looks incomplete — check for a typo.';
  }
  if (!values.subject.trim()) e.subject = 'Please fill in a subject.';
  if (!values.message.trim()) e.message = 'Tell me a little about the project.';
  else if (values.message.trim().length < 12) e.message = 'A few more words would help.';
  return e;
}

export function Contact() {
  const [values, setValues] = useState<Record<Field, string>>({
    name: '', email: '', subject: '', message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  /**
   * Set only on a real delivery. `sent` outlives `sentOpen` on purpose — the
   * dialog keeps its wording while it animates back out.
   */
  const [sent, setSent] = useState<
    { name: string; subject: string; origin: Origin } | null
  >(null);
  const [sentOpen, setSentOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (f: Field, v: string) => {
    setValues((prev) => ({ ...prev, [f]: v }));
    if (errors[f]) setErrors((prev) => ({ ...prev, [f]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    // Honeypot: a real person never fills a field they cannot see.
    const trap = (form.elements.namedItem('company') as HTMLInputElement | null)?.value;
    if (trap) {
      setStatus({
        kind: 'error',
        message: `Submission blocked. If you are a person and seeing this, email ${site.email} directly.`,
      });
      return;
    }

    const found = validate(values);
    setErrors(found);
    const bad = FIELDS.filter((f) => found[f]);
    if (bad.length) {
      setStatus({
        kind: 'error',
        message: `Nearly — ${bad.length} ${bad.length === 1 ? 'field needs' : 'fields need'} attention above.`,
      });
      document.getElementById(`f-${bad[0]}`)?.focus();
      return;
    }

    setStatus({ kind: 'sending' });

    // No endpoint configured: say so plainly rather than faking a success.
    if (!site.formEndpoint || !site.formAccessKey) {
      await new Promise((r) => setTimeout(r, 650));
      setStatus({
        kind: 'ok',
        message:
          'Validated — but not sent. No delivery endpoint is configured, so nothing ' +
          `left this page. Set NEXT_PUBLIC_WEB3FORMS_KEY to go live, or copy the message and email it to ${site.email}.`,
        copy:
          `From: ${values.name} <${values.email}>\nSubject: ${values.subject}\n\n${values.message}`,
      });
      return;
    }

    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.formAccessKey,
          // What the notification email shows in its own headers.
          subject: `Portfolio enquiry — ${values.subject}`,
          from_name: `${values.name} (nikhil.dev)`,
          replyto: values.email.trim(),
          // The enquiry itself.
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          // Web3Forms' own honeypot, alongside the one above.
          botcheck: '',
        }),
      });
      const data: { success?: boolean; message?: string } = await res
        .json()
        .catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message ?? String(res.status));
      // The dialog carries the confirmation, so the inline bar stays out of its way.
      setSent({
        name: values.name.trim(),
        subject: values.subject.trim(),
        // Measured here, while the form is still where the visitor left it.
        origin: originFrom(formRef.current),
      });
      setSentOpen(true);
      setValues({ name: '', email: '', subject: '', message: '' });
      setStatus({ kind: 'idle' });
    } catch {
      setStatus({
        kind: 'error',
        message: `That didn't go through. Email ${site.email} and it will reach me.`,
      });
    }
  }

  const fieldBase =
    'peer w-full rounded-xl border bg-bg/60 px-4 pb-2.5 pt-[21px] text-[0.93rem] ' +
    'text-ink outline-none transition-colors duration-300 focus:bg-bg/90';

  return (
    <section id="contact" className="relative z-[1] overflow-hidden
                                     pb-[clamp(76px,10vh,120px)] pt-[clamp(86px,13vh,160px)]">
      <div aria-hidden="true"
           className="pointer-events-none absolute inset-0 z-0
                      [mask-image:radial-gradient(ellipse_70%_70%_at_70%_45%,#000_10%,transparent_72%)]">
        {[34, 52, 70].map((w, i) => (
          <span key={w}
                className="absolute left-[68%] top-[42%] aspect-square rounded-full border"
                style={{
                  width: `${w}vw`,
                  margin: `-${w / 2}vw 0 0 -${w / 2}vw`,
                  borderColor: ['rgba(184,255,69,.17)', 'rgba(120,101,255,.19)', 'rgba(255,255,255,.055)'][i],
                }} />
        ))}
      </div>

      <span aria-hidden="true" className="rail-label mono-label max-xl:hidden">
        08 — Contact
      </span>

      <div className="shell relative z-[1] grid items-start gap-[clamp(32px,5vw,70px)]
                      lg:grid-cols-[minmax(0,1fr)_minmax(0,0.86fr)]">
        <div>
          <p className="mono-label mb-5 flex items-center gap-[11px] text-accent">
            <span aria-hidden="true" className="h-px w-[26px] bg-accent opacity-70" />
            Contact
          </p>

          <ScrollReveal>
            <h2 className="mb-[22px] text-[clamp(2.1rem,6.4vw,4.4rem)] leading-[0.98]
                           tracking-[-0.045em]">
              Have an Idea?
              <br />
              Let&apos;s Build Something <span className="text-accent">Extraordinary.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <p className="mb-[34px] max-w-[44ch] text-muted">
              Open to full-time roles, freelance builds and the occasional weird
              experiment. Tell me what you&apos;re making and where it&apos;s stuck.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.14}>
            <ul className="m-0 list-none border-t border-line-soft p-0">
              <li className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-b
                             border-line-soft py-3.5">
                <span className="mono-label w-full shrink-0 text-muted sm:w-[5.6rem]">Email</span>
                <a href={`mailto:${site.email}`}
                   className="text-[0.95rem] font-medium transition-colors hover:text-accent">
                  {site.email}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(site.email)
                      .then(() => toast({ title: 'Copied', body: site.email }))
                      .catch(() => toast({ title: 'Copy blocked', body: site.email }));
                  }}
                  className="mono-label rounded-full border border-line px-[11px] py-1.5
                             text-[0.56rem] text-muted transition-colors hover:border-accent
                             hover:text-accent sm:ml-auto"
                >
                  Copy
                </button>
              </li>

              <li className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-b
                             border-line-soft py-3.5">
                <span className="mono-label w-full shrink-0 text-muted sm:w-[5.6rem]">Phone</span>
                <a href={`tel:${site.phone}`}
                   className="text-[0.95rem] font-medium transition-colors hover:text-accent">
                  {site.phoneLabel}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(site.phoneLabel)
                      .then(() => toast({ title: 'Copied', body: site.phoneLabel }))
                      .catch(() => toast({ title: 'Copy blocked', body: site.phoneLabel }));
                  }}
                  className="mono-label rounded-full border border-line px-[11px] py-1.5
                             text-[0.56rem] text-muted transition-colors hover:border-accent
                             hover:text-accent sm:ml-auto"
                >
                  Copy
                </button>
              </li>

              {([
                ['GitHub', site.links.github, 'GitHub URL', 'github.com/[username]'],
                ['LinkedIn', site.links.linkedin, 'LinkedIn URL', 'linkedin.com/in/[handle]'],
              ] as const).map(([label, href, kind, display]) => (
                <li key={label}
                    className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-b
                               border-line-soft py-3.5">
                  <span className="mono-label w-full shrink-0 text-muted sm:w-[5.6rem]">
                    {label}
                  </span>
                  <ExternalLink href={href} kind={kind}
                                className="text-[0.95rem] font-medium text-ink">
                    {href || display}
                  </ExternalLink>
                </li>
              ))}
            </ul>

          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1}>
          <form
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            className="flex flex-col gap-4 rounded-[22px] border border-line
                       p-[clamp(22px,3vw,34px)] backdrop-blur-md
                       [background:linear-gradient(160deg,rgba(21,24,33,0.94),rgba(8,9,13,0.76))]"
          >
            <p className="mono-label mb-1 text-accent">Send a message</p>

            {FIELDS.map((f) => {
              const label = f.charAt(0).toUpperCase() + f.slice(1);
              const bad = Boolean(errors[f]);
              const shared = {
                id: `f-${f}`,
                name: f,
                value: values[f],
                placeholder: ' ',
                'aria-invalid': bad,
                'aria-describedby': bad ? `e-${f}` : undefined,
                onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                  set(f, ev.target.value),
                onBlur: () => setErrors((prev) => ({ ...prev, [f]: validate(values)[f] })),
                className: cn(fieldBase, bad ? 'border-[#FF6B6B]' : 'border-line focus:border-accent'),
              };

              return (
                <div key={f} className="relative">
                  {f === 'message' ? (
                    <textarea {...shared} rows={4} className={cn(shared.className, 'min-h-[104px] resize-y')} />
                  ) : (
                    <input {...shared}
                           type={f === 'email' ? 'email' : 'text'}
                           autoComplete={f === 'name' ? 'name' : f === 'email' ? 'email' : 'off'} />
                  )}

                  <label
                    htmlFor={`f-${f}`}
                    className={cn(
                      'pointer-events-none absolute left-[17px] top-[15px] origin-top-left',
                      'text-[0.9rem] transition-[transform,color] duration-300 ease-smooth',
                      'peer-focus:-translate-y-[9px] peer-focus:scale-[0.72] peer-focus:text-accent',
                      '[&:has(~*)]:text-muted',
                      values[f] && '-translate-y-[9px] scale-[0.72] text-accent',
                      bad ? 'text-[#FF6B6B]' : 'text-muted',
                    )}
                  >
                    {label}
                  </label>

                  {bad ? (
                    <p id={`e-${f}`} role="alert" className="mt-1.5 text-[0.76rem] text-[#FF8585]">
                      {errors[f]}
                    </p>
                  ) : null}
                </div>
              );
            })}

            {/* Honeypot — hidden from people, irresistible to bots. */}
            <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
              <label htmlFor="f-company">Company</label>
              <input id="f-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <Button
              type="submit"
              variant="accent"
              block
              magnetic={false}
              cursorLabel="Send"
              disabled={status.kind === 'sending'}
              className={status.kind === 'sending' ? 'pointer-events-none opacity-80' : ''}
            >
              {status.kind === 'sending'
                ? 'Sending…'
                : "Let's Create Something Amazing."}
            </Button>

            <p role="status" aria-live="polite"
               className={cn(
                 'rounded-xl px-4 py-3.5 text-[0.86rem] leading-relaxed',
                 status.kind === 'ok' && 'border border-accent/35 bg-accent/[0.07] text-accent',
                 status.kind === 'error' && 'border border-[#FF6B6B]/35 bg-[#FF6B6B]/[0.07] text-[#FF8585]',
                 (status.kind === 'idle' || status.kind === 'sending') && 'hidden',
               )}>
              {status.kind === 'ok' || status.kind === 'error' ? status.message : null}
              {status.kind === 'ok' && status.copy ? (
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(status.copy ?? '')
                      .then(() => toast({ title: 'Copied', body: 'Message is on your clipboard.' }))
                      .catch(() => toast({ title: 'Copy blocked' }));
                  }}
                  className="mono-label mt-2.5 block rounded-full border border-current
                             px-3 py-1.5 text-[0.58rem]"
                >
                  Copy message
                </button>
              ) : null}
            </p>

            <p className="mono-label text-[0.58rem] text-muted opacity-60">
              {site.formEndpoint && site.formAccessKey ? (
                <>
                  Goes straight to my inbox. Your address is used to reply, nothing
                  else — no list, no forwarding.
                </>
              ) : (
                <>
                  Front end only. Set{' '}
                  <b className="font-mono font-medium text-violet">NEXT_PUBLIC_WEB3FORMS_KEY</b>{' '}
                  to deliver for real — until then nothing leaves the page and it
                  won&apos;t pretend otherwise.
                </>
              )}
            </p>
          </form>
        </ScrollReveal>
      </div>

      <SuccessModal
        open={sentOpen}
        onClose={() => setSentOpen(false)}
        anchorRef={formRef}
        origin={sent?.origin ?? { x: 0, y: 0, scale: 0.9 }}
        name={sent?.name ?? ''}
        subject={sent?.subject ?? ''}
      />
    </section>
  );
}
