import { m } from 'motion/react';
import { useState } from 'react';
import { SkillCard } from '@/components/cards/SkillCard';
import { GlassCard } from '@/components/ui/GlassCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  levelHelp,
  levelLabels,
  levelOrder,
  type SkillLevel,
  skillCategories,
} from '@/data/skills';
import { cn } from '@/lib/cn';

type Filter = SkillLevel | 'todas';

export function Skills() {
  const [level, setLevel] = useState<Filter>('todas');

  const categories = skillCategories
    .map((category) => ({
      ...category,
      skills:
        level === 'todas' ? category.skills : category.skills.filter((s) => s.level === level),
    }))
    .filter((category) => category.skills.length > 0);

  const total = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);
  const countFor = (option: Filter) =>
    option === 'todas'
      ? total
      : skillCategories.reduce(
          (sum, c) => sum + c.skills.filter((s) => s.level === option).length,
          0,
        );

  return (
    <section id="habilidades" aria-labelledby="habilidades-titulo" className="section-y">
      <div className="container-page">
        <SectionHeading id="habilidades-titulo" title="Habilidades">
          Organizadas por área e por nível de uso, sem porcentagens: o que já usei de verdade em
          projetos e o que ainda estou aprendendo.
        </SectionHeading>

        <div className="mt-10 flex flex-col gap-3">
          <fieldset className="flex min-w-0 flex-wrap gap-2">
            <legend className="sr-only">Filtrar habilidades por nível</legend>
            {(['todas', ...levelOrder] as Filter[]).map((option) => {
              const pressed = level === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setLevel(option)}
                  className={cn(
                    'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-small font-medium transition-[background-color,border-color,color] duration-250',
                    pressed
                      ? 'border-violet/60 bg-violet/15 text-fg'
                      : 'border-line-strong bg-white/[0.03] text-fg-2 hover:border-violet/40 hover:text-fg',
                  )}
                >
                  {option === 'todas' ? 'Todas' : levelLabels[option]}
                  <span className={cn('text-meta', pressed ? 'text-violet-soft' : 'text-fg-3')}>
                    {countFor(option)}
                  </span>
                </button>
              );
            })}
          </fieldset>
          <p role="status" className="min-h-[1.55em] text-small text-fg-3">
            {level === 'todas'
              ? 'Escolha um nível para ver só as tecnologias dessa etapa.'
              : `${levelLabels[level]}: ${levelHelp[level]}`}
          </p>
        </div>

        <m.div
          key={level}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 grid items-start gap-5 lg:grid-cols-2"
        >
          {categories.map((category) => (
            <GlassCard key={category.id} as="section" className="p-5 sm:p-6">
              <h3 className="text-heading font-semibold text-fg">{category.title}</h3>
              <p className="mt-1.5 text-small text-fg-2">{category.description}</p>
              <ul className="mt-5 grid gap-3">
                {category.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </ul>
            </GlassCard>
          ))}
        </m.div>
      </div>
    </section>
  );
}
