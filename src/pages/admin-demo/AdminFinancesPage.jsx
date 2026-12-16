import { useState } from 'react';
import { FolderLock, Upload, CheckCircle2 } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { FINANCIAL_CATEGORIES } from '../../data/documents';

export function AdminFinancesPage() {
  const { financialDocuments, setFinancialDocuments } = usePrototype();
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({
    title: '',
    category: FINANCIAL_CATEGORIES[0],
    period: 'FY 2027',
    published: true,
    fileName: 'HOA-Financial-Report-Demo.pdf',
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const created = {
      id: `fin-${Date.now()}`,
      title: form.title.trim(),
      category: form.category,
      period: form.period,
      published: form.published,
      fileName: form.fileName,
      notes: 'Added in Admin Demo (simulated PDF upload).',
    };
    setFinancialDocuments((prev) => [created, ...prev]);
    setForm((prev) => ({ ...prev, title: '' }));
    setToast('Added financial document (prototype state).');
  };

  const togglePublish = (id) => {
    setFinancialDocuments((prev) =>
      prev.map((d) => (d.id === id ? { ...d, published: !d.published } : d))
    );
    setToast('Updated document publish visibility.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary">Financial Document Administration</h2>
        <p className="text-sm text-muted-foreground">
          Manage protected Budget, Monthly Treasurer&apos;s Reports, and Quarterly Treasurer&apos;s Reports.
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

      <form onSubmit={handleAdd} className="bg-card border border-border rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-primary flex items-center gap-2">
          <FolderLock className="w-5 h-5 text-accent" aria-hidden="true" />
          <span>Add Financial PDF (Demo)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-primary mb-1">Document Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Q1 2027 Quarterly Treasurer's Report"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              {FINANCIAL_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Reporting Period</label>
            <input
              type="text"
              value={form.period}
              onChange={(e) => setForm({ ...form, period: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2 flex items-end justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-2 rounded-lg">
              <Upload className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              Protected PDF Upload (Simulated)
            </span>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
            >
              Add Document
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-3">
        {financialDocuments.map((doc) => (
          <div key={doc.id} className="bg-card border border-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {doc.category} • {doc.period}
              </p>
              <h3 className="font-bold text-primary">{doc.title}</h3>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                  doc.published
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-slate-100 text-slate-700 border-slate-300'
                }`}
              >
                {doc.published ? 'Published' : 'Unpublished'}
              </span>
              <button
                type="button"
                onClick={() => togglePublish(doc.id)}
                className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-primary hover:bg-muted"
              >
                {doc.published ? 'Unpublish' : 'Publish'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
