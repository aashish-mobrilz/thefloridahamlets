import { useState } from 'react';
import { UserPlus, Mail, Search, CheckCircle2 } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { StatusBadge } from '../../components/common/StatusBadge';

export function AdminResidentsPage() {
  const { residents, setResidents, homes } = usePrototype();
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(residents[0]?.id || null);
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState('');

  const [newRes, setNewRes] = useState({
    name: '',
    email: '',
    phone: '',
    lotId: homes[0]?.id || 'lot-01',
    status: 'Active',
  });

  const filtered = residents.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase()) ||
      r.lotLabel.toLowerCase().includes(search.toLowerCase())
  );

  const selected = residents.find((r) => r.id === selectedId);

  const handleAddResident = (e) => {
    e.preventDefault();
    if (!newRes.name.trim() || !newRes.email.trim()) return;
    const lot = homes.find((h) => h.id === newRes.lotId);
    const created = {
      id: `res-${Date.now()}`,
      name: newRes.name.trim(),
      email: newRes.email.trim(),
      phone: newRes.phone.trim() || '(407) 555-0199',
      lotId: newRes.lotId,
      lotLabel: lot ? `${lot.lotNumber} — ${lot.address}` : newRes.lotId,
      status: newRes.status,
      invitationStatus: 'Pending Invite',
      role: 'resident',
      scenarioLabel: 'Newly Added Demo Resident',
    };
    setResidents((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setShowAdd(false);
    setNewRes({ name: '', email: '', phone: '', lotId: homes[0]?.id || 'lot-01', status: 'Active' });
    setToast(`Added ${created.name} and queued invite-only email (simulated).`);
  };

  const toggleStatus = (id) => {
    setResidents((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === 'Active' ? 'Inactive' : 'Active' } : r
      )
    );
    setToast('Updated resident account status (prototype state).');
  };

  const resendInvite = (res) => {
    setResidents((prev) =>
      prev.map((r) => (r.id === res.id ? { ...r, invitationStatus: 'Pending Invite' } : r))
    );
    setToast(`Simulated invitation email resent to ${res.email}.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-primary">Resident Management</h2>
          <p className="text-sm text-muted-foreground">
            Invite-only resident creation and management. Public self-registration is disabled.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 self-start"
        >
          <UserPlus className="w-4 h-4" aria-hidden="true" />
          <span>{showAdd ? 'Cancel' : 'Add & Invite Resident'}</span>
        </button>
      </div>

      {toast && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 flex items-center justify-between text-sm text-emerald-900"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            {toast}
          </span>
          <button type="button" onClick={() => setToast('')} className="text-xs font-semibold underline">
            Dismiss
          </button>
        </div>
      )}

      {showAdd && (
        <form
          onSubmit={handleAddResident}
          className="bg-card border border-border rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={newRes.name}
              onChange={(e) => setNewRes({ ...newRes, name: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Email *</label>
            <input
              type="email"
              required
              value={newRes.email}
              onChange={(e) => setNewRes({ ...newRes, email: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Phone</label>
            <input
              type="text"
              value={newRes.phone}
              onChange={(e) => setNewRes({ ...newRes, phone: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Assigned Lot</label>
            <select
              value={newRes.lotId}
              onChange={(e) => setNewRes({ ...newRes, lotId: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              {homes.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.lotNumber} — {h.address}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90"
            >
              Save Resident &amp; Send Invite (Demo)
            </button>
          </div>
        </form>
      )}

      <div className="relative">
        <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search residents by name, email, or lot..."
          aria-label="Search residents"
          className="w-full rounded-lg border border-border bg-card pl-9 pr-3 py-2.5 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-card border border-border rounded-xl overflow-hidden">
          <div className="divide-y divide-border">
            {filtered.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedId(r.id)}
                className={`w-full text-left p-4 flex items-center justify-between gap-3 transition-colors ${
                  selectedId === r.id ? 'bg-accent/10' : 'hover:bg-muted/40'
                }`}
              >
                <div>
                  <p className="font-bold text-primary text-sm">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.lotLabel}</p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={r.invitationStatus} />
                  <StatusBadge status={r.status} />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-card border border-border rounded-xl p-6 space-y-4 self-start">
          {selected && (
            <>
              <h3 className="text-xl font-bold text-primary">{selected.name}</h3>
              <div className="text-sm space-y-1.5">
                <p><strong>Email:</strong> {selected.email}</p>
                <p><strong>Phone:</strong> {selected.phone}</p>
                <p><strong>Lot:</strong> {selected.lotLabel}</p>
                <p className="flex items-center gap-2">
                  <strong>Status:</strong> <StatusBadge status={selected.status} />
                </p>
                <p className="flex items-center gap-2">
                  <strong>Invitation:</strong> <StatusBadge status={selected.invitationStatus} />
                </p>
              </div>
              <div className="pt-3 border-t border-border flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleStatus(selected.id)}
                  className="px-3.5 py-2 rounded-lg border border-border text-xs font-semibold text-primary hover:bg-muted"
                >
                  Toggle Active / Inactive
                </button>
                <button
                  type="button"
                  onClick={() => resendInvite(selected)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent/90"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resend Invitation</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
