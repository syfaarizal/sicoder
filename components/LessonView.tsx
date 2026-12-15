import MiniPlayground from './MiniPlayground';
import RichText from './RichText';
import LessonArt from './art';
import { lessonNo, type Lesson, type Snippet } from '@/lib/content';
import type { Settings } from '@/lib/usePersistent';

export default function LessonView({
  lesson,
  settings,
  onLoad,
  footer,
  hideTitle = false,
}: {
  lesson: Lesson;
  settings: Settings;
  onLoad?: (s: Snippet, lessonId: string) => void;
  footer?: React.ReactNode;
  hideTitle?: boolean;
}) {
  return (
    <div className="lesson">
      <div className="cap" style={{ marginTop: 0 }}>
        {lesson.group} · Topik {lessonNo(lesson)}
      </div>
      {!hideTitle && (
        <h2>
          <RichText text={lesson.title} />
        </h2>
      )}
      {lesson.goal && (
        <p className="goal">
          <b>Setelah baca ini, kamu bisa </b>
          {lesson.goal}.
        </p>
      )}
      <p>
        <RichText text={lesson.text} />
      </p>
      {lesson.analogy && (
        <p className="analogy">
          <span className="analogy-tag">Bayangin</span>
          <RichText text={lesson.analogy} />
        </p>
      )}
      <LessonArt id={lesson.id} />
      {lesson.tip && (
        <p className="tip">
          <b>Ingat: </b>
          <RichText text={lesson.tip} />
        </p>
      )}
      {lesson.examples.map((ex, i) => (
        <section key={lesson.id + i}>
          <h3 className="ex">
            <RichText text={ex.title} />
          </h3>
          {ex.note && (
            <p className="note">
              <RichText text={ex.note} />
            </p>
          )}
          <MiniPlayground
            snippet={ex.snippet}
            lang={lesson.lang}
            settings={settings}
            onLoad={onLoad && ((s) => onLoad(s, lesson.id))}
          />
        </section>
      ))}
      {footer}
    </div>
  );
}
