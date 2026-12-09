import type { SocialLinkData } from '@/data/profile';
import { brandPaths } from '@/lib/brandPaths';

interface IconProps {
  className?: string;
}

/** O simple-icons não traz mais o logotipo do LinkedIn; este é um "in" simples e neutro. */
function LinkedinGlyph({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M3 8.5h3.6V21H3V8.5Zm1.8-5.6a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM9.2 8.5h3.4v1.7h.1c.5-.9 1.6-2 3.5-2 3.7 0 4.4 2.4 4.4 5.6V21h-3.6v-6.4c0-1.5 0-3.5-2.1-3.5s-2.4 1.6-2.4 3.4V21H9.2V8.5Z" />
    </svg>
  );
}

function PathIcon({ path, className }: IconProps & { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={path} />
    </svg>
  );
}

export function BrandIcon({ id, className }: IconProps & { id: SocialLinkData['id'] }) {
  if (id === 'github') return <PathIcon path={brandPaths.github} className={className} />;
  if (id === 'leetcode') return <PathIcon path={brandPaths.leetcode} className={className} />;
  return <LinkedinGlyph className={className} />;
}
