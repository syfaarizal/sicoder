'use client';
import { useRef, useState } from 'react';
import { runPython } from '@/lib/pyRunner';

type Seg = { t: string; k: '' | 'e' | 'd' };

export interface PyRun {
  out: Seg[];
  busy: boolean;
  answer: string;
  setAnswer: (v: string) => void;
  /** true kalau program sedang menunggu jawaban input(). */
  asking: boolean;
  /** Jalankan kode; resolve dengan teks output lengkap (buat cek hasil latihan). */
  run: (code: string) => Promise<string>;
  submit: () => void;
}

/** Menjalankan kode Python di browser, dengan dukungan input() dari pengguna. */
export function usePyRun(): PyRun {
  const [out, setOut] = useState<Seg[]>([]);
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState(false);
  const [answer, setAnswer] = useState('');
  // Disimpan di ref supaya callback ask() yang dibuat di render lama tetap bisa Menjawab.
  const pending = useRef<((v: string) => void) | null>(null);

  const run = async (code: string) => {
    if (busy) return '';
    setOut([]);
    setBusy(true);
    // Output dikumpulkan di array lokal juga, supaya bisa dikembalikan sebagai teks utuh
    // (dipakai latihan untuk mencocokkan output dengan pola yang diharapkan).
    const segs: Seg[] = [];
    await runPython(code, {
      out: (t, k) => {
        segs.push({ t, k });
        setOut((o) => [...o, { t, k }]);
      },
      done: () => setBusy(false),
      ask: () =>
        new Promise<string>((resolve) => {
          setAsking(true);
          pending.current = (v) => {
            resolve(v);
            setAsking(false);
            setAnswer('');
          };
        }),
    });
    setBusy(false);
    return segs.map((s) => s.t).join('');
  };

  const submit = () => {
    pending.current?.(answer);
    pending.current = null;
  };

  return { out, busy, answer, setAnswer, asking, run, submit };
}
