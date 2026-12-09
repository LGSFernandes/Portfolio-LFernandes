import { TechIcon } from '@/components/ui/TechIcon';
import type { TechIconKey } from '@/data/skills';

/**
 * Composição visual do Hero: uma janela de código com o resumo do perfil (texto real, vindo do meu perfil)
 * sobre um diagrama de camadas. Tudo é decorativo e leve: só transform e opacity animam.
 */
const chips: Array<{
  name: string;
  icon: TechIconKey;
  className: string;
  delay: string;
  duration: string;
}> = [
  { name: 'Python', icon: 'python', className: '-top-5 right-8', delay: '0s', duration: '7s' },
  { name: 'Java', icon: 'java', className: 'top-[60%] -right-5', delay: '1.4s', duration: '8s' },
  {
    name: 'PostgreSQL',
    icon: 'postgresql',
    className: '-bottom-3 left-2',
    delay: '0.7s',
    duration: '6.5s',
  },
  { name: 'React', icon: 'react', className: '-bottom-6 right-16', delay: '2s', duration: '7.5s' },
];

function Architecture() {
  const nodes = [
    { x: 34, label: 'Cliente' },
    { x: 118, label: 'API' },
    { x: 202, label: 'Serviços' },
    { x: 286, label: 'Banco' },
  ];
  return (
    <svg viewBox="0 0 320 84" className="w-full" aria-hidden="true">
      {nodes.slice(0, -1).map((node, i) => (
        <line
          key={node.label}
          x1={node.x + 22}
          y1="34"
          x2={(nodes[i + 1]?.x ?? 0) - 22}
          y2="34"
          stroke="#b39cff"
          strokeOpacity="0.5"
          strokeDasharray="4 5"
        />
      ))}
      {nodes.map((node, i) => (
        <g key={node.label}>
          <rect
            className="node-pulse"
            style={{ '--pulse-delay': `${i * 0.6}s` } as React.CSSProperties}
            x={node.x - 22}
            y="18"
            width="44"
            height="32"
            rx="9"
            fill="#192440"
            stroke={i % 2 === 0 ? '#7ba9ff' : '#b39cff'}
            strokeOpacity="0.7"
          />
          <text
            x={node.x}
            y="38"
            textAnchor="middle"
            fill="#f3f5fc"
            fontSize="9.5"
            fontFamily="Geist Variable, sans-serif"
            fontWeight="500"
          >
            {node.label}
          </text>
        </g>
      ))}
      <text
        x="160"
        y="76"
        textAnchor="middle"
        fill="#8590a8"
        fontSize="9"
        fontFamily="Geist Mono Variable, monospace"
      >
        responsabilidades separadas por camada
      </text>
    </svg>
  );
}

export function HeroComposition() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem] pb-10 pt-6 lg:max-w-none">
      <div className="glass glass-strong relative z-10 rounded-xl">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-fg-3/60" />
          <span aria-hidden="true" className="size-2.5 rounded-full bg-fg-3/40" />
          <span aria-hidden="true" className="size-2.5 rounded-full bg-fg-3/25" />
          <span className="ml-2 font-mono text-meta text-fg-3">luckas.ts</span>
        </div>
        <figure
          aria-label="Resumo do perfil em formato de código"
          className="m-0 overflow-x-auto p-5 font-mono text-[0.78rem] leading-[1.85] sm:text-[0.82rem]"
        >
          <pre className="m-0 whitespace-pre">
            <code>
              <span className="text-fg-3">{'// quem eu sou, em poucas linhas'}</span>
              {'\n'}
              <span className="text-blue-soft">const</span> <span className="text-fg">luckas</span>
              <span className="text-fg-3"> = {'{'}</span>
              {'\n  '}
              <span className="text-violet-soft">curso</span>
              <span className="text-fg-3">: </span>
              <span className="text-cyan">'Ciência da Computação · UERJ'</span>
              <span className="text-fg-3">,</span>
              {'\n  '}
              <span className="text-violet-soft">foco</span>
              <span className="text-fg-3">: </span>
              <span className="text-cyan">'Back-End'</span>
              <span className="text-fg-3">,</span>
              {'\n  '}
              <span className="text-violet-soft">evoluindoPara</span>
              <span className="text-fg-3">: </span>
              <span className="text-cyan">'Full Stack'</span>
              <span className="text-fg-3">,</span>
              {'\n  '}
              <span className="text-violet-soft">gostoDe</span>
              <span className="text-fg-3">: [</span>
              <span className="text-cyan">'lógica'</span>
              <span className="text-fg-3">, </span>
              <span className="text-cyan">'APIs'</span>
              <span className="text-fg-3">, </span>
              <span className="text-cyan">'banco de dados'</span>
              <span className="text-fg-3">],</span>
              {'\n  '}
              <span className="text-violet-soft">aprendo</span>
              <span className="text-fg-3">: </span>
              <span className="text-cyan">'construindo projetos reais'</span>
              <span className="text-fg-3">,</span>
              {'\n'}
              <span className="text-fg-3">{'};'}</span>
            </code>
          </pre>
        </figure>
      </div>

      <div className="glass relative z-0 -mt-3 ml-6 rounded-xl px-5 pb-4 pt-8 sm:ml-12">
        <Architecture />
      </div>

      {chips.map((chip) => (
        <span
          key={chip.name}
          aria-hidden="true"
          className={`float-y glass absolute z-20 hidden items-center gap-2 rounded-full py-1.5 pl-2.5 pr-3.5 text-meta font-medium text-fg sm:inline-flex ${chip.className}`}
          style={
            {
              '--float-delay': chip.delay,
              '--float-duration': chip.duration,
            } as React.CSSProperties
          }
        >
          <TechIcon name={chip.icon} className="size-4 text-violet-soft" />
          {chip.name}
        </span>
      ))}
    </div>
  );
}
