import {
  Boxes,
  Database,
  FlaskConical,
  type LucideIcon,
  MousePointerClick,
  Network,
  ShieldCheck,
} from 'lucide-react';
import type { TechIconKey } from '@/data/skills';
import { type BrandKey, brandPaths } from '@/lib/brandPaths';

const genericIcons: Partial<Record<TechIconKey, LucideIcon>> = {
  rest: Network,
  modeling: Boxes,
  tests: FlaskConical,
  e2e: MousePointerClick,
  security: ShieldCheck,
};

/** Logotipo monocromático (simple-icons) ou ícone genérico (Lucide) para conceitos sem logotipo. */
export function TechIcon({ name, className }: { name: TechIconKey; className?: string }) {
  const path = brandPaths[name as BrandKey];
  if (path) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d={path} />
      </svg>
    );
  }
  const Icon = genericIcons[name] ?? Database;
  return <Icon aria-hidden="true" className={className} strokeWidth={1.75} />;
}
