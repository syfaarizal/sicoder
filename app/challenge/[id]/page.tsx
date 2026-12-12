import { notFound } from 'next/navigation';
import ChallengeRunner from '@/components/challenge/ChallengeRunner';
import { CHALLENGE_TASKS, getChallenge } from '@/lib/challenges';

export function generateStaticParams() {
  return CHALLENGE_TASKS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const task = getChallenge(id);
  return { title: (task ? `Challenge ${task.title}` : 'Challenge') + ' | SICODER' };
}

export default async function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const task = getChallenge(id);
  if (!task) notFound();
  return <ChallengeRunner task={task} />;
}
