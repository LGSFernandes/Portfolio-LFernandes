# Luckas Fernandes — Portfólio

Portfólio pessoal de **Luckas Fernandes**, estudante de Ciência da Computação na Universidade do Estado do Rio de Janeiro (UERJ). O site reúne minha apresentação, projetos, habilidades e trajetória, com foco atual em desenvolvimento Back-End e evolução para Full Stack.

A proposta foi criar uma experiência que tivesse personalidade visual sem deixar a parte técnica em segundo plano: uma interface escura, navegação direta, conteúdo organizado e informações apresentadas com transparência sobre o estágio de cada projeto.

<p align="center">
  <img src="docs/screenshots/desktop-inicio.png" alt="Página inicial do portfólio em uma tela desktop" width="100%" />
</p>

## Visão geral

O portfólio é uma aplicação web de página única. A navegação conecta seis áreas principais:

- **Início:** apresentação e direcionamento para projetos e contato.
- **Sobre:** interesses, foco de estudo e forma de trabalhar.
- **Projetos:** trabalhos, estudos e iniciativas em diferentes estágios.
- **Habilidades:** tecnologias organizadas por área e contexto de uso.
- **Jornada:** etapas da minha evolução acadêmica e técnica.
- **Contato:** canais para conversar sobre tecnologia, colaboração e oportunidades.

A interface foi pensada para funcionar tanto como uma apresentação rápida para quem está conhecendo meu trabalho quanto como uma vitrine para explorar os projetos com mais calma.

## Experiência e funcionalidades

### Navegação e apresentação

- Cabeçalho fixo com indicador da seção atual.
- Menu adaptado para telas menores.
- Atalho para pular diretamente ao conteúdo principal.
- Composição visual própria no início, inspirada em código e arquitetura de sistemas.
- Rolagem e transições suaves entre as seções.

### Projetos

<p align="center">
  <img src="docs/screenshots/desktop-projetos.png" alt="Seção de projetos com ExQuest em destaque e cards para outros trabalhos" width="100%" />
</p>

- Cards em uma composição Bento Grid, com tamanhos que variam conforme a relevância e o conteúdo.
- Filtros por categoria: Back-End, Front-End, Full Stack, Mobile e estudos/algoritmos.
- Tecnologias, destaques e situação de cada projeto apresentados nos cards.
- Painel de detalhes com contexto, objetivo, solução, funcionalidades e aprendizados quando essas informações estão disponíveis.
- Galeria de imagens para projetos que possuem capturas reais.

### Habilidades

As tecnologias aparecem agrupadas por área, acompanhadas do contexto em que foram utilizadas. Em vez de atribuir porcentagens subjetivas, o portfólio diferencia quatro situações: **experiência prática**, **usado em projetos**, **em desenvolvimento** e **em estudo**.

### Contato

- Links para GitHub, LeetCode e LinkedIn.
- Ação para copiar o endereço de e-mail.
- Formulário com validação dos campos.
- Integração opcional com Formspree. Quando não há um endpoint configurado, o formulário prepara uma mensagem no aplicativo de e-mail por meio de `mailto:`; o site não simula um envio que não aconteceu.

## Projetos apresentados

Os projetos aparecem com o estado registrado no portfólio. A situação pode mudar conforme o desenvolvimento avança; os repositórios vinculados são a referência para acompanhar cada trabalho.

