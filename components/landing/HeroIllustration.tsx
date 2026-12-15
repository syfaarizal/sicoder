import type { CSSProperties } from 'react';

type Cell = [number, number, number];

const TOP_RIGHT: Cell[] = [
  [0, 1, 0.9],
  [1, 0, 0.8],
  [1, 1, 1],
  [2, 0, 0.6],
  [2, 1, 0.7],
  [3, 0, 0.9],
  [3, 1, 0.5],
  [0, 2, 0.4],
  [2, 2, 0.6],
  [4, 1, 0.8],
  [4, 2, 0.4],
];
const BOTTOM_LEFT: Cell[] = [
  [0, 0, 0.9],
  [1, 0, 0.7],
  [2, 0, 0.9],
  [3, 0, 0.5],
  [1, 1, 1],
  [2, 1, 0.8],
  [3, 1, 0.9],
  [2, 2, 0.8],
  [3, 2, 0.6],
  [4, 1, 0.5],
  [4, 0, 0.4],
];

function Pixels({ cells, x, y }: { cells: Cell[]; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {cells.map(([c, r, a], i) => (
        <rect
          key={i}
          x={c * 14}
          y={r * 14}
          width="12"
          height="12"
          rx="1"
          fill="#ff5570"
          className="lp-twinkle"
          style={{ '--a': a, animationDelay: `${(i * 430) % 2800}ms` } as CSSProperties}
        />
      ))}
    </g>
  );
}

/** Jendela kode melayang dengan cincin orbit merah. Semua SVG, animasi lewat CSS. */
export default function HeroIllustration() {
  return (
    <svg className="lp-hero-svg" viewBox="0 0 480 330" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lpWin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d1d28" />
          <stop offset="1" stopColor="#0e0e15" />
        </linearGradient>
        <filter id="lpGlow" x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <Pixels cells={TOP_RIGHT} x={345} y={16} />
      <Pixels cells={BOTTOM_LEFT} x={112} y={262} />

      {/* orbit bagian belakang (setengah atas), mengalir pelan */}
      <g transform="rotate(-18 240 165)">
        <path className="lp-orbit-back" d="M32 165A208 64 0 0 1 448 165" />
      </g>

      <g className="lp-float">
        <g transform="rotate(-8 240 155)">
          <rect
            x="110"
            y="60"
            width="260"
            height="190"
            rx="20"
            fill="url(#lpWin)"
            stroke="rgba(255,255,255,.18)"
            strokeWidth="2"
          />
          <path d="M112 98H368" stroke="rgba(255,255,255,.1)" strokeWidth="2" />
          <circle cx="138" cy="79" r="6.5" fill="#ff5570" />
          <circle cx="160" cy="79" r="6.5" fill="#8a8a97" />
          <circle cx="182" cy="79" r="6.5" fill="#8a8a97" />
          <path
            d="M208 150 178 177l30 27M272 150l30 27-30 27M252 140l-24 74"
            fill="none"
            stroke="#fff"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* orbit bagian depan (setengah bawah), melintas di depan jendela */}
      <g transform="rotate(-18 240 165)">
        <path className="lp-orbit-front" d="M32 165A208 64 0 0 0 448 165" filter="url(#lpGlow)" />
      </g>

      <path className="lp-plus" style={{ animationDelay: '0ms' }} d="M70 44v18M61 53h18" />
      <path className="lp-plus" style={{ animationDelay: '900ms' }} d="M452 186v14M445 193h14" />
      <path className="lp-plus" style={{ animationDelay: '1700ms' }} d="M34 252v14M27 259h14" />
    </svg>
  );
}
