import { CircleCheck, Hammer, Lightbulb, Repeat, Sprout } from 'lucide-react';
import type { ReactNode } from 'react';
import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { type ProjectStatus, statusLabels } from '@/data/projects';

const config: Record<ProjectStatus, { tone: BadgeTone; icon: ReactNode }> = {
  'em-desenvolvimento': { tone: 'blue', icon: <Hammer aria-hidden="true" /> },
  inicial: { tone: 'violet', icon: <Sprout aria-hidden="true" /> },
  'estudo-continuo': { tone: 'cyan', icon: <Repeat aria-hidden="true" /> },
  planejado: { tone: 'dashed', icon: <Lightbulb aria-hidden="true" /> },
  concluido: { tone: 'cyan', icon: <CircleCheck aria-hidden="true" /> },
};

/** Status do projeto com ícone e texto: a informação nunca depende só da cor. */
export function StatusBadge({ status, label }: { status: ProjectStatus; label?: string }) {
  const { tone, icon } = config[status];
  return (
    <Badge tone={tone} icon={icon}>
      {label ?? statusLabels[status]}
    </Badge>
  );
}
