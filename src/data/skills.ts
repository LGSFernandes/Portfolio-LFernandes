/**
 * Habilidades por categoria. Sem porcentagens: cada item informa o nível de forma qualitativa
 * e diz onde a tecnologia foi de fato usada. Só entra aqui o que tem evidência em projeto ou estudo.
 */
export type SkillLevel = 'pratica' | 'projetos' | 'desenvolvimento' | 'estudo';

export type TechIconKey =
  | 'python'
  | 'flask'
  | 'sqlalchemy'
  | 'java'
  | 'springboot'
  | 'jwt'
  | 'rest'
  | 'postgresql'
  | 'sqlite'
  | 'redis'
  | 'modeling'
  | 'css'
  | 'javascript'
  | 'react'
  | 'typescript'
  | 'nextjs'
  | 'tailwind'
  | 'git'
  | 'docker'
  | 'tests'
  | 'e2e'
  | 'security'
  | 'aws';

export interface Skill {
  name: string;
  icon: TechIconKey;
  level: SkillLevel;
  /** Onde e como foi usada, em uma frase curta. */
  context: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export const levelLabels: Record<SkillLevel, string> = {
  pratica: 'Experiência prática',
  projetos: 'Usado em projetos',
  desenvolvimento: 'Em desenvolvimento',
  estudo: 'Em estudo',
};

export const levelHelp: Record<SkillLevel, string> = {
  pratica: 'Uso recorrente, com código e testes publicados no GitHub.',
  projetos: 'Já aplicado em um projeto, com uso ainda menos consolidado.',
  desenvolvimento: 'Sendo aplicado agora em um projeto em andamento.',
  estudo: 'Em aprendizado, ainda sem projeto publicado.',
};

export const levelOrder: readonly SkillLevel[] = [
  'pratica',
  'projetos',
  'desenvolvimento',
  'estudo',
];

export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'backend',
    title: 'Back-End e sistemas',
    description: 'Onde estão meu maior interesse e a maior parte do código que escrevi.',
    skills: [
      {
        name: 'Python',
        icon: 'python',
        level: 'pratica',
        context:
          'Linguagem principal do ExQuest, com regras de negócio em serviços e testes com Pytest.',
      },
      {
        name: 'Flask',
        icon: 'flask',
        level: 'pratica',
        context: 'ExQuest: application factory, blueprints, Flask-Login, CSRF e limitação de taxa.',
      },
      {
        name: 'SQLAlchemy',
        icon: 'sqlalchemy',
        level: 'pratica',
        context: 'ExQuest: modelos, consultas e migrações com Alembic.',
      },
      {
        name: 'Java',
        icon: 'java',
        level: 'desenvolvimento',
        context: 'ModusWeb: serviços, segurança e modelo de dados em Java 21.',
      },
      {
        name: 'Spring Boot',
        icon: 'springboot',
        level: 'desenvolvimento',
        context:
          'ModusWeb: Spring Security, Data JPA, validação e cache. Controllers ainda por fazer.',
      },
      {
        name: 'JWT e controle de acesso',
        icon: 'jwt',
        level: 'desenvolvimento',
        context: 'ModusWeb: autenticação stateless e rotas protegidas por papel.',
      },
      {
        name: 'APIs REST',
        icon: 'rest',
        level: 'desenvolvimento',
        context:
          'ModusWeb: desenho das rotas e da segurança da API. Endpoints ainda em construção.',
      },
      {
        name: 'Segurança de aplicações',
        icon: 'security',
        level: 'projetos',
        context:
          'ExQuest: CSP estrita, CSRF, validação de upload, webhooks assinados e testes adversariais.',
      },
    ],
  },
  {
    id: 'dados',
    title: 'Banco de dados',
    description: 'Modelagem, persistência e evolução segura do esquema.',
    skills: [
      {
        name: 'PostgreSQL',
        icon: 'postgresql',
        level: 'desenvolvimento',
        context: 'Banco do ModusWeb, com esquema versionado por Flyway; opcional no ExQuest.',
      },
      {
        name: 'SQLite',
        icon: 'sqlite',
        level: 'pratica',
        context: 'Banco padrão do ExQuest, em desenvolvimento e nos testes.',
      },
      {
        name: 'Modelagem e migrações',
        icon: 'modeling',
        level: 'pratica',
        context:
          'ExQuest: ledger idempotente, índices e migrações testadas em cópia de banco real.',
      },
      {
        name: 'Redis',
        icon: 'redis',
        level: 'projetos',
        context: 'ExQuest: cache e armazenamento do limitador de taxa, de forma opcional.',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Front-End',
    description: 'Em expansão: da base da web às ferramentas modernas.',
    skills: [
      {
        name: 'HTML e CSS',
        icon: 'css',
        level: 'pratica',
        context: 'ExQuest: sistema de design com tokens, camadas CSS, temas e responsividade.',
      },
      {
        name: 'JavaScript',
        icon: 'javascript',
        level: 'pratica',
        context: 'ExQuest: JavaScript progressivo sem bundler, filtros vivos e gráficos.',
      },
      {
        name: 'React',
        icon: 'react',
        level: 'desenvolvimento',
        context: 'Este portfólio: componentes, hooks e dados tipados.',
      },
      {
        name: 'TypeScript',
        icon: 'typescript',
        level: 'desenvolvimento',
        context: 'Este portfólio, com configuração strict.',
      },
      {
        name: 'Tailwind CSS',
        icon: 'tailwind',
        level: 'desenvolvimento',
        context: 'Este portfólio: tokens de design expostos como utilidades.',
      },
      {
        name: 'Next.js',
        icon: 'nextjs',
        level: 'estudo',
        context: 'Estudando como próximo passo para aplicações Full Stack.',
      },
    ],
  },
  {
    id: 'ferramentas',
    title: 'Ferramentas e qualidade',
    description: 'O que sustenta o código no dia a dia.',
    skills: [
      {
        name: 'Git e GitHub',
        icon: 'git',
        level: 'pratica',
        context: 'Todos os projetos versionados, com integração contínua no GitHub Actions.',
      },
      {
        name: 'Testes automatizados',
        icon: 'tests',
        level: 'pratica',
        context: 'ExQuest: mais de 200 testes com Pytest. Este portfólio: Vitest.',
      },
      {
        name: 'Playwright',
        icon: 'e2e',
        level: 'projetos',
        context:
          'Testes E2E do ExQuest e deste portfólio, incluindo verificação de acessibilidade.',
      },
      {
        name: 'Docker',
        icon: 'docker',
        level: 'projetos',
        context:
          'ExQuest: Dockerfile e Compose escritos. O build ainda será validado num host com Docker.',
      },
      {
        name: 'AWS (Cloud Computing)',
        icon: 'aws',
        level: 'projetos',
        context:
          'Conhecimentos em computação em nuvem, infraestrutura, serviços AWS e fundamentos de deploy e escalabilidade.',
      },
    ],
  },
];
