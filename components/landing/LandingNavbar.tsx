'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowIcon, CloseIcon, MenuIcon } from './icons';

// Hanya halaman yang benar-benar ada di app: /, /materi, /workspace/[id]
const pages = [
  { href: '/materi', label: 'Modul', match: ['/materi', '/modul'] },
  { href: '/roadmap', label: 'Roadmap', match: ['/roadmap'] },
  { href: '/quiz', label: 'Quiz', match: ['/quiz'] },
  { href: '/challenge', label: 'Challenge', match: ['/challenge'] },
  { href: '/workspace/python', label: 'Playground', match: ['/workspace'] },
  { href: '/about', label: 'About', match: ['/about'] },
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

  const isHome = pathname === '/';

  return (
    <header className={`lp-nav-wrap${pathname.startsWith('/materi') ? ' lp-nav-wrap-materi' : ''}`}>
      <nav className="lp-nav" aria-label="Navigasi utama">
        <Link href="/" className="lp-logo" aria-label="SICODER, ke beranda">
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
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="lp-link"
              aria-current={p.match.some((m) => pathname.startsWith(m)) ? 'page' : undefined}
            >
              {p.label}
            </Link>
          ))}
        </div>

        <Link className="lp-btn lp-nav-cta" href={isHome ? '#jalur' : '/materi'}>
          Mulai Belajar <ArrowIcon />
        </Link>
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
