import { FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface EmptyProjectsProps {
  categoryLabel: string;
  onReset: () => void;
}

/** Estado vazio: explica o que aconteceu e oferece o caminho de volta. */
export function EmptyProjects({ categoryLabel, onReset }: EmptyProjectsProps) {
  return (
    <div className="glass flex flex-col items-center gap-4 rounded-xl border-dashed px-6 py-14 text-center">
      <span className="inline-flex size-12 items-center justify-center rounded-full border border-line-strong bg-white/[0.04] text-fg-2">
        <FolderOpen aria-hidden="true" className="size-6" />
      </span>
      <div>
        <p className="text-heading font-semibold text-fg">
          Nenhum projeto em {categoryLabel} por enquanto
        </p>
        <p className="mx-auto mt-2 max-w-md text-small text-fg-2">
          Esta categoria ainda não tem projetos publicados. Veja todos os projetos para conhecer o
          que já existe.
        </p>
      </div>
      <Button variant="primary" onClick={onReset}>
        Ver todos os projetos
      </Button>
    </div>
  );
}
