import { ArrowUpRight } from 'lucide-react';
import type { SocialLinkData } from '@/data/profile';
import { cn } from '@/lib/cn';
import { BrandIcon } from './BrandIcon';

interface SocialLinkProps {
  link: SocialLinkData;
  /** icon: só o ícone (com nome acessível); row: ícone, rede e usuário. */
  variant?: 'icon' | 'row';
  className?: string;
}

export function SocialLink({ link, variant = 'row', className }: SocialLinkProps) {
  const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

  if (variant === 'icon') {
    return (
      <a
        href={link.url}
        {...external}
        aria-label={`${link.label}, abre em nova aba`}
        className={cn(
          'inline-flex size-11 items-center justify-center rounded-full text-fg-2 transition-colors duration-250 hover:bg-white/[0.07] hover:text-fg',
          className,
        )}
      >
        <BrandIcon id={link.id} className="size-5" />
      </a>
    );
  }

  return (
    <a
      href={link.url}
      {...external}
      className={cn(
        'group flex min-h-14 items-center gap-3 rounded-lg border border-line bg-white/[0.03] px-4 py-3 transition-[border-color,background-color,transform] duration-250 hover:-translate-y-0.5 hover:border-violet/50 hover:bg-white/[0.06]',
        className,
      )}
    >
      <BrandIcon
        id={link.id}
        className="size-5 shrink-0 text-fg-2 transition-colors group-hover:text-violet-soft"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-small font-medium text-fg">{link.label}</span>
        <span className="block truncate text-meta text-fg-3">{link.handle}</span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 text-fg-3 transition-[transform,color] duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
      />
      <span className="sr-only">(abre em nova aba)</span>
    </a>
  );
}
