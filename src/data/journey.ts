/**
 * Etapas da trajetória. Sem datas: a ordem é a da evolução, não um calendário.
 * `state` indica onde estou em cada etapa.
 */
export type JourneyState = 'base' | 'em-andamento' | 'proximo';

export interface JourneyStep {
  id: string;
  title: string;
  description: string;
  state: JourneyState;
}

export const journeyStateLabels: Record<JourneyState, string> = {
  base: 'Base construída',
  'em-andamento': 'Em andamento',
  proximo: 'Próximo passo',
};

export const journey: readonly JourneyStep[] = [
  {
    id: 'formacao',
    title: 'Ciência da Computação na UERJ',
    description:
      'A graduação sustenta tudo: lógica, estruturas de dados, bancos de dados e a forma de pensar sistemas.',
    state: 'em-andamento',
  },
  {
    id: 'algoritmos',
    title: 'Algoritmos e estruturas de dados',
    description:
      'Resolução de problemas no LeetCode para treinar raciocínio, análise de complexidade e clareza no código.',
    state: 'em-andamento',
  },
  {
    id: 'backend',
    title: 'Back-End com Python e Java',
    description:
      'ExQuest, em Python e Flask, e ModusWeb, em Java e Spring Boot: APIs, regras de negócio, persistência e segurança.',
    state: 'base',
  },
  {
    id: 'qualidade',
    title: 'Qualidade e engenharia',
    description:
      'Testes automatizados, migrações de banco, integração contínua, decisões de arquitetura documentadas e atenção à segurança.',
    state: 'base',
  },
  {
    id: 'frontend',
    title: 'Expansão para o Front-End',
    description:
      'Do HTML, CSS e JavaScript do ExQuest para React, TypeScript e Tailwind, com acessibilidade e desempenho no centro.',
    state: 'em-andamento',
  },
  {
    id: 'fullstack',
    title: 'Aplicações Full Stack completas',
    description:
      'Conectar API e interface em produtos de ponta a ponta, com Next.js como próximo estudo.',
    state: 'proximo',
  },
];
