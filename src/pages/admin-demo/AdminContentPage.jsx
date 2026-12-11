import { useState } from 'react';
import { Megaphone, FileText, CheckCircle2 } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';

export function AdminContentPage() {
  const { announcements, setAnnouncements, resources } = usePrototype();
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [toast, setToast] = useState('');

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim()) return;
    const created = {
      id: `ann-${Date.now()}`,
      title: title.trim(),
      date: '2027-01-15',
      dateDisplay: 'January 15, 2027',
      category: 'Board Notice',
      isSample: true,
      excerpt: excerpt.trim(),
      body: [excerpt.trim()],
      image: null,
    };
    setAnnouncements((prev) => [created, ...prev]);
    setTitle('');
    setExcerpt('');
    setToast('Published announcement to /news and Home preview (demo).');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary">Public Content, News &amp; Resources</h2>
        <p className="text-sm text-muted-foreground">
          Demonstrates how the Board will edit WordPress posts, governing PDFs, forms, and
          public page copy in wp-admin.
        </p>
      </div>

      {toast && (
        <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 flex items-center justify-between text-sm text-emerald-900">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            {toast}
          </span>
          <button type="button" onClick={() => setToast('')} className="text-xs font-semibold underline">
            Dismiss
          </button>
        </div>
      )}

      <form onSubmit={handlePublish} className="bg-card border border-border rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-primary flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-accent" aria-hidden="true" />
          <span>Publish Board Announcement (WordPress Post Concept)</span>
        </h3>
        <div>
          <label className="block text-xs font-semibold text-primary mb-1">Announcement Title *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Annual Meeting Notice"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-primary mb-1">Summary / Body *</label>
          <textarea
            rows={3}
            required
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Enter announcement text..."
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
        >
          Publish Announcement (Demo)
        </button>
      </form>

      <div className="bg-card border border-border rounded-xl p-6 space-y-3">
        <h3 className="text-lg font-bold text-primary flex items-center gap-2">
          <FileText className="w-5 h-5 text-accent" aria-hidden="true" />
          <span>Governing PDFs &amp; Forms ({resources.length})</span>
        </h3>
        <div className="divide-y divide-border text-sm">
          {resources.map((r) => (
            <div key={r.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-primary">{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.category} • {r.fileName}</p>
              </div>
              <button
                type="button"
                onClick={() => setToast(`Simulated PDF replacement dialog for ${r.title}.`)}
                className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-primary hover:bg-muted self-start sm:self-center"
              >
                Replace PDF (Demo)
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-muted/60 border border-border rounded-xl p-5 text-xs text-muted-foreground">
        Active announcements in prototype: <strong>{announcements.length}</strong>. Public
        page copy (Home, About, Contact details) will map to editable WordPress pages/blocks.
      </div>
    </div>
  );
}
