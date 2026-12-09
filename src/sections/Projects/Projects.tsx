import { ChevronDown, Info } from 'lucide-react';
import { m, type Variants } from 'motion/react';
import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { ProjectCard, projectSpan } from '@/components/cards/ProjectCard';
import { StatusBadge } from '@/components/cards/StatusBadge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  categoryLabels,
  filterProjects,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
  projects,
  statusHelp,
  statusLabels,
} from '@/data/projects';
import { cn } from '@/lib/cn';
import { EmptyProjects } from './EmptyProjects';

const loadDialog = () => import('@/components/cards/ProjectDialog');
const ProjectDialog = lazy(loadDialog);

type Filter = ProjectCategory | 'todos';
const filterOrder: Filter[] = ['todos', 'backend', 'frontend', 'fullstack', 'mobile', 'estudos'];
const filterLabel = (filter: Filter) => (filter === 'todos' ? 'Todos' : categoryLabels[filter]);

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const cell: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

interface ProjectsProps {
  /** Permite testar com outra lista; por padrão usa os dados reais. */
  items?: readonly Project[];
}

export function Projects({ items = projects }: ProjectsProps) {
  const [filter, setFilter] = useState<Filter>('todos');
  const [selected, setSelected] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const visible = filterProjects(items, filter);
  const usedStatuses = [...new Set(items.map((project) => project.status))];

  const open = useCallback((project: Project, from: HTMLElement) => {
    trigger.current = from;
    setSelected(project);
  }, []);

  const close = useCallback(() => {
    setSelected(null);
    const from = trigger.current;
    // Devolve o foco ao botão que abriu o painel (o <dialog> não faz isso em todo navegador)
    requestAnimationFrame(() => {
      if (from?.isConnected) from.focus();
    });
  }, []);

  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="section-y">
      <div className="container-page">
        <SectionHeading id="projetos-titulo" title="Projetos">
          Cada projeto mostra o que existe de verdade: o status real, as funcionalidades
          implementadas e o que ainda está por fazer.
        </SectionHeading>

        <div className="mt-10 flex flex-col gap-3">
          <fieldset className="flex min-w-0 flex-wrap gap-2">
            <legend className="sr-only">Filtrar projetos por categoria</legend>
            {filterOrder.map((option) => {
              const count = filterProjects(items, option).length;
              const pressed = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setFilter(option)}
                  className={cn(
                    'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-small font-medium transition-[background-color,border-color,color] duration-250',
                    pressed
                      ? 'border-violet/60 bg-violet/15 text-fg'
                      : 'border-line-strong bg-white/[0.03] text-fg-2 hover:border-violet/40 hover:text-fg',
                  )}
                >
                  {filterLabel(option)}
                  <span className={cn('text-meta', pressed ? 'text-violet-soft' : 'text-fg-3')}>
                    {count}
                  </span>
                </button>
              );
            })}
          </fieldset>
          <p role="status" className="text-small text-fg-3">
            {visible.length === 1 ? '1 projeto' : `${visible.length} projetos`}
            {filter !== 'todos' && ` em ${filterLabel(filter)}`}
          </p>
        </div>

        <div className="mt-6">
          {visible.length === 0 ? (
            <EmptyProjects categoryLabel={filterLabel(filter)} onReset={() => setFilter('todos')} />
          ) : (
            <m.ul
              key={filter}
              variants={list}
              initial="hidden"
              animate="show"
              className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5"
            >
              {visible.map((project) => (
                <m.li key={project.id} variants={cell} className={projectSpan(project.layout)}>
                  <ProjectCard project={project} onOpen={open} onIntent={loadDialog} />
                </m.li>
              ))}
            </m.ul>
          )}
        </div>

        <details className="group mt-8 max-w-2xl text-small text-fg-2">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-fg-2 hover:text-fg [&::-webkit-details-marker]:hidden">
            <Info aria-hidden="true" className="size-4" />
            Como ler os status
            <ChevronDown
              aria-hidden="true"
              className="size-4 transition-transform duration-250 group-open:rotate-180"
            />
          </summary>
          <dl className="mt-3 grid gap-3">
            {usedStatuses.map((status: ProjectStatus) => (
              <div key={status} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <dt>
                  <StatusBadge status={status} label={statusLabels[status]} />
                </dt>
                <dd>{statusHelp[status]}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>

      {selected && (
        <Suspense fallback={null}>
          <ProjectDialog key={selected.id} project={selected} onClose={close} />
        </Suspense>
      )}
    </section>
  );
}
