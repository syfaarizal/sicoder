import { notFound } from 'next/navigation';
import QuizRunner from '@/components/quiz/QuizRunner';
import { findPack, MASTERY_ID } from '@/lib/quiz';
import { QUIZ_PACKS } from '@/lib/quiz-packs';

export function generateStaticParams() {
  return [...QUIZ_PACKS.map((p) => ({ id: p.id })), { id: MASTERY_ID }];
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pack = findPack(id);
  return { title: (pack ? `Quiz ${pack.title}` : 'Quiz') + ' | SICODER' };
}

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pack = findPack(id);
  if (!pack) notFound();
  return <QuizRunner pack={pack} />;
}
