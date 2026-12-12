import { notFound } from 'next/navigation';
import QuizRunner from '@/components/quiz/QuizRunner';
import { getQuizPack, QUIZ_PACKS } from '@/lib/quiz';

export function generateStaticParams() {
  return QUIZ_PACKS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pack = getQuizPack(id);
  return { title: (pack ? `Quiz ${pack.title}` : 'Quiz') + ' | SICODER' };
}

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pack = getQuizPack(id);
  if (!pack) notFound();
  return <QuizRunner pack={pack} />;
}
