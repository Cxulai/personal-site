import type { Metadata } from 'next';
import { getAllNotes } from '@/lib/markdown';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: '说说',
  description: '碎碎念、日常动态、短文字记录。',
};

export default function NotesPage() {
  const notes = getAllNotes();

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-text mb-8">说说</h1>

      {notes.length === 0 ? (
        <p className="text-text-muted text-center py-20">还没有说说。</p>
      ) : (
        <div className="max-w-2xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary/20" />

            <div className="space-y-6">
              {notes.map((note, i) => (
                <div key={note.slug} className="relative pl-12">
                  {/* Dot */}
                  <div className={`absolute left-2.5 top-2 w-3 h-3 rounded-full border-2 border-primary bg-card ${
                    i === 0 ? 'ring-4 ring-primary/20' : ''
                  }`} />

                  {/* Card */}
                  <div className="card">
                    <time className="text-text-muted text-xs mb-2 block">{note.date}</time>
                    <p className="text-text leading-relaxed whitespace-pre-wrap">{note.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
