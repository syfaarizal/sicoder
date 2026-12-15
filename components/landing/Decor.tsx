import type { CSSProperties } from 'react';

type Cell = [col: number, row: number, alpha: number];

export const PIXELS_TL: Cell[] = [
  [0, 0, 0.9],
  [1, 0, 0.5],
  [3, 0, 0.85],
  [4, 0, 0.55],
  [0, 1, 0.6],
  [1, 1, 1],
  [2, 1, 0.45],
  [4, 1, 0.7],
  [0, 2, 0.85],
  [2, 2, 0.7],
  [3, 2, 0.3],
  [1, 3, 0.5],
  [0, 4, 0.4],
];
export const PIXELS_TR: Cell[] = [
  [4, 0, 0.9],
  [3, 0, 0.55],
  [1, 0, 0.85],
  [0, 0, 0.5],
  [4, 1, 0.6],
  [3, 1, 1],
  [2, 1, 0.45],
  [0, 1, 0.7],
  [4, 2, 0.85],
  [2, 2, 0.7],
  [1, 2, 0.3],
  [3, 3, 0.5],
  [4, 4, 0.4],
];
export const PIXELS_BL: Cell[] = [
  [2, 0, 0.45],
  [1, 1, 0.8],
  [3, 1, 0.6],
  [0, 2, 0.5],
  [2, 2, 0.9],
  [4, 2, 0.4],
  [1, 3, 0.7],
  [3, 3, 0.5],
  [0, 4, 0.35],
  [2, 4, 0.8],
];

export function PixelCluster({
  cells,
  size = 14,
  className = '',
}: {
  cells: Cell[];
  size?: number;
  className?: string;
}) {
  const cols = Math.max(...cells.map((c) => c[0])) + 1;
  const rows = Math.max(...cells.map((c) => c[1])) + 1;
  return (
    <svg
      className={`lp-px ${className}`}
      width={cols * size}
      height={rows * size}
      viewBox={`0 0 ${cols * size} ${rows * size}`}
      aria-hidden="true"
      focusable="false"
    >
      {cells.map(([c, r, a], i) => (
        <rect
          key={i}
          x={c * size}
          y={r * size}
          width={size - 2}
          height={size - 2}
          rx="1"
          fill="#ff5570"
          className="lp-twinkle"
          style={{ '--a': a, animationDelay: `${(i * 370) % 2600}ms` } as CSSProperties}
        />
      ))}
    </svg>
  );
}

function EdgeLines({ className }: { className: string }) {
  return (
    <svg
      className={`lp-edge ${className}`}
      viewBox="0 0 380 90"
      aria-hidden="true"
      focusable="false"
    >
      <path className="lp-edge-fill" d="M0 22H118L158 48H0Z" />
      <path className="lp-edge-line" d="M118 22 158 48H292L326 72H0" />
      <path className="lp-edge-faint" d="M0 84H380" />
    </svg>
  );
}

/* Semua lapisan latar: grid, cahaya merah, pixel sudut, garis tepi bawah. */
export function BackgroundDecor() {
  return (
    <div className="lp-bg" aria-hidden="true">
      <div className="lp-grid" />
      <PixelCluster cells={PIXELS_TL} className="lp-px-tl" />
      <PixelCluster cells={PIXELS_TR} className="lp-px-tr" />
      <span className="lp-fleck lp-fleck-a" />
      <span className="lp-fleck lp-fleck-b" />
      <span className="lp-fleck lp-fleck-c" />
      <EdgeLines className="lp-edge-l" />
      <EdgeLines className="lp-edge-r" />
    </div>
  );
}
