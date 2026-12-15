import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const line = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  width: '1em',
  height: '1em',
  'aria-hidden': true,
  focusable: false,
} as const;

export const ArrowIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRightIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const MenuIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const CodeIcon = (p: IconProps) => (
  <svg {...line} {...p}>
    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
  </svg>
);

export const HomeIcon = (p: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width="1em"
    height="1em"
    aria-hidden
    focusable={false}
    {...p}
  >
    <path d="M12 2.8 2.5 11.4a.8.8 0 0 0 .5 1.4h2V20a1 1 0 0 0 1 1h4.2v-5.2h3.6V21H18a1 1 0 0 0 1-1v-7.2h2a.8.8 0 0 0 .5-1.4L12 2.8Z" />
  </svg>
);

/* Lingkaran putih + segitiga mengikuti currentColor (merah di tombol). */
export const PlayIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden focusable={false} {...p}>
    <circle cx="12" cy="12" r="11" fill="#fff" />
    <path d="M9.6 7.8v8.4l7-4.2-7-4.2Z" fill="currentColor" />
  </svg>
);

export const MegaphoneIcon = (p: IconProps) => (
  <svg {...line} strokeWidth={1.5} {...p}>
    <path d="M3 10.5v3a1 1 0 0 0 1 1h2.5l9 4.5V5l-9 4.5H4a1 1 0 0 0-1 1Z" />
    <path d="M7.5 14.5 9 20h2.6l-1.2-4.6M19 9.4a3.8 3.8 0 0 1 0 5.2" />
    <path className="lp-spark" d="M18.6 5.2l1.2-1.4M20.4 8l1.7-.6M20.6 11.4h1.6" />
  </svg>
);

export const LaptopIcon = (p: IconProps) => (
  <svg
    viewBox="0 0 120 90"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinejoin="round"
    aria-hidden
    focusable={false}
    {...p}
  >
    <rect x="22" y="6" width="76" height="52" rx="5" />
    <rect x="29" y="13" width="62" height="38" rx="2" />
    <path d="M8 64h104l-9 14H17Z" />
    <path d="M50 70h20" strokeLinecap="round" />
  </svg>
);

/* Logo Python dua-ular, kedua ular satu warna dan ukuran sama. */
export const PythonIcon = (p: IconProps) => (
  <svg
    viewBox="-2 -2 114 117"
    fill="currentColor"
    fillRule="evenodd"
    aria-hidden
    focusable={false}
    width="1em"
    height="1em"
    {...p}
  >
    <path d="M54.919 0c-4.584.021-8.961.413-12.813 1.095C30.757 3.1 28.7 7.295 28.7 15.032v10.219h26.8v3.406H18.638c-7.793 0-14.616 4.684-16.75 13.594-2.462 10.213-2.571 16.586 0 27.25 1.905 7.938 6.457 13.594 14.25 13.594h9.218v-12.25c0-8.85 7.657-16.656 16.75-16.656h26.782c7.454 0 13.406-6.138 13.406-13.625v-25.531c0-7.267-6.131-12.726-13.406-13.938C64.282.328 59.502-.02 54.918 0zm-14.5 8.22c2.77 0 5.031 2.298 5.031 5.125 0 2.816-2.262 5.093-5.031 5.093-2.78 0-5.031-2.277-5.031-5.093 0-2.827 2.251-5.125 5.03-5.125z" />
    {/* ular bawah = ular atas diputar 180 derajat, jadi ukurannya pasti sama */}
    <path
      transform="rotate(180 55 56.5)"
      d="M54.919 0c-4.584.021-8.961.413-12.813 1.095C30.757 3.1 28.7 7.295 28.7 15.032v10.219h26.8v3.406H18.638c-7.793 0-14.616 4.684-16.75 13.594-2.462 10.213-2.571 16.586 0 27.25 1.905 7.938 6.457 13.594 14.25 13.594h9.218v-12.25c0-8.85 7.657-16.656 16.75-16.656h26.782c7.454 0 13.406-6.138 13.406-13.625v-25.531c0-7.267-6.131-12.726-13.406-13.938C64.282.328 59.502-.02 54.918 0zm-14.5 8.22c2.77 0 5.031 2.298 5.031 5.125 0 2.816-2.262 5.093-5.031 5.093-2.78 0-5.031-2.277-5.031-5.093 0-2.827 2.251-5.125 5.03-5.125z"
    />
  </svg>
);
