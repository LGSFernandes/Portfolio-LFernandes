import { BadgeCheck, BookOpen, FolderGit2, Hammer, type LucideIcon } from 'lucide-react';
import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { TechIcon } from '@/components/ui/TechIcon';
import { levelLabels, type Skill, type SkillLevel } from '@/data/skills';

const levelConfig: Record<SkillLevel, { tone: BadgeTone; icon: LucideIcon }> = {
  pratica: { tone: 'cyan', icon: BadgeCheck },
  projetos: { tone: 'blue', icon: FolderGit2 },
  desenvolvimento: { tone: 'violet', icon: Hammer },
  estudo: { tone: 'dashed', icon: BookOpen },
};

export function SkillCard({ skill }: { skill: Skill }) {
  const { tone, icon: LevelIcon } = levelConfig[skill.level];
  return (
    <li className="group flex gap-3.5 rounded-lg border border-line bg-white/[0.025] p-4 transition-[border-color,background-color,transform] duration-250 hover:-translate-y-0.5 hover:border-violet/40 hover:bg-white/[0.05]">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-line-strong bg-canvas/50 text-fg-2 transition-colors duration-250 group-hover:text-violet-soft">
        <TechIcon name={skill.icon} className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <h4 className="text-small font-semibold text-fg">{skill.name}</h4>
          <Badge tone={tone} icon={<LevelIcon aria-hidden="true" />}>
            {levelLabels[skill.level]}
          </Badge>
        </div>
        <p className="mt-1.5 text-small text-fg-2">{skill.context}</p>
      </div>
    </li>
  );
}
