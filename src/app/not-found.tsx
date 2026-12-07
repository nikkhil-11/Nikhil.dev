import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col justify-center py-32">
      <p className="mono-label mb-5 text-accent">404</p>
      <h1 className="mb-5 text-[clamp(2.5rem,9vw,6rem)] tracking-[-0.05em]">
        Nothing here.
      </h1>
      <p className="mb-9 max-w-[46ch] text-muted">
        That URL does not match a page on this site. The work and the case studies
        are all reachable from the home page.
      </p>
      <div>
        <Button href="/" variant="accent">Back to the portfolio</Button>
      </div>
    </section>
  );
}
