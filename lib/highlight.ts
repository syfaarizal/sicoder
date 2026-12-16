import { highlightTree, tagHighlighter, tags } from '@lezer/highlight';
import { parser as cssParser } from '@lezer/css';
import { parser as htmlParser, configureNesting } from '@lezer/html';
import { parser as jsParser } from '@lezer/javascript';
import { parser as pyParser } from '@lezer/python';
import type { Parser } from '@lezer/common';

export type CodeLang = 'py' | 'html' | 'css' | 'js';

export interface Token {
  text: string;
  /** Kelas warna, dipisah spasi kalau lebih dari satu. Kosong berarti teks biasa. */
  cls: string;
}

/**
 * Peta warna meniru tema One Dark, yaitu tema bawaan playground.
 * Urutan daftar penting: node bisa punya beberapa kelas sekaligus, dan yang
 * ditulis belakangan yang menang — persis seperti gaya highlight CodeMirror.
 */
const HIGHLIGHTER = tagHighlighter([
  { tag: tags.keyword, class: 'mt-tok-kw' },
  {
    tag: [tags.name, tags.deleted, tags.character, tags.propertyName, tags.macroName],
    class: 'mt-tok-name',
  },
  { tag: [tags.function(tags.variableName), tags.labelName], class: 'mt-tok-fn' },
  {
    tag: [tags.color, tags.constant(tags.name), tags.standard(tags.name)],
    class: 'mt-tok-const',
  },
  { tag: [tags.definition(tags.name), tags.separator], class: 'mt-tok-def' },
  {
    tag: [
      tags.typeName,
      tags.className,
      tags.number,
      tags.changed,
      tags.annotation,
      tags.modifier,
      tags.self,
      tags.namespace,
    ],
    class: 'mt-tok-type',
  },
  {
    tag: [
      tags.operator,
      tags.operatorKeyword,
      tags.url,
      tags.escape,
      tags.regexp,
      tags.link,
      tags.special(tags.string),
    ],
    class: 'mt-tok-op',
  },
  { tag: [tags.meta, tags.comment], class: 'mt-tok-meta' },
  { tag: tags.strong, class: 'mt-tok-strong' },
  { tag: tags.emphasis, class: 'mt-tok-em' },
  { tag: tags.strikethrough, class: 'mt-tok-strike' },
  { tag: tags.link, class: 'mt-tok-link' },
  { tag: tags.heading, class: 'mt-tok-head' },
  { tag: [tags.atom, tags.bool, tags.special(tags.variableName)], class: 'mt-tok-atom' },
  { tag: [tags.processingInstruction, tags.string, tags.inserted], class: 'mt-tok-str' },
  { tag: tags.invalid, class: 'mt-tok-invalid' },
]);

// Isi <script> dan <style> di dalam HTML ikut disorot sebagai JS dan CSS.
const htmlNested = htmlParser.configure({
  wrap: configureNesting([
    { tag: 'script', parser: jsParser },
    { tag: 'style', parser: cssParser },
  ]),
});

const PARSERS: Record<CodeLang, Parser> = {
  py: pyParser,
  html: htmlNested,
  css: cssParser,
  js: jsParser,
};

/** Pecah kode jadi potongan yang masing-masing punya kelas warna. */
export function highlightCode(code: string, lang: CodeLang): Token[] {
  const parser = PARSERS[lang];
  if (!parser || !code) return [{ text: code, cls: '' }];

  const tree = parser.parse(code);
  const perChar: string[] = new Array(code.length).fill('');
  highlightTree(tree, HIGHLIGHTER, (from, to, cls) => {
    const start = Math.max(0, from);
    const end = Math.min(code.length, to);
    for (let i = start; i < end; i++) perChar[i] = cls;
  });

  // Gabungkan potongan berurutan yang punya kelas sama.
  const out: Token[] = [];
  let i = 0;
  while (i < code.length) {
    const cls = perChar[i];
    let j = i + 1;
    while (j < code.length && perChar[j] === cls) j++;
    out.push({ text: code.slice(i, j), cls });
    i = j;
  }
  return out;
}

/**
 * Cuplikan REPL Python: baris yang diawali ">>> " diperlakukan sebagai kode,
 * sisanya adalah output program jadi dibiarkan polos.
 */
export function highlightRepl(code: string): Token[] {
  const out: Token[] = [];
  code.split('\n').forEach((line, i) => {
    if (i > 0) out.push({ text: '\n', cls: '' });
    if (line.startsWith('>>> ')) {
      out.push({ text: '>>> ', cls: 'mt-tok-prompt' });
      out.push(...highlightCode(line.slice(4), 'py'));
    } else {
      out.push({ text: line, cls: '' });
    }
  });
  return out;
}
