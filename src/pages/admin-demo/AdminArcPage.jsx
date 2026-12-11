import { useState } from 'react';
import { FileCheck2, Upload, CheckCircle2 } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { StatusBadge } from '../../components/common/StatusBadge';

export function AdminArcPage() {
  const { arcRequests, setArcRequests, residents } = usePrototype();
  const [statusFilter, setStatusFilter] = useState('All');
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({
    residentId: residents[0]?.id || 'res-01',
    title: '',
    submissionDate: '2027-01-12',
    status: 'Pending',
    boardNotes: '',
    pdfLabel: 'ARC-Uploaded-Demo.pdf',
  });

  const filtered = arcRequests.filter(
    (a) => statusFilter === 'All' || a.status === statusFilter
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const res = residents.find((r) => r.id === form.residentId);
    const created = {
      id: `arc-${Date.now()}`,
      residentId: form.residentId,
      lotId: res?.lotId || 'lot-01',
      title: form.title.trim(),
      submissionDate: form.submissionDate,
      approvalDate: form.status === 'Approved' ? form.submissionDate : null,
      status: form.status,
      boardNotes: form.boardNotes.trim() || 'Added by Board Admin (Demo).',
      pdfLabel: form.pdfLabel,
    };
    setArcRequests((prev) => [created, ...prev]);
    setForm((prev) => ({ ...prev, title: '', boardNotes: '' }));
    setToast('ARC record added & published to resident portal (demo).');
  };

  const updateStatus = (id, status) => {
    setArcRequests((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              approvalDate: status === 'Approved' ? '2027-01-15' : null,
            }
          : a
      )
    );
    setToast(`Updated ARC status to ${status}.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-primary">ARC Administration</h2>
          <p className="text-sm text-muted-foreground">
            Assign ARC records to residents, upload PDF decisions, and update approval statuses.
          </p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter ARC requests by status"
          className="rounded-lg border border-border bg-card px-3 py-2 text-sm self-start"
        >
          <option value="All">All Statuses</option>
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="Rejected">Rejected</option>
        </select>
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
          <FileCheck2 className="w-5 h-5 text-accent" aria-hidden="true" />
          <span>Add ARC Record</span>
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
            <label className="block text-xs font-semibold text-primary mb-1">Request Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Roof Shingle Replacement"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Submission Date</label>
            <input
              type="date"
              value={form.submissionDate}
              onChange={(e) => setForm({ ...form, submissionDate: e.target.value })}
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
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-primary mb-1">Board Notes</label>
            <input
              type="text"
              value={form.boardNotes}
              onChange={(e) => setForm({ ...form, boardNotes: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-lg">
              <Upload className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              PDF Upload State (Simulated): {form.pdfLabel}
            </span>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
            >
              Save &amp; Publish ARC Record
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-3">
        {filtered.map((arc) => {
          const res = residents.find((r) => r.id === arc.residentId);
          return (
            <div key={arc.id} className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-primary">{arc.title}</h3>
                  <StatusBadge status={arc.status} />
                </div>
                <p className="text-xs text-muted-foreground">
                  {res ? `${res.name} (${res.lotLabel})` : arc.lotId} • Submitted {arc.submissionDate}
                </p>
                <p className="text-xs text-foreground/80">{arc.boardNotes}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={arc.status}
                  onChange={(e) => updateStatus(arc.id, e.target.value)}
                  aria-label={`Change status for ${arc.title}`}
                  className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