| Projeto | Área | Situação apresentada | Repositório ou referência |
| --- | --- | --- | --- |
| **ExQuest** | Full Stack | Em desenvolvimento avançado | [LGSFernandes/ExQuest](https://github.com/LGSFernandes/ExQuest) |
| **ModusWeb** | Back-End | Fase inicial | [LGSFernandes/ModusWeb](https://github.com/LGSFernandes/ModusWeb) |
| **Este portfólio** | Front-End | Em desenvolvimento | Este repositório |
| **Estudos de algoritmos** | Estudos | Prática contínua | [Perfil no LeetCode](https://leetcode.com/u/LGSFernandes/) |
| Aplicativo do Restaurante Universitário da UERJ | Mobile | Planejado | Ainda sem código publicado |
| Bot de Discord | Back-End | Planejado | Ainda sem código publicado |

### ExQuest

O ExQuest é uma plataforma de estudos gamificada construída com Python e Flask. Reúne recursos de prática por questões, simulados, revisão, missões, competições e acompanhamento de desempenho. Entre os pontos técnicos trabalhados estão regras de negócio no servidor, persistência com SQLAlchemy, segurança de aplicações e testes automatizados.

O projeto está em desenvolvimento. O card e a página de detalhes distinguem recursos implementados, parciais e pendentes, para que a apresentação não confunda planejamento com funcionalidade concluída.

**Tecnologias:** Python, Flask, SQLAlchemy, Flask-Migrate, SQLite, PostgreSQL, Flask-Login, Jinja2, JavaScript, Apache ECharts, KaTeX, Docker, Pytest e Playwright.

> As imagens do ExQuest exibidas no portfólio são capturas de uma execução local com dados de demonstração. Elas ilustram a interface e não representam uma instância pública em produção.

### ModusWeb

O ModusWeb é a base de Back-End de um marketplace de templates digitais, desenvolvido com Java 21 e Spring Boot. O projeto possui estrutura de dados, serviços e mecanismos de segurança em construção; a camada de controllers REST e a interface ainda não estão concluídas.

**Tecnologias:** Java 21, Spring Boot, Spring Security, Spring Data JPA, PostgreSQL, Flyway, JWT, Ehcache, Apache Tika e Maven.

### Estudos e iniciativas

A seção também registra a prática contínua de algoritmos e estruturas de dados no LeetCode. Outras ideias, como o aplicativo do Restaurante Universitário da UERJ e o bot de Discord, aparecem identificadas como planejadas — não como aplicações já disponíveis.

## Stack tecnológica

| Camada | Tecnologias | Papel no projeto |
| --- | --- | --- |
| Interface | React 19, TypeScript | Construção da experiência por componentes, com tipagem estática. |
| Desenvolvimento e build | Vite | Ambiente de desenvolvimento e empacotamento da aplicação. |
| Estilização | Tailwind CSS 4 e CSS | Estilos utilitários, tokens visuais e ajustes específicos da interface. |
| Animações | Motion e CSS | Transições, microinterações e movimento dos componentes. |
| Ícones e tipografia | Lucide React, Geist, Geist Mono e Space Grotesk | Elementos gráficos e identidade tipográfica. |
| Validação | Zod | Validação dos dados enviados pelo formulário de contato. |
| Testes | Vitest, Testing Library, Playwright e axe-core | Testes de lógica, componentes, fluxos no navegador e verificações automatizadas de acessibilidade. |
| Qualidade | Biome e GitHub Actions | Padronização, análise estática e verificações automatizadas do repositório. |

A aplicação não possui API ou banco de dados próprios: as informações do portfólio são apresentadas a partir de dados tipados mantidos junto ao projeto. O formulário pode utilizar um serviço externo de envio, mas também funciona com a alternativa de e-mail descrita acima.

## Identidade visual e experiência

A direção visual combina **Dark Glassmorphism** com referências Midnight/Tokyo Night. O fundo azul-marinho, as superfícies translúcidas e os acentos em azul e violeta criam profundidade sem competir com o conteúdo.

| Elemento | Cor |
| --- | --- |
| Fundo principal | `#080B16` |
| Fundo secundário | `#0D1224` |
| Superfície | `#121A30` |
| Superfície elevada | `#192440` |
| Azul de destaque | `#4D8DFF` |
| Violeta de destaque | `#9065FF` |
| Ciano complementar | `#55D6E8` |
| Texto principal | `#F3F5FC` |
| Texto secundário | `#A0AAC0` |

O visual é acompanhado por decisões de experiência que priorizam clareza e previsibilidade: hierarquia de conteúdo, estados visíveis, navegação por teclado, foco perceptível, feedback nas ações e respeito à preferência `prefers-reduced-motion`.

<p align="center">
  <img src="docs/screenshots/mobile-inicio.png" alt="Página inicial do portfólio em um smartphone" width="280" />
</p>

## Acessibilidade e qualidade

A acessibilidade faz parte dos critérios de desenvolvimento, com atenção a HTML semântico, navegação por teclado, foco visível, textos alternativos, identificação de campos e mensagens de estado. A implementação toma a **WCAG 2.2 nível AA como referência de trabalho**; isso não deve ser interpretado como uma certificação formal de conformidade.

O projeto inclui testes com Vitest e Testing Library, fluxos de navegador com Playwright e verificações automatizadas com axe-core. O workflow de integração contínua do GitHub Actions executa verificações de qualidade, testes, build e testes de navegador em atualizações da branch principal e em pull requests.

## Licença

Este projeto está sob a licença [MIT](LICENSE). Os créditos e as licenças de bibliotecas, ícones e fontes permanecem com seus respectivos autores e mantenedores.

## Contato

**Luckas Fernandes** — Rio de Janeiro, Brasil  
[GitHub](https://github.com/LGSFernandes) · [LeetCode](https://leetcode.com/u/LGSFernandes/) · [LinkedIn](https://www.linkedin.com/in/luckas-guylherme-souto-da-cunha-fernandes-8b9b16345/) · [E-mail](mailto:luckas.fernandes14@gmail.com)
