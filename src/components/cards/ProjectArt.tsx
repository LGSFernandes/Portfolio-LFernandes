import type { ProjectArtKey } from '@/data/projects';

/**
 * Ilustrações abstratas para projetos sem captura de tela.
 * São diagramas explicativos, não capturas: não fingem mostrar uma aplicação em execução.
 */
function Layers() {
  const rows = [
    { y: 18, label: 'Controllers', note: 'a fazer', pending: true },
    { y: 62, label: 'Serviços', note: 'prontos', pending: false },
    { y: 106, label: 'Repositórios', note: 'prontos', pending: false },
    { y: 150, label: 'PostgreSQL + Flyway', note: 'pronto', pending: false },
  ];
  return (
    <svg
      viewBox="0 0 320 200"
      className="size-full"
      role="img"
      aria-label="Diagrama em camadas do ModusWeb: controllers ainda por fazer; serviços, repositórios e banco prontos."
    >
      <defs>
        <linearGradient id="art-layer" x1="0" x2="1">
          <stop offset="0" stopColor="#4d8dff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#9065ff" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      {rows.map((row) => (
        <g key={row.label}>
          <rect
            x="24"
            y={row.y}
            width="272"
            height="34"
            rx="10"
            fill={row.pending ? 'none' : 'url(#art-layer)'}
            stroke={row.pending ? '#8590a8' : '#b39cff'}
            strokeOpacity={row.pending ? 0.8 : 0.55}
            strokeDasharray={row.pending ? '5 5' : undefined}
          />
          <text
            x="40"
            y={row.y + 22}
            fill="#f3f5fc"
            fontSize="12"
            fontFamily="Geist Variable, sans-serif"
            fontWeight="500"
          >
            {row.label}
          </text>
          <text
            x="280"
            y={row.y + 22}
            fill="#a0aac0"
            fontSize="10.5"
            fontFamily="Geist Variable, sans-serif"
            textAnchor="end"
          >
            {row.note}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Portfolio() {
  return (
    <svg viewBox="0 0 320 200" className="size-full" aria-hidden="true">
      <rect
        x="24"
        y="22"
        width="272"
        height="156"
        rx="12"
        fill="#0d1224"
        stroke="#ffffff"
        strokeOpacity="0.14"
      />
      <rect x="24" y="22" width="272" height="22" rx="12" fill="#192440" />
      <circle cx="40" cy="33" r="3" fill="#8590a8" />
      <circle cx="52" cy="33" r="3" fill="#8590a8" />
      <circle cx="64" cy="33" r="3" fill="#8590a8" />
      <rect x="42" y="62" width="120" height="10" rx="5" fill="#f3f5fc" fillOpacity="0.85" />
      <rect x="42" y="80" width="92" height="6" rx="3" fill="#a0aac0" fillOpacity="0.7" />
      <rect x="42" y="94" width="104" height="6" rx="3" fill="#a0aac0" fillOpacity="0.45" />
      <rect x="42" y="112" width="52" height="16" rx="8" fill="#9065ff" fillOpacity="0.85" />
      <rect
        x="180"
        y="58"
        width="96"
        height="62"
        rx="8"
        fill="#9065ff"
        fillOpacity="0.2"
        stroke="#b39cff"
        strokeOpacity="0.5"
      />
      <rect
        x="42"
        y="140"
        width="72"
        height="28"
        rx="6"
        fill="#4d8dff"
        fillOpacity="0.2"
        stroke="#7ba9ff"
        strokeOpacity="0.4"
      />
      <rect
        x="124"
        y="140"
        width="72"
        height="28"
        rx="6"
        fill="#4d8dff"
        fillOpacity="0.12"
        stroke="#7ba9ff"
        strokeOpacity="0.3"
      />
      <rect
        x="206"
        y="140"
        width="72"
        height="28"
        rx="6"
        fill="#55d6e8"
        fillOpacity="0.12"
        stroke="#55d6e8"
        strokeOpacity="0.3"
      />
    </svg>
  );
}

function Algorithms() {
  // Barras de um vetor sendo ordenado: ilustração genérica de "algoritmos", não um resultado real.
  const heights = [34, 78, 52, 104, 66, 120, 90];
  return (
    <svg viewBox="0 0 320 200" className="size-full" aria-hidden="true">
      <line x1="24" x2="296" y1="170" y2="170" stroke="#ffffff" strokeOpacity="0.14" />
      {heights.map((h, i) => (
        <rect
          key={h}
          x={36 + i * 37}
          y={170 - h}
          width="24"
          height={h}
          rx="6"
          fill={i === 3 ? '#9065ff' : '#4d8dff'}
          fillOpacity={i === 3 ? 0.8 : 0.28}
          stroke={i === 3 ? '#b39cff' : '#7ba9ff'}
          strokeOpacity="0.5"
        />
      ))}
      <path
        d="M 96 52 Q 150 20 204 52"
        fill="none"
        stroke="#55d6e8"
        strokeOpacity="0.7"
        strokeDasharray="4 4"
      />
    </svg>
  );
}

export function ProjectArt({ art }: { art: ProjectArtKey }) {
  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-surface to-canvas-2 p-6">
      {art === 'layers' ? <Layers /> : art === 'portfolio' ? <Portfolio /> : <Algorithms />}
    </div>
  );
}
