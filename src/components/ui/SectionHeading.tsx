import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  id: string;
  title: string;
  children?: ReactNode;
  className?: string;
}

/** Título de seção (h2) com texto de apoio opcional. O `id` liga o título à seção por aria-labelledby. */
export function SectionHeading({ id, title, children, className }: SectionHeadingProps) {
  return (
    <header className={cn('max-w-2xl', className)}>
      <h2 id={id} className="text-title font-semibold text-fg">
        {title}
      </h2>
      {children && <p className="mt-4 text-lead text-fg-2">{children}</p>}
    </header>
  );
}
