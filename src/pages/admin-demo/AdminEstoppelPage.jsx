import { useState } from 'react';
import { FileText, Upload, CheckCircle2 } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { StatusBadge } from '../../components/common/StatusBadge';

export function AdminEstoppelPage() {
  const { estoppelRecords, setEstoppelRecords, residents } = usePrototype();
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({
    residentId: residents[0]?.id || 'res-01',
    title: '',
    issuedDate: '2027-01-15',
    status: 'Issued',
    notes: '',
    pdfLabel: 'Estoppel-Certificate-Demo.pdf',
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const res = residents.find((r) => r.id === form.residentId);
    const created = {
      id: `est-${Date.now()}`,
      residentId: form.residentId,
      lotId: res?.lotId || 'lot-01',
      title: form.title.trim(),
      issuedDate: form.issuedDate,
      status: form.status,
      notes: form.notes.trim() || 'Uploaded by Board Admin (Demo).',
      pdfLabel: form.pdfLabel,
    };
    setEstoppelRecords((prev) => [created, ...prev]);
    setForm((prev) => ({ ...prev, title: '', notes: '' }));
    setToast('Estoppel paperwork added & published to resident portal (demo).');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary">Estoppel Paperwork Administration</h2>
        <p className="text-sm text-muted-foreground">
          Upload and manage property closing Estoppel Certificates per resident/lot.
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
          <FileText className="w-5 h-5 text-accent" aria-hidden="true" />
          <span>Add Estoppel Record (Demo)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Assign to Resident</label>
            <select
              value={form.residentId}
              onChange={(e) => setForm({ ...form, residentId: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              {residents.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.lotLabel})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Document Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. HOA Estoppel Certificate - Closing"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Issued / Closing Date</label>
            <input
              type="date"
              value={form.issuedDate}
              onChange={(e) => setForm({ ...form, issuedDate: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="Issued">Issued</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-primary mb-1">Notes</label>
            <input
              type="text"
              placeholder="Optional closing or balance verification notes"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-2 rounded-lg">
              <Upload className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              Estoppel PDF Upload (Simulated)
            </span>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
            >
              Add Estoppel Record
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-3">
        {estoppelRecords.map((rec) => {
          const res = residents.find((r) => r.id === rec.residentId);
          return (
            <div
              key={rec.id}
              className="bg-card border border-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="text-xs font-semibold text-muted-foreground">
                  {res ? `${res.name} (${res.lotLabel})` : rec.lotId} • {rec.issuedDate}
                </p>
                <p className="font-bold text-primary">{rec.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{rec.notes}</p>
              </div>
              <StatusBadge status={rec.status} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
