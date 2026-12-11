'use client';
import { useCallback } from 'react';
import { usePersistent } from './usePersistent';
import type { Lesson } from './content';

interface VisitedState {
  ids: string[];
}

/** Topik yang sudah pernah dibuka, disimpan per browser. Dasar untuk progres di layar quiz. */
export function useVisitedLessons() {
  const [state, setState] = usePersistent<VisitedState>('sicoder:visited', { ids: [] });
  const ids = state.ids ?? [];
  const markVisited = useCallback(
    (id: string) =>
      setState((s) => (s.ids?.includes(id) ? s : { ids: [...(s.ids ?? []), id] })),
    [setState],
  );
  return { ids, markVisited };
}

/** Persentase topik yang sudah dibaca dalam satu bab. */
export function groupProgress(
  groupLessons: Lesson[],
  visited: string[],
): { done: number; total: number; pct: number } {
  const total = groupLessons.length;
  const done = groupLessons.filter((l) => visited.includes(l.id)).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}
