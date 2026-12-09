import type { ReactNode } from 'react';

/**
 * Dica visual para botões que só têm ícone. O nome acessível continua no próprio botão (aria-label),
 * então a dica fica fora da árvore de acessibilidade para não ser lida duas vezes.
 * Aparece no hover e no foco do teclado e continua visível enquanto o ponteiro está sobre ela.
 */
export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="group/tip relative inline-flex">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-full z-10 mt-2 whitespace-nowrap rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5 text-meta text-fg opacity-0 shadow-e2 transition-opacity duration-150 group-focus-within/tip:opacity-100 group-hover/tip:opacity-100"
      >
        {label}
      </span>
    </span>
  );
}
