'use client';
import { useMemo } from 'react';
import { highlightCode, highlightRepl, type CodeLang, type Token } from '@/lib/highlight';

/** Setiap potongan dibungkus span sendiri supaya warnanya bisa berbeda-beda. */
function parts(tokens: Token[]) {
  return tokens.map((t, i) => (
    <span key={i} className={t.cls || undefined}>
      {t.text}
    </span>
  ));
}

/**
 * Blok kode yang dibaca (bukan diedit), warnanya meniru editor playground.
 * Dipakai di kartu kode bab dan di cuplikan katalog modul.
 */
export default function CodeBody({
  code,
  lang,
  repl = false,
  className = 'mt-code-body',
}: {
  code: string;
  lang: CodeLang;
  repl?: boolean;
  className?: string;
}) {
  const tokens = useMemo(
    () => (repl ? highlightRepl(code) : highlightCode(code, lang)),
    [code, lang, repl],
  );
  return (
    <pre className={className}>
      <code>{parts(tokens)}</code>
    </pre>
  );
}
