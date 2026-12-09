import { describe, expect, it } from 'vitest';
import { profile, socialLinks } from '@/data/profile';
import { filterProjects, hasDetails, projects } from '@/data/projects';
import { skillCategories } from '@/data/skills';

describe('dados dos projetos', () => {
  it('usa ids e slugs únicos', () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it('destaca exatamente um projeto: o ExQuest', () => {
    const featured = projects.filter((p) => p.featured);
    expect(featured).toHaveLength(1);
    expect(featured[0]?.id).toBe('exquest');
    expect(featured[0]?.layout).toBe('featured');
  });

  it('só aponta repositórios do próprio GitHub, por https', () => {
    for (const project of projects) {
      if (project.githubUrl) {
        expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/LGSFernandes\/[\w.-]+$/);
      }
    }
  });

  it('não marca como concluído nenhum projeto sem evidência', () => {
    expect(projects.filter((p) => p.status === 'concluido')).toEqual([]);
  });

  it('projetos planejados não têm código nem demonstração publicados', () => {
    for (const project of projects.filter((p) => p.status === 'planejado')) {
      expect(project.githubUrl).toBeUndefined();
      expect(project.liveUrl).toBeUndefined();
    }
  });

  it('não mostra seções vazias nos detalhes', () => {
    for (const project of projects.filter(hasDetails)) {
      const d = project.details;
      for (const value of Object.values(d ?? {})) {
        if (Array.isArray(value)) expect(value.length).toBeGreaterThan(0);
        else expect((value as string).trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('todas as capturas de tela têm texto alternativo', () => {
    for (const project of projects) {
      for (const image of [project.image, ...(project.gallery ?? [])]) {
        if (image) expect(image.alt.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('filtra por categoria e devolve tudo em "todos"', () => {
    expect(filterProjects(projects, 'todos')).toHaveLength(projects.length);
    expect(filterProjects(projects, 'estudos').every((p) => p.category === 'estudos')).toBe(true);
    expect(filterProjects([], 'backend')).toEqual([]);
  });
});

describe('perfil e habilidades', () => {
  it('links sociais usam https e identificam o perfil real', () => {
    for (const link of socialLinks) expect(link.url).toMatch(/^https:\/\//);
    expect(socialLinks.find((l) => l.id === 'github')?.url).toBe('https://github.com/LGSFernandes');
  });

  it('o e-mail do perfil é válido', () => {
    expect(profile.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });

  it('habilidades não usam porcentagens e têm nível qualitativo', () => {
    const levels = new Set(['pratica', 'projetos', 'desenvolvimento', 'estudo']);
    const all = skillCategories.flatMap((c) => c.skills);
    expect(all.length).toBeGreaterThan(0);
    for (const skill of all) expect(levels.has(skill.level)).toBe(true);
  });
});
