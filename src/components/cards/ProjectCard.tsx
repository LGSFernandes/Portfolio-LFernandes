import { ArrowUpRight, Bot, Braces, Check, type LucideIcon, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { Button } from '@/components/ui/Button';
import { categoryLabels, hasDetails, type Project, type ProjectCategory } from '@/data/projects';
import { useCardPointer } from '@/hooks/useCardPointer';
import { cn } from '@/lib/cn';
import { ProjectArt } from './ProjectArt';
import { StatusBadge } from './StatusBadge';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project, trigger: HTMLElement) => void;
  /** Chamado no hover/foco para baixar o painel de detalhes antes do clique. */
  onIntent?: () => void;
}

const compactIcons: Partial<Record<ProjectCategory, LucideIcon>> = {
  estudos: Braces,
  mobile: Smartphone,
  backend: Bot,
};

const spans: Record<Project['layout'], string> = {
  featured: 'md:col-span-2 lg:col-span-12',
  standard: 'lg:col-span-4',
  compact: 'md:col-span-1 lg:col-span-6',
};

/** Classes de posição do item no grid bento (aplicadas pelo <li> que envolve o card). */
export function projectSpan(layout: Project['layout']): string {
  return spans[layout];
}

function TechChips({ items, limit }: { items: string[]; limit: number }) {
  if (items.length === 0) return null;
  const shown = items.slice(0, limit);
  const rest = items.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologias">
      {shown.map((tech) => (
        <li key={tech}>
          <Badge className="transition-colors duration-250 group-hover:border-violet/30 group-hover:text-fg">
            {tech}
          </Badge>
        </li>
      ))}
      {rest > 0 && (
        <li>
          <Badge tone="dashed">+{rest}</Badge>
        </li>
      )}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.githubUrl && { label: 'GitHub', url: project.githubUrl, brand: true },
    project.liveUrl && { label: 'Demonstração', url: project.liveUrl, brand: false },
    ...(project.extraLinks ?? []).map((link) => ({ ...link, brand: false })),
  ].filter((link): link is { label: string; url: string; brand: boolean } => Boolean(link));
  if (links.length === 0) return null;
  return (
    <div className="relative z-10 flex flex-wrap gap-2">
      {links.map((link) => (
        <Button
          key={link.url}
          href={link.url}
          external
          variant="secondary"
          className="min-h-11"
          icon={link.brand ? <BrandIcon id="github" /> : undefined}
          iconEnd={<ArrowUpRight aria-hidden="true" />}
        >
          {link.label}
        </Button>
      ))}
    </div>
  );
}

export function ProjectCard({ project, onOpen, onIntent }: ProjectCardProps) {
  const pointer = useCardPointer(project.layout === 'featured' ? 1.2 : 2.6);
  const openable = hasDetails(project);
  const featured = project.layout === 'featured';
  const compact = project.layout === 'compact';
  const CompactIcon = compactIcons[project.category] ?? Braces;

  const title = openable ? (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={(event) => onOpen(project, event.currentTarget)}
      onPointerEnter={onIntent}
      onFocus={onIntent}
      className="text-left after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-offset-[-3px]"
    >
      {project.title}
    </button>
  ) : (
    project.title
  );

  const media = project.image ? (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden bg-canvas-2',
        featured && 'lg:col-span-7 lg:aspect-auto lg:min-h-[26rem]',
      )}
    >
      <img
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        loading={featured ? 'eager' : 'lazy'}
        decoding="async"
        className={cn(
          'size-full object-cover object-left-top transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]',
          featured && 'lg:absolute lg:inset-0',
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/50 via-transparent to-transparent" />
    </div>
  ) : project.art && !compact ? (
    <ProjectArt art={project.art} />
  ) : null;

  return (
    <article
      {...pointer}
      className={cn(
        'card-fx glass group relative flex h-full flex-col overflow-hidden rounded-xl',
        featured && 'lg:grid lg:grid-cols-12',
        compact && project.status === 'planejado' && 'border-dashed',
      )}
    >
      {media}
      <div
        className={cn(
          'flex flex-1 flex-col gap-4 p-5 sm:p-6',
          featured && 'lg:col-span-5 lg:p-8',
          compact && 'gap-3 sm:p-5',
        )}
      >
        <div className="flex items-start justify-between gap-3">
          {compact && (
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-white/[0.04] text-fg-2">
              <CompactIcon aria-hidden="true" className="size-5" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-small text-fg-3">
              {project.tagline}
              <span className="sr-only">. Categoria: {categoryLabels[project.category]}</span>
            </p>
            <h3
              className={cn('mt-1 font-semibold text-fg', featured ? 'text-title' : 'text-heading')}
            >
              {title}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} />
          <Badge>{categoryLabels[project.category]}</Badge>
          {featured && (
            <Badge tone="violet" icon={<Check aria-hidden="true" />}>
              Em destaque
            </Badge>
          )}
        </div>

        <p className="text-small text-fg-2">{project.shortDescription}</p>

        {featured && project.highlights.length > 0 && (
          <ul className="grid gap-1.5 text-small text-fg">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-cyan" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        <TechChips items={project.technologies} limit={featured ? 8 : 4} />

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
          <ProjectLinks project={project} />
          {openable && (
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-1 text-small font-medium text-violet-soft transition-transform duration-250 group-hover:translate-x-0.5"
            >
              Ver detalhes
              <ArrowUpRight className="size-4" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
