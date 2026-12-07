/**
 * Fixed decorative backdrop: a drifting grid, two soft light sources and a
 * vignette. Pure CSS so it costs nothing on the main thread, and it sits
 * behind everything at z-0 with pointer events off.
 */
export function AmbientField() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute -inset-[60px] animate-drift opacity-50
                   [background-image:linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)]
                   [background-size:64px_64px]
                   [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_20%,transparent_78%)]"
      />
      <div
        className="absolute -left-[10vw] -top-[8vw] h-[46vw] w-[46vw] rounded-full
                   opacity-30 blur-[90px] max-md:opacity-25 max-md:blur-[60px]
                   [background:radial-gradient(circle,rgba(120,101,255,0.75),transparent_68%)]"
      />
      <div
        className="absolute -right-[8vw] top-[26vh] h-[38vw] w-[38vw] rounded-full
                   opacity-30 blur-[90px] max-md:opacity-25 max-md:blur-[60px]
                   [background:radial-gradient(circle,rgba(184,255,69,0.26),transparent_68%)]"
      />
      <div
        className="absolute inset-0
                   [background:radial-gradient(ellipse_120%_80%_at_50%_0%,transparent_42%,#08090D_100%)]"
      />
    </div>
  );
}
