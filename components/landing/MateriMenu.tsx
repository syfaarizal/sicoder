'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowIcon, ChevronDownIcon, CodeIcon, PythonIcon } from './icons';

const items = [
  {
    href: '/materi?lang=web',
    title: 'Materi Web',
    desc: 'HTML, CSS, dan JavaScript',
    Icon: CodeIcon,
  },
  {
    href: '/materi?lang=python',
    title: 'Materi Python',
    desc: 'Kenalan sama Python',
    Icon: PythonIcon,
  },
];

/** Tombol yang membuka pilihan materi (Web / Python) sebelum pindah halaman. */
export default function MateriMenu({
  variant,
  label,
  active = false,
}: {
  variant: 'nav' | 'hero';
  label: string;
  active?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`lp-pop lp-pop-${variant}`} ref={wrap}>
      <button
        ref={btn}
        type="button"
        className={variant === 'nav' ? 'lp-link' : 'lp-textlink'}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-current={active ? 'page' : undefined}
        data-open={open}
        onClick={() => setOpen((o) => !o)}
      >
        {label}
        {variant === 'nav' ? (
          <ChevronDownIcon className="lp-chev" />
        ) : (
          <ArrowIcon className="lp-chev" />
        )}
      </button>
      {open && (
        <div className="lp-menu" role="menu">
          <p className="lp-menu-title">Pilih materi</p>
          {items.map(({ href, title, desc, Icon }) => (
            <Link
              key={href}
              href={href}
              role="menuitem"
              className="lp-menu-item"
              onClick={() => setOpen(false)}
            >
              <span className="lp-menu-ico">
                <Icon />
              </span>
              <span>
                <b>{title}</b>
                <small>{desc}</small>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
