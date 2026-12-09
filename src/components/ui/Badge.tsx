import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BadgeTone = 'neutral' | 'blue' | 'violet' | 'cyan' | 'dashed';

const tones: Record<BadgeTone, string> = {
  neutral: 'border-line-strong bg-white/[0.04] text-fg-2',
  blue: 'border-blue/40 bg-blue/10 text-blue-soft',
  violet: 'border-violet/40 bg-violet/10 text-violet-soft',
  cyan: 'border-cyan/35 bg-cyan/10 text-cyan',
  dashed: 'border-dashed border-line-strong bg-transparent text-fg-2',
};

interface BadgeProps {
  tone?: BadgeTone;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = 'neutral', icon, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-meta font-medium [&_svg]:size-3.5 [&_svg]:shrink-0',
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
