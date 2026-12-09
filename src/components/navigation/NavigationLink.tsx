import type { MouseEventHandler } from 'react';
import { cn } from '@/lib/cn';

interface NavigationLinkProps {
  id: string;
  label: string;
  active: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
}

/** Link de âncora para uma seção. `aria-current="location"` marca a seção em foco. */
export function NavigationLink({ id, label, active, onClick, className }: NavigationLinkProps) {
  return (
    <a
      href={`#${id}`}
      onClick={onClick}
      aria-current={active ? 'location' : undefined}
      className={cn(
        'relative z-10 inline-flex min-h-11 items-center rounded-full px-4 text-small font-medium transition-colors duration-250',
        active ? 'text-fg' : 'text-fg-2 hover:text-fg',
        className,
      )}
    >
      {label}
    </a>
  );
}
