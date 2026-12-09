import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface GlassCardProps {
  as?: ElementType;
  strong?: boolean;
  className?: string;
  children: ReactNode;
}

/** Superfície de vidro padrão. Use com critério: nem todo bloco precisa de blur. */
export function GlassCard({ as: Tag = 'div', strong, className, children }: GlassCardProps) {
  return (
    <Tag className={cn('glass rounded-xl', strong && 'glass-strong', className)}>{children}</Tag>
  );
}
