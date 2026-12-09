/**
 * Fonte única dos projetos. Para adicionar um projeto, acrescente um objeto em `projects`.
 * Nenhum componente precisa mudar. Só registre o que existe: status e funcionalidades honestos.
 *
 * Origem das informações de cada projeto (verificada nos repositórios em dez/2026):
 * - ExQuest: README, docs/PLANO_DE_EXECUCAO.md, docs/PENDENCIAS_DO_RESPONSAVEL.md, docs/adr/, código e testes.
 * - ModusWeb: pom.xml, application.properties, código-fonte, migração Flyway V1.
 */

export type ProjectCategory = 'backend' | 'frontend' | 'fullstack' | 'mobile' | 'estudos';

export type ProjectStatus =
  | 'em-desenvolvimento'
  | 'inicial'
  | 'estudo-continuo'
  | 'planejado'
  | 'concluido';

/** Estado de uma funcionalidade: o que existe, o que existe pela metade e o que falta. */
export type FeatureState = 'implementado' | 'parcial' | 'pendente';

/** Ilustração abstrata para projetos sem captura de tela (cards compactos usam só um ícone). */
export type ProjectArtKey = 'layers' | 'portfolio' | 'algorithms';

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ProjectFeature {
  title: string;
  description?: string;
  state: FeatureState;
}

export interface ProjectDetails {
  problem?: string;
  goal?: string;
  solution?: string;
  features?: ProjectFeature[];
  decisions?: Array<{ title: string; description: string }>;
  challenges?: string[];
  learnings?: string[];
  involvement?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Rótulo livre do status, quando a descrição padrão não for precisa. */
  statusNote?: string;
  technologies: string[];
  art?: ProjectArtKey;
  /** Captura principal (sempre real). Sem captura, o card usa a ilustração `art`. */
  image?: ProjectImage;
  gallery?: ProjectImage[];
  githubUrl?: string;
  liveUrl?: string;
  extraLinks?: ProjectLink[];
  featured: boolean;
  /** featured: bloco grande do bento; standard: card médio; compact: card enxuto. */
  layout: 'featured' | 'standard' | 'compact';
  highlights: string[];
  /** Sem `details`, o card não abre o painel de detalhes. */
  details?: ProjectDetails;
}

export const categoryLabels: Record<ProjectCategory, string> = {
  backend: 'Back-End',
  frontend: 'Front-End',
  fullstack: 'Full Stack',
  mobile: 'Mobile',
  estudos: 'Estudos e algoritmos',
};

export const statusLabels: Record<ProjectStatus, string> = {
  'em-desenvolvimento': 'Em desenvolvimento',
  inicial: 'Fase inicial',
  'estudo-continuo': 'Estudo contínuo',
  planejado: 'Planejado',
  concluido: 'Concluído',
};

export const statusHelp: Record<ProjectStatus, string> = {
  'em-desenvolvimento': 'Funciona e continua evoluindo.',
  inicial: 'Base construída, partes importantes ainda por fazer.',
  'estudo-continuo': 'Prática recorrente, sem versão final.',
  planejado: 'Ideia ou planejamento, sem código publicado.',
  concluido: 'Escopo entregue.',
};

const REAL_CAPTURE_NOTE = 'Captura da execução local, com dados de demonstração.';

