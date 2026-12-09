import { Reveal } from '@/components/animations/Reveal';
import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { type JourneyState, journey, journeyStateLabels } from '@/data/journey';
import { cn } from '@/lib/cn';

const stateTone: Record<JourneyState, BadgeTone> = {
  base: 'cyan',
  'em-andamento': 'blue',
  proximo: 'dashed',
};

const markerStyle: Record<JourneyState, string> = {
  // color-mix gera cor opaca: a linha da timeline não aparece através do marcador
  base: 'border-violet/60 bg-[color-mix(in_srgb,var(--color-violet)_24%,var(--color-canvas))] text-fg',
  'em-andamento':
    'border-blue/60 bg-[color-mix(in_srgb,var(--color-blue)_20%,var(--color-canvas))] text-fg',
  proximo: 'border-dashed border-line-strong bg-canvas text-fg-2',
};

export function Journey() {
  return (
    <section id="jornada" aria-labelledby="jornada-titulo" className="section-y">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading id="jornada-titulo" title="Minha jornada">
              Etapas da minha evolução como desenvolvedor, na ordem em que foram acontecendo. Sem
              datas inventadas: o que importa é o caminho.
            </SectionHeading>
          </div>
        </div>

        <ol className="relative grid gap-6 lg:col-span-8 before:absolute before:bottom-4 before:left-[1.2rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-violet/60 before:via-line-strong before:to-transparent">
          {journey.map((step, index) => (
            <li key={step.id} className="relative pl-14">
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-0 top-1 inline-flex size-10 items-center justify-center rounded-full border font-display text-small font-semibold',
                  markerStyle[step.state],
                )}
              >
                {index + 1}
              </span>
              <Reveal>
                <div className="glass rounded-xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <h3 className="text-heading font-semibold text-fg">{step.title}</h3>
                    <Badge tone={stateTone[step.state]}>{journeyStateLabels[step.state]}</Badge>
                  </div>
                  <p className="mt-2 max-w-prose text-small text-fg-2">{step.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
