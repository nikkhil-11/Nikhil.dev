import { isPlaceholder } from '@/lib/utils';

/**
 * Renders a bracketed value in the "fill me in" style and leaves
 * everything else as ordinary text. Keeps placeholders visibly honest.
 */
export function Fillable({ value }: { value: string }) {
  if (!isPlaceholder(value)) return <>{value}</>;
  return <span className="placeholder-token">{value}</span>;
}

export function PlaceholderBadge({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mono-label inline-flex items-center gap-2.5 rounded-full border
                 border-dashed border-violet/45 bg-violet/[0.06] px-[15px] py-2.5
                 text-[0.58rem] text-muted"
    >
      <span aria-hidden="true" className="h-[5px] w-[5px] rounded-full bg-violet" />
      {children}
    </p>
  );
}
