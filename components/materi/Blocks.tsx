'use client';
import type { MateriBlock } from '@/lib/materi';
import type { Lang } from '@/lib/content';
import CodeCard from './CodeCard';
import Text from './Text';

/** Isi satu sel tabel: "~" = teks redup, "`" = ditulis sebagai kode. */
function Cell({ value }: { value: string }) {
  if (value.startsWith('~')) return <span className="mt-muted">{value.slice(1)}</span>;
  if (value.startsWith('`')) {
    const rest = value.slice(1);
    const tick = rest.indexOf('`');
    if (tick > 0)
      return (
        <>
          <code className="mt-k">{rest.slice(0, tick)}</code>
          {rest.slice(tick + 1)}
        </>
      );
    return <code className="mt-k">{rest}</code>;
  }
  return <>{value}</>;
}

/** Menampilkan isi bab sesuai tipe bloknya. */
export default function Blocks({ blocks, lang }: { blocks: MateriBlock[]; lang: Lang }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.k === 'p')
          return (
            <p key={i} className="mt-p">
              <Text text={b.text} />
            </p>
          );
        if (b.k === 'code') return <CodeCard key={i} card={b.card} lang={lang} />;
        if (b.k === 'tip')
          return (
            <div key={i} className="mt-tip">
              <span className="mt-tip-label">{b.label ?? 'Tips:'}</span> <Text text={b.text} />
            </div>
          );
        if (b.k === 'note')
          return (
            <div key={i} className="mt-note">
              <span className="mt-tip-label">{b.label ?? 'Catatan:'}</span> <Text text={b.text} />
            </div>
          );
        return (
          <div key={i} className="mt-table-wrap">
            <table className="mt-table">
              <thead>
                <tr>
                  {b.head.map((h, j) => (
                    <th key={j}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((row, j) => (
                  <tr key={j}>
                    {row.map((cell, k) => (
                      <td key={k}>
                        <Cell value={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}
