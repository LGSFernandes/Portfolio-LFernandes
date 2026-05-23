# 🚀 LFernandes — Portfólio Web

Portfólio profissional de desenvolvedor web com design moderno, animações avançadas e paleta roxo-escuro.

## ✨ Funcionalidades

- **Single-Page**: Todas as seções em uma única página com scroll suave
- **4 Seções**: Apresentação, Projetos, Habilidades e Contato
- **Polígonos decorativos** em cada seção com avatares flutuantes
- **Card Carousel 3D** com efeito Border Draw nos projetos
- **Theme Toggle** animado (Claro ☀️ / Escuro 🌙)
- **Particles.js** interativo com cursor do mouse (dark e light mode)
- **Cursor customizado** com efeito de atração em elementos interativos
- **Social Links expansíveis** na seção de contato
- **Menu Hamburguer** animado para mobile
- **Efeito Typed** com rotação de cargos
- **Animações de entrada** (scroll reveal) em todos os elementos
- **Glitch effect** no nome da hero section
- **Totalmente responsivo** para qualquer tela

## 📁 Estrutura

```
PORTFÓLIO-LFERNANDES/
├── public/
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   └── site.webmanifest
├── src/
│   ├── assets/
│   │   ├── avatar/
│   │   │   ├── avatar-inicial.png
│   │   │   ├── avatar-projetos.png
│   │   │   ├── avatar-habilidades.png
│   │   │   └── avatar-contato.png
│   │   └── favicon/
│   ├── App.tsx
│   ├── index.css
│   └── main.ts
├── index.html          ← Portfolio completo
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
└── tsconfig.node.json
```

## 🚀 Instalação

```bash
npm install
npm run dev
```

## 🏗️ Build

```bash
npm run build
npm run preview
```

## 🎨 Customização

### Projetos
Edite os cards `.project-card` em `index.html` com seus próprios projetos, links e cores.

### Contato / Redes Sociais
Edite os `.social-item` com seus handles reais.

### Habilidades
Adicione ou remova `.skill-chip` dentro de cada grupo.

### Favicons
Coloque seus arquivos de favicon gerados em `/public/`.

## 🛠️ Tecnologias

- HTML5 / CSS3 (CSS Variables, clip-path, animations)
- TypeScript
- Tailwind CSS
- Vite
- Particles.js
- Syne + DM Sans (Google Fonts)

## 📄 Licença

© 2025 LFernandes. Todos os direitos reservados.