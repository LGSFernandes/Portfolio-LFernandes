import { GraduationCap, Layers, type LucideIcon, MapPin, RefreshCw, Server } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { profile } from '@/data/profile';

const blocks: Array<{ title: string; text: string; icon: LucideIcon }> = [
  {
    title: 'Minha trajetória',
    text: 'Estudo Ciência da Computação na UERJ e aprendo na prática: projetos, resolução de problemas e muito código escrito, testado e reescrito.',
    icon: GraduationCap,
  },
  {
    title: 'Foco em Back-End',
    text: 'Gosto de lógica, regras de negócio, APIs, persistência de dados e da arquitetura que mantém um sistema organizado.',
    icon: Server,
  },
  {
    title: 'Evolução Full Stack',
    text: 'Estou ampliando meus conhecimentos para interfaces, componentes, experiência do usuário e tecnologias modernas de Front-End.',
    icon: Layers,
  },
  {
    title: 'Aprendizado contínuo',
    text: 'Algoritmos, estruturas de dados, testes, boas práticas e experimentação com novas tecnologias.',
    icon: RefreshCw,
  },
];

const principles = [
  'Entender o problema antes de escrever a solução.',
  'Código legível, fácil de manter e de testar.',
  'Arquitetura que acompanha o crescimento do sistema.',
  'Aplicações com propósito e utilidade reais.',
];

const facts = [
  { label: 'Formação', value: `${profile.course}, ${profile.institution}` },
  { label: 'Localização', value: profile.location },
  { label: 'Foco atual', value: 'Back-End, evoluindo para Full Stack' },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="section-y">
      <div className="container-page">
        <SectionHeading id="sobre-titulo" title="Sobre mim">
          Um desenvolvedor em formação que gosta de entender como as coisas funcionam por dentro e
          de construir aplicações que realmente sirvam para alguma coisa.
        </SectionHeading>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Reveal className="lg:col-span-5">
            <GlassCard strong className="grid h-full gap-7 p-6 sm:p-7">
              <ul className="grid gap-4">
                {facts.map((fact, index) => (
                  <li key={fact.label} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-canvas/50 text-violet-soft">
                      {index === 1 ? (
                        <MapPin aria-hidden="true" className="size-4" />
                      ) : (
                        <GraduationCap aria-hidden="true" className="size-4" />
                      )}
                    </span>
                    <div>
                      <p className="text-meta text-fg-3">{fact.label}</p>
                      <p className="text-small font-medium text-fg">{fact.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div>
                <h3 className="text-heading font-semibold text-fg">Como eu penso</h3>
                <ul className="mt-4 grid gap-3">
                  {principles.map((principle) => (
                    <li key={principle} className="flex gap-3 text-small text-fg-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-violet"
                      />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {blocks.map((block, index) => (
              <li key={block.title}>
                <Reveal delay={index * 0.06} className="h-full">
                  <GlassCard className="h-full p-6 transition-[border-color,transform] duration-250 hover:-translate-y-0.5 hover:border-violet/40">
                    <span className="inline-flex size-11 items-center justify-center rounded-lg border border-line-strong bg-canvas/50 text-violet-soft">
                      <block.icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="mt-5 text-heading font-semibold text-fg">{block.title}</h3>
                    <p className="mt-2 text-small text-fg-2">{block.text}</p>
                  </GlassCard>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
