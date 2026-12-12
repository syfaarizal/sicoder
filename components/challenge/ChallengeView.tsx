'use client';
import Link from 'next/link';
import { useState } from 'react';
import ModuleShell from '@/components/ui/ModuleShell';
import Progress from '@/components/ui/Progress';
import { CHALLENGE_LEVELS, CHALLENGE_TASKS } from '@/lib/challenges';
import { usePersistent } from '@/lib/usePersistent';

/** Challenge yang sudah dituntaskan, disimpan per browser. */
type SolvedState = Record<string, boolean>;

export default function ChallengeView() {
  const [solved] = usePersistent<SolvedState>('sicoder:challenge:solved', {});
  const [filter, setFilter] = useState('Semua');

  const tags = ['Semua', ...Array.from(new Set(CHALLENGE_TASKS.flatMap((c) => c.tags)))];
  const rows = CHALLENGE_TASKS.filter(
    (c) => filter === 'Semua' || c.tags.includes(filter),
  );
  const today = CHALLENGE_TASKS.find((c) => c.id === 'c-reverse') ?? CHALLENGE_TASKS[0];

  const doneOf = (level: string) =>
    CHALLENGE_TASKS.filter((c) => c.level === level && solved[c.id]).length;
  const totalOf = (level: string) => CHALLENGE_TASKS.filter((c) => c.level === level).length;

  return (
    <ModuleShell>
      <h1 className="mx-title">Challenge ngoding</h1>
      <p className="mx-muted mx-muted-lg">
        <b>Run</b> mencoba contoh, <b>Submit</b> menguji semua test. Tanpa hint dapat 3 bintang.
      </p>

      <div className="mx-grid mx-grid-xs">
        {CHALLENGE_LEVELS.map((level) => {
          const done = doneOf(level);
          const total = totalOf(level);
          return (
            <div className="mx-card" key={level}>
              <h3 className="mx-h3">{level}</h3>
              <span className="mx-muted">
                {done} dari {total} selesai
              </span>
              <Progress value={total ? (done / total) * 100 : 0} />
            </div>
          );
        })}
      </div>

      <div
        className="mx-card mx-card-accent mx-card-row"
        style={{ justifyContent: 'space-between' }}
      >
        <div>
          <h3 className="mx-h3">Challenge hari ini</h3>
          <p className="mx-muted">{today.title}</p>
        </div>
        <Link className="mx-btn" href={`/challenge/${today.id}`}>
          Kerjakan
        </Link>
      </div>

      <div className="mx-chips">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            className="mx-chip"
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mx-card mx-table-wrap">
        <table className="mx-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Challenge</th>
              <th>Topik</th>
              <th>Level</th>
              <th style={{ textAlign: 'right' }}>XP</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <td>{solved[c.id] ? '✓' : ''}</td>
                <td>
                  <Link href={`/challenge/${c.id}`}>{c.title}</Link>
                </td>
                <td className="mx-muted">{c.tags.join(', ')}</td>
                <td>{c.level}</td>
                <td className="num">{c.xp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ModuleShell>
  );
}