export const projects: readonly Project[] = [
  {
    id: 'exquest',
    slug: 'exquest',
    title: 'ExQuest',
    tagline: 'Plataforma de estudos gamificada',
    shortDescription:
      'Questões comentadas, simulados com tempo, revisão espaçada, missões, competições e análise de desempenho em uma só plataforma.',
    description:
      'Aplicação web completa em Flask para praticar com questões e acompanhar a evolução do aprendizado. O servidor decide relógio, nota e ranking; XP e moedas passam por um ledger idempotente; a interface é renderizada no servidor, com política de segurança de conteúdo estrita.',
    category: 'fullstack',
    status: 'em-desenvolvimento',
    statusNote: 'Em desenvolvimento avançado',
    technologies: [
      'Python',
      'Flask',
      'SQLAlchemy',
      'Flask-Migrate',
      'SQLite',
      'PostgreSQL',
      'Flask-Login',
      'Jinja2',
      'JavaScript',
      'Apache ECharts',
      'KaTeX',
      'Docker',
      'Pytest',
      'Playwright',
      'GitHub Actions',
    ],
    featured: true,
    layout: 'featured',
    githubUrl: 'https://github.com/LGSFernandes/ExQuest',
    image: {
      src: '/images/projects/exquest-desempenho.webp',
      alt: 'Tela de análise de desempenho do ExQuest com indicadores de respostas, taxa de acerto, dias de estudo e XP.',
      caption: REAL_CAPTURE_NOTE,
      width: 1440,
      height: 900,
    },
    gallery: [
      {
        src: '/images/projects/exquest-desempenho.webp',
        alt: 'Tela de análise de desempenho do ExQuest com indicadores de respostas, taxa de acerto, dias de estudo e XP.',
        caption: `Análise de desempenho. ${REAL_CAPTURE_NOTE}`,
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/exquest-landing.webp',
        alt: 'Página inicial do ExQuest com um exemplo de folha de respostas.',
        caption: `Página inicial. ${REAL_CAPTURE_NOTE}`,
        width: 1440,
        height: 900,
      },
      {
        src: '/images/projects/exquest-questoes.webp',
        alt: 'Lista de questões do ExQuest com filtros por matéria e dificuldade.',
        caption: `Banco de questões. ${REAL_CAPTURE_NOTE}`,
        width: 1440,
        height: 900,
      },
    ],
    highlights: [
      'Servidor decide relógio, nota e ranking',
      'Carteira de moedas com ledger idempotente',
      'Mais de 200 testes automatizados passando',
    ],
    details: {
      problem:
        'Estudar por questões exige constância e organização: saber o que errou, o que revisar e como o desempenho evolui. Quando isso fica espalhado em vários lugares, o aluno perde o histórico e a motivação.',
      goal: 'Reunir prática, revisão e acompanhamento em um único lugar, usando gamificação (XP, sequência diária, missões e ranking) para incentivar a constância, com regras de negócio que não dependem do navegador.',
      solution:
        'Monólito Flask modular: application factory, 19 blueprints finos e uma camada de serviços com as regras (XP, carteira, correção, missões, competições, revisão). Persistência com SQLAlchemy 2 e migrações Alembic, SQLite por padrão e PostgreSQL opcional. A interface é HTML renderizado no servidor (Jinja2) com JavaScript progressivo, sem bundler e sem script ou estilo inline.',
      features: [
        {
          title: 'Questões comentadas com LaTeX',
          description:
            'Filtros por matéria e dificuldade, explicação após a resposta e fórmulas renderizadas com KaTeX local.',
          state: 'implementado',
        },
        {
          title: 'Simulados com tempo',
          description:
            'O início da prova e o prazo são gravados no servidor; a correção só acontece no envio.',
          state: 'implementado',
        },
        {
          title: 'Revisão espaçada',
          description: 'Erros entram numa fila de revisão (SM-2 simplificado).',
          state: 'implementado',
        },
        {
          title: 'Coleções e favoritos',
          state: 'implementado',
        },
        {
          title: 'Missões diárias e semanais',
          description: 'Progresso calculado a partir das respostas reais; resgate idempotente.',
          state: 'implementado',
        },
        {
          title: 'Competições e ranking',
          description:
            'Envio único, gabarito oculto até o fim, desempate por tempo; ranking geral e por matéria.',
          state: 'implementado',
        },
        {
          title: 'Análise de desempenho',
          description:
            'Filtros combináveis, comparação de períodos e detalhamento de erros, com gráficos Apache ECharts.',
          state: 'implementado',
        },
        {
          title: 'Loja de cosméticos, amigos e mensagens',
          description: 'Compra pela carteira de moedas; chat entre amigos e grupos por polling.',
          state: 'implementado',
        },
        {
          title: 'Painel administrativo',
          description: 'Gestão de questões e matérias, importação e exportação, moderação.',
          state: 'implementado',
        },
        {
          title: 'Planos Premium e pagamentos',
          description:
            'Mercado Pago e Stripe com webhook assinado e reconsulta ao provedor. Testado com respostas simuladas, ainda sem teste ponta a ponta com credenciais reais.',
          state: 'parcial',
        },
        {
          title: 'Build Docker e Compose validados em um host com Docker',
          description: 'Dockerfile e Compose existem; a imagem ainda não foi construída e testada.',
          state: 'pendente',
        },
        {
          title: 'Correção de respostas discursivas por IA',
          description: 'Hoje a correção é local, por similaridade de texto.',
          state: 'pendente',
        },
        {
          title: 'Auditoria de segurança completa e revisão jurídica dos termos',
          description:
            'Uma auditoria focada foi feita; a completa e os textos legais seguem pendentes.',
          state: 'pendente',
        },
      ],
      decisions: [
        {
          title: 'Monólito modular com camada de serviços',
          description:
            'Equipe pequena e deploy em uma máquina: simples de operar e de testar, com regras reutilizáveis entre missões, competições e loja.',
        },
        {
          title: 'Ledger imutável com chaves de idempotência',
          description:
            'Todo movimento de moedas e XP é um lançamento com chave única; repetir uma operação (clique duplo, webhook repetido) não concede nada em duplicidade.',
        },
        {
          title: 'O servidor decide relógio, nota e ranking',
          description:
            'Qualquer valor vindo do navegador pode ser forjado. O cronômetro no navegador é só cosmético.',
        },
        {
          title: 'Política de segurança de conteúdo estrita',
          description:
            'Sem script nem estilo inline. Valores dinâmicos passam por data-attributes aplicados via CSSOM; KaTeX e ECharts (em canvas) são servidos localmente.',
        },
        {
          title: 'Webhooks verificados e reconsultados',
          description:
            'O pagamento só é liberado após assinatura válida e consulta ao provedor, com conferência de valor e moeda.',
        },
        {
          title: 'Chat por polling (limite conhecido)',
          description:
            'Simples e robusto para uma máquina com gunicorn síncrono. Migrar para SSE ou WebSocket exigiria workers assíncronos e Redis.',
        },
      ],
      challenges: [
        'Concorrência: débitos e créditos sob corrida, cobertos por testes com várias threads.',
        'Migrações em banco legado com Alembic e SQLite, preservando os dados existentes.',
        'Gráficos e LaTeX sob CSP estrita: ECharts em canvas e KaTeX construindo DOM em vez de innerHTML.',
      ],
      learnings: [
        'Modelar dinheiro e recompensas com ledger e idempotência desde o início.',
        'Tratar segurança como requisito de projeto: CSRF, limitação de taxa, CSP e testes adversariais.',
        'Registrar decisões de arquitetura (ADRs) e pendências com honestidade, em vez de escondê-las.',
        'Testar em camadas: unidade e integração com pytest, fluxos reais com Playwright.',
      ],
      involvement:
        'Desenvolvimento individual.',
    },
  },
  {
    id: 'modusweb',
    slug: 'modusweb',
    title: 'ModusWeb',
    tagline: 'Marketplace de templates digitais',
    shortDescription:
      'API em Spring Boot para vender templates web: autenticação JWT, upload com moderação de conteúdo, pedidos e limite de requisições. Camada de controllers ainda em construção.',
    description:
      'Back-end de um marketplace de templates digitais, em Java 21 e Spring Boot. A base de dados, as regras de negócio e a segurança já existem; os endpoints REST e as telas ainda precisam ser implementados.',
    category: 'backend',
    status: 'inicial',
    statusNote: 'Fase inicial: regras prontas, endpoints por fazer',
    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'PostgreSQL',
      'Flyway',
      'JWT',
      'Ehcache',
      'Apache Tika',
      'Maven',
    ],
    art: 'layers',
    featured: false,
    layout: 'standard',
    githubUrl: 'https://github.com/LGSFernandes/ModusWeb',
    highlights: [
      'Esquema versionado com Flyway',
      'JWT stateless e BCrypt',
      'Limitador de requisições token bucket',
    ],
    details: {
      problem:
        'Quem cria templates web precisa de um lugar para vendê-los, e quem compra precisa de acesso seguro aos arquivos. Isso exige controle de papéis, validação de arquivos e registro do que acontece.',
      goal: 'Construir a base de um marketplace com papéis de usuário, vendedor e administrador, upload moderado e controle de acesso aos downloads.',
      solution:
        'Projeto Maven em camadas (models, repositories, services, security). O esquema é versionado com Flyway e validado pelo Hibernate (ddl-auto=validate). A API é stateless, com JWT e CORS configurável por variável de ambiente.',
      features: [
        {
          title: 'Modelo de dados e migração inicial',
          description: 'Usuários, papéis, categorias, templates e pedidos, com Flyway V1.',
          state: 'implementado',
        },
        {
          title: 'Autenticação stateless com JWT e BCrypt (custo 12)',
          description:
            'Filtro e serviço de JWT, regras de acesso por papel (usuário, vendedor e administrador).',
          state: 'implementado',
        },
        {
          title: 'Limitador de requisições',
          description: 'Token bucket thread-safe por IP, com limite mais rígido para login.',
          state: 'implementado',
        },
        {
          title: 'Serviços de templates, pedidos e usuários',
          description:
            'Vitrine com cache, upload, regras de compra (sem comprar o próprio template, sem compra duplicada) e auditoria.',
          state: 'implementado',
        },
        {
          title: 'Moderação de conteúdo',
          description:
            'Lista de bloqueio para textos e validação do tipo real do arquivo (Apache Tika e assinatura do ZIP).',
          state: 'implementado',
        },
        {
          title: 'Controllers REST (loja, autenticação, vendedor, admin)',
          description: 'As classes existem, mas ainda estão vazias.',
          state: 'pendente',
        },
        {
          title: 'Pagamento',
          description:
            'Pedidos pagos ficam pendentes; a integração com um gateway ainda não existe.',
          state: 'pendente',
        },
        {
          title: 'Interface web',
          description:
            'Os templates Thymeleaf são esqueletos, e a configuração de CORS já prevê um front-end em origem separada.',
          state: 'pendente',
        },
        {
          title: 'Testes automatizados',
          description: 'Hoje só existe o teste de contexto gerado pelo Spring Initializr.',
          state: 'pendente',
        },
      ],
      decisions: [
        {
          title: 'API stateless com JWT',
          description:
            'Sem sessão no servidor, com CORS limitado a uma origem definida por variável de ambiente.',
        },
        {
          title: 'Esquema versionado',
          description:
            'Flyway cria o esquema e o Hibernate apenas valida (ddl-auto=validate), evitando mudanças silenciosas no banco.',
        },
        {
          title: 'Moderação em camadas',
          description:
            'Texto e arquivo passam por verificações antes de qualquer armazenamento, com registro de auditoria.',
        },
        {
          title: 'Cache de vitrine com invalidação',
          description: 'Ehcache via JCache, invalidado a cada upload.',
        },
      ],
      learnings: [
        'Organizar um back-end em camadas com responsabilidades claras.',
        'Versionar o banco com migrações em vez de deixar o ORM alterar o esquema.',
        'Pensar em segurança de upload e de acesso desde a modelagem.',
      ],
      involvement:
        'Desenvolvimento individual.',
    },
  },
  {
    id: 'portfolio',
    slug: 'portfolio',
    title: 'Este portfólio',
    tagline: 'Site de página única',
    shortDescription:
      'Vite, React, TypeScript e Tailwind, com Design System próprio, animações que respeitam prefers-reduced-motion e testes unitários e E2E.',
    description:
      'O site que você está vendo. Foi construído para exercitar Front-End moderno com o mesmo cuidado de engenharia dos projetos Back-End: dados tipados e centralizados, componentes reutilizáveis, acessibilidade e testes.',
    category: 'frontend',
    status: 'em-desenvolvimento',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'Vitest', 'Playwright'],
    art: 'portfolio',
    featured: false,
    layout: 'standard',
    highlights: [
      'TypeScript strict',
      'Acessibilidade WCAG 2.2 AA como meta',
      'Dados separados da interface',
    ],
    details: {
      goal: 'Apresentar meu perfil e meus projetos com honestidade, em uma interface que seja rápida, acessível e fácil de manter.',
      solution:
        'SPA de página única sem roteador. Projetos, habilidades e jornada ficam em arquivos de dados tipados; adicionar um projeto não exige mexer em componentes.',
      features: [
        {
          title: 'Filtros de projetos, painel de detalhes e navegação com seção ativa',
          state: 'implementado',
        },
        {
          title: 'Copiar e-mail, formulário com validação (Zod) e envio opcional via Formspree',
          state: 'implementado',
        },
        {
          title: 'Testes unitários (Vitest) e E2E com verificação de acessibilidade (axe)',
          state: 'implementado',
        },
      ],
      decisions: [
        {
          title: 'Diálogo nativo <dialog>',
          description:
            'Foco, tecla Escape e inércia do fundo vêm do navegador, com menos código e menos risco de acessibilidade.',
        },
        {
          title: 'Tokens de design no CSS',
          description:
            'Cores, tipografia, raios e movimento em um só lugar (tokens.css), expostos como utilidades do Tailwind.',
        },
        {
          title: 'Movimento com transform e opacity',
          description: 'Tudo respeita prefers-reduced-motion e o conteúdo funciona sem animações.',
        },
      ],
      learnings: [
        'Aplicar acessibilidade e testes desde o início, não no fim.',
        'Separar dados de apresentação para manter o site fácil de evoluir.',
      ],
    },
  },
  {
    id: 'leetcode',
    slug: 'estudos-algoritmos',
    title: 'Estudos de algoritmos',
    tagline: 'Prática no LeetCode',
    shortDescription:
      'Resolução recorrente de problemas: estruturas de dados, algoritmos e análise de complexidade.',
    description:
      'Prática contínua de resolução de problemas no LeetCode, para fortalecer lógica, estruturas de dados, algoritmos e análise de complexidade.',
    category: 'estudos',
    status: 'estudo-continuo',
    technologies: ['Estruturas de dados', 'Algoritmos', 'Complexidade'],
    featured: false,
    layout: 'standard',
    art: 'algorithms',
    highlights: [],
    extraLinks: [{ label: 'Perfil no LeetCode', url: 'https://leetcode.com/u/LGSFernandes/' }],
  },
  {
    id: 'app-ru-uerj',
    slug: 'app-ru-uerj',
    title: 'App do Restaurante Universitário da UERJ',
    tagline: 'Aplicativo mobile',
    shortDescription:
      'Ideia de aplicativo mobile para o Restaurante Universitário da UERJ. Ainda em planejamento, sem código publicado.',
    description:
      'Ideia de aplicativo mobile para o Restaurante Universitário da UERJ. Ainda em planejamento, sem código publicado.',
    category: 'mobile',
    status: 'planejado',
    technologies: [],
    featured: false,
    layout: 'compact',
    highlights: [],
  },
  {
    id: 'bot-discord',
    slug: 'bot-discord',
    title: 'Bot de Discord',
    tagline: 'Moderação, economia e RolePlay',
    shortDescription:
      'Ideia de bot de Discord com sistemas de moderação, economia e RolePlay. Ainda em planejamento, sem código publicado.',
    description:
      'Ideia de bot de Discord com sistemas de moderação, economia e RolePlay. Ainda em planejamento, sem código publicado.',
    category: 'backend',
    status: 'planejado',
    technologies: [],
    featured: false,
    layout: 'compact',
    highlights: [],
  },
];

export function filterProjects(
  list: readonly Project[],
  category: ProjectCategory | 'todos',
): Project[] {
  return category === 'todos' ? [...list] : list.filter((project) => project.category === category);
}

/** Um projeto abre o painel de detalhes somente se tiver conteúdo real para mostrar. */
export function hasDetails(project: Project): boolean {
  return project.details !== undefined;
}
