'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import MateriMenu from './MateriMenu';
import { ArrowIcon, CloseIcon, CodeIcon, HomeIcon, MenuIcon } from './icons';

// Hanya halaman yang benar-benar ada di app: /, /materi, /workspace/[id]
const pages = [
  { href: '/workspace/web', label: 'Bikin Web' },
  { href: '/workspace/python', label: 'Ngulik Python' },
];

export default function LandingNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`lp-nav-wrap${pathname.startsWith('/materi') ? ' lp-nav-wrap-materi' : ''}`}>
      <nav className="lp-nav" aria-label="Navigasi utama">
        <Link href="/" className="lp-logo" aria-label="SICODER, ke beranda">
          <span className="lp-logo-mark">
            <CodeIcon />
          </span>
          <span className="lp-wordmark">
            SICO<b>DER</b>
          </span>
        </Link>

        <div
          id="lp-links"
          className={`lp-links${open ? ' is-open' : ''}`}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a')) setOpen(false);
          }}
        >
          <Link href="/" className="lp-link" aria-current={pathname === '/' ? 'page' : undefined}>
            <HomeIcon className="lp-home" />
            Home
          </Link>
          <MateriMenu variant="nav" label="Materi" active={pathname.startsWith('/materi')} />
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="lp-link"
              aria-current={pathname.startsWith(p.href) ? 'page' : undefined}
            >
              {p.label}
            </Link>
          ))}
        </div>

        <a className="lp-btn lp-nav-cta" href="#jalur">
          Mulai Belajar <ArrowIcon />
        </a>
        <button
          type="button"
          className="lp-burger"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          aria-controls="lp-links"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>
    </header>
  );
}
