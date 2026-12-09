/**
 * Dados pessoais e textos principais do site.
 * Para personalizar nome, e-mail, links ou textos do Hero, edite apenas este arquivo.
 */
export interface SocialLinkData {
  id: 'github' | 'leetcode' | 'linkedin';
  label: string;
  url: string;
  handle: string;
}

export const profile = {
  name: 'Luckas Fernandes',
  firstName: 'Luckas',
  monogram: 'LF',
  location: 'Rio de Janeiro, RJ, Brasil',
  course: 'Ciência da Computação',
  institution: 'UERJ',
  institutionFull: 'Universidade do Estado do Rio de Janeiro',
  email: 'luckas.fernandes14@gmail.com',
  siteTitle: 'Luckas Fernandes | Desenvolvedor Back-End & Full Stack em evolução',
  hero: {
    eyebrow: 'OLÁ, EU SOU',
    headline: 'Desenvolvendo soluções com lógica, estrutura e propósito.',
    subtitle:
      'Estudante de Ciência da Computação na UERJ, com foco em desenvolvimento Back-End e em constante evolução para construir experiências Full Stack.',
    complement:
      'Gosto de transformar problemas em soluções bem estruturadas, explorando programação, arquitetura de sistemas, APIs, banco de dados e tecnologias modernas.',
  },
  contact: {
    title: 'Vamos construir algo interessante?',
    text: 'Estou aberto a trocar conhecimento, colaborar em projetos e conversar sobre tecnologia, desenvolvimento de software e novas oportunidades.',
  },
  footerNote: 'Desenvolvido por LFernandes',
} as const;

export const socialLinks: readonly SocialLinkData[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/LGSFernandes',
    handle: 'LGSFernandes',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    url: 'https://leetcode.com/u/LGSFernandes/',
    handle: 'LGSFernandes',
  },
  // Endereço confirmado no README do perfil do GitHub. Para ocultar, apague este item.
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/luckas-guylherme-souto-da-cunha-fernandes-8b9b16345/',
    handle: 'Luckas Fernandes',
  },
];

export function getSocialLink(id: SocialLinkData['id']): SocialLinkData {
  const link = socialLinks.find((item) => item.id === id);
  if (!link) throw new Error(`Link social não encontrado: ${id}`);
  return link;
}

export interface NavItem {
  id: string;
  label: string;
}

/** Ordem e rótulos da navegação. Os ids precisam coincidir com os ids das seções. */
export const navItems: readonly NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'jornada', label: 'Jornada' },
  { id: 'contato', label: 'Contato' },
];
