import { cn } from '@/lib/utils';

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return <li className={cn('tech-tag', className)}>{children}</li>;
}

export function TagRow({ items, className }: { items: readonly string[]; className?: string }) {
  if (!items.length) return null;
  return (
    <ul className={cn('flex list-none flex-wrap gap-1.5 p-0', className)}>
      {items.map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </ul>
  );
}
