/** Teks materi: {{kode}} jadi <code>, **tebal** jadi <strong>. */
const PARTS = /(\{\{[^}]*\}\}|\*\*[^*]+\*\*)/g;

export default function Text({ text }: { text: string }) {
  return (
    <>
      {text.split(PARTS).map((p, i) => {
        if (p.startsWith('{{'))
          return (
            <code key={i} className="mt-k">
              {p.slice(2, -2)}
            </code>
          );
        if (p.startsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}
