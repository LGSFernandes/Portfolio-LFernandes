import { CircleCheck, CircleDashed, CircleDot, type LucideIcon } from 'lucide-react';
import { type ReactNode, useId, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import {
  categoryLabels,
  type FeatureState,
  type Project,
  type ProjectFeature,
} from '@/data/projects';
import { cn } from '@/lib/cn';
import { StatusBadge } from './StatusBadge';

const stateConfig: Record<FeatureState, { label: string; icon: LucideIcon; className: string }> = {
  implementado: { label: 'Implementado', icon: CircleCheck, className: 'text-cyan' },
  parcial: { label: 'Parcial', icon: CircleDot, className: 'text-blue-soft' },
  pendente: { label: 'Ainda pendente', icon: CircleDashed, className: 'text-fg-3' },
};
const stateOrder: FeatureState[] = ['implementado', 'parcial', 'pendente'];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3">
      <h3 className="text-heading font-semibold text-fg">{title}</h3>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2 text-fg-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-violet" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Features({ features }: { features: ProjectFeature[] }) {
  return (
    <div className="grid gap-5">
      {stateOrder.map((state) => {
        const items = features.filter((feature) => feature.state === state);
        if (items.length === 0) return null;
        const { label, icon: Icon, className } = stateConfig[state];
        return (
          <div key={state}>
            <h4 className={cn('mb-2 flex items-center gap-2 text-small font-semibold', className)}>
              <Icon aria-hidden="true" className="size-4" />
              {label} ({items.length})
            </h4>
            <ul className="grid gap-2.5">
              {items.map((feature) => (
                <li
                  key={feature.title}
                  className="rounded-lg border border-line bg-white/[0.025] px-4 py-3"
                >
                  <p className="text-small font-medium text-fg">{feature.title}</p>
                  {feature.description && (
                    <p className="mt-1 text-small text-fg-2">{feature.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function Gallery({ project }: { project: Project }) {
  const images = project.gallery ?? (project.image ? [project.image] : []);
  const [index, setIndex] = useState(0);
  const current = images[index];
  if (!current) return null;
  return (
    <figure className="grid gap-3">
      <div className="overflow-hidden rounded-lg border border-line bg-canvas-2">
        <img
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-left-top"
        />
      </div>
      {current.caption && (
        <figcaption className="text-meta text-fg-3">{current.caption}</figcaption>
      )}
      {images.length > 1 && (
        <fieldset className="flex min-w-0 gap-2">
          <legend className="sr-only">Capturas de tela</legend>
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              aria-label={`Ver captura ${i + 1} de ${images.length}`}
              className={cn(
                'w-24 overflow-hidden rounded-md border transition-[border-color,opacity] sm:w-28',
                i === index ? 'border-violet' : 'border-line opacity-70 hover:opacity-100',
              )}
            >
              <img
                src={image.src}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-left-top"
              />
            </button>
          ))}
        </fieldset>
      )}
    </figure>
  );
}

interface ProjectDialogProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const titleId = useId();
  const details = project.details;
  const links = [
    project.githubUrl && { label: 'Ver código no GitHub', url: project.githubUrl, github: true },
    project.liveUrl && { label: 'Abrir demonstração', url: project.liveUrl, github: false },
    ...(project.extraLinks ?? []).map((link) => ({ ...link, github: false })),
  ].filter((link): link is { label: string; url: string; github: boolean } => Boolean(link));

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <div className="grid gap-8 p-5 pt-6 sm:p-8">
        <header className="grid gap-3 pr-12">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={project.status} label={project.statusNote} />
            <Badge>{categoryLabels[project.category]}</Badge>
          </div>
          <h2 id={titleId} className="text-title font-semibold text-fg">
            {project.title}
          </h2>
          <p className="text-lead text-fg-2">{project.tagline}</p>
        </header>

        <Gallery project={project} />

        <Section title="Visão geral">
          <p className="max-w-prose text-fg-2">{project.description}</p>
        </Section>

        {details?.problem && (
          <Section title="Problema">
            <p className="max-w-prose text-fg-2">{details.problem}</p>
          </Section>
        )}
        {details?.goal && (
          <Section title="Objetivo">
            <p className="max-w-prose text-fg-2">{details.goal}</p>
          </Section>
        )}
        {details?.solution && (
          <Section title="Solução implementada">
            <p className="max-w-prose text-fg-2">{details.solution}</p>
          </Section>
        )}
        {details?.features && details.features.length > 0 && (
          <Section title="Funcionalidades">
            <Features features={details.features} />
          </Section>
        )}
        {project.technologies.length > 0 && (
          <Section title="Tecnologias">
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
            </ul>
          </Section>
        )}
        {details?.decisions && details.decisions.length > 0 && (
          <Section title="Decisões técnicas">
            <dl className="grid gap-4 sm:grid-cols-2">
              {details.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="rounded-lg border border-line bg-white/[0.025] p-4"
                >
                  <dt className="text-small font-semibold text-fg">{decision.title}</dt>
                  <dd className="mt-1.5 text-small text-fg-2">{decision.description}</dd>
                </div>
              ))}
            </dl>
          </Section>
        )}
        {details?.challenges && details.challenges.length > 0 && (
          <Section title="Desafios técnicos">
            <BulletList items={details.challenges} />
          </Section>
        )}
        {details?.learnings && details.learnings.length > 0 && (
          <Section title="Aprendizados">
            <BulletList items={details.learnings} />
          </Section>
        )}
        {details?.involvement && (
          <Section title="Meu envolvimento">
            <p className="max-w-prose text-fg-2">{details.involvement}</p>
          </Section>
        )}

        {links.length > 0 && (
          <Section title="Links">
            <div className="flex flex-wrap gap-3">
              {links.map((link) => (
                <Button
                  key={link.url}
                  href={link.url}
                  external
                  variant="primary"
                  icon={link.github ? <BrandIcon id="github" /> : undefined}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          </Section>
        )}
      </div>
    </Modal>
  );
}
