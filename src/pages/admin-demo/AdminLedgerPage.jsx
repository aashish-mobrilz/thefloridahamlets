import { useState } from 'react';
import { PlusCircle, CheckCircle2 } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { calculateResidentBalance } from '../../data/ledger';
import { formatBalanceLabel, formatCurrency } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/StatusBadge';

export function AdminLedgerPage() {
  const { residents, ledgerEntries, setLedgerEntries } = usePrototype();
  const [selectedResidentId, setSelectedResidentId] = useState(residents[0]?.id || 'res-01');
  const [toast, setToast] = useState('');

  const [form, setForm] = useState({
    date: '2027-01-15',
    description: '',
    entryType: 'Payment',
    billingCycle: 'Quarterly',
    amount: '-310.55',
    paymentMethod: 'Square',
    status: 'Paid',
    notes: 'Manually verified by Board.',
  });

  const resident = residents.find((r) => r.id === selectedResidentId) || residents[0];
  const entries = ledgerEntries.filter(
    (e) => e.residentId === resident.id || e.lotId === resident.lotId
  );
  const balance = calculateResidentBalance(ledgerEntries, resident.id, resident.lotId);
  const balanceInfo = formatBalanceLabel(balance);

  const handleAddEntry = (e) => {
    e.preventDefault();
    if (!form.description.trim()) return;
    const created = {
      id: `led-${Date.now()}`,
      residentId: resident.id,
      lotId: resident.lotId,
      date: form.date,
      description: form.description.trim(),
      entryType: form.entryType,
      billingCycle: form.billingCycle,
      amount: Number(form.amount || 0),
      paymentMethod: form.paymentMethod,
      status: form.status,
      notes: form.notes.trim(),
      enteredBy: 'Board Admin (Demo)',
    };
    setLedgerEntries((prev) => [created, ...prev]);
    setForm((prev) => ({ ...prev, description: '' }));
    setToast('Added manual ledger entry (prototype state).');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary">Ledger Administration</h2>
        <p className="text-sm text-muted-foreground">
          Payments are manually verified and entered by the Board; Square does not
          automatically update resident ledgers.
        </p>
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

      {/* Resident Selector & Balance */}
      <div className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <label className="block flex-1">
          <span className="text-xs font-semibold text-primary block mb-1">Select Resident / Lot</span>
          <select
            value={selectedResidentId}
            onChange={(e) => setSelectedResidentId(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          >
            {residents.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} ({r.lotLabel})
              </option>
            ))}
          </select>
        </label>
        <div className="text-left sm:text-right">
          <p className="text-xs uppercase font-semibold text-muted-foreground">Current Balance</p>
          <p className="text-2xl font-bold font-heading text-primary">{balanceInfo.text}</p>
        </div>
      </div>

      {/* Add Entry Form */}
      <form
        onSubmit={handleAddEntry}
        className="bg-card border border-border rounded-xl p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-primary flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-accent" aria-hidden="true" />
            <span>Add Manual Ledger Entry</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  entryType: 'Fine',
                  billingCycle: 'One-Time',
                  amount: '50.00',
                  paymentMethod: 'N/A',
                  status: 'Unpaid',
                  description: 'HOA Rule Violation Fine (Demo)',
                  notes: 'Issued by Board Admin.',
                }))
              }
              className="px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 text-rose-800 text-xs font-semibold hover:bg-rose-100"
            >
              + Add Fine
            </button>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  entryType: 'Late Fee',
                  billingCycle: 'One-Time',
                  amount: '25.00',
                  paymentMethod: 'N/A',
                  status: 'Unpaid',
                  description: 'Late Fee - By-Laws Section 6 (Demo)',
                  notes: 'Begins on 15th of due quarter.',
                }))
              }
              className="px-2.5 py-1 rounded-lg border border-amber-200 bg-amber-50 text-amber-900 text-xs font-semibold hover:bg-amber-100"
            >
              + Add Late Fee
            </button>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  entryType: 'Payment',
                  billingCycle: 'Quarterly',
                  amount: '-310.55',
                  paymentMethod: 'Square',
                  status: 'Paid',
                  description: 'Q1 Dues Payment - Verified by Board',
                  notes: 'Manually verified by Board.',
                }))
              }
              className="px-2.5 py-1 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100"
            >
              + Record Payment
            </button>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  entryType: 'Special Assessment',
                  billingCycle: 'One-Time',
                  amount: '150.00',
                  paymentMethod: 'N/A',
                  status: 'Unpaid',
                  description: 'Special Assessment - Common Area Repair (Demo)',
                  notes: 'Approved by Board.',
                }))
              }
              className="px-2.5 py-1 rounded-lg border border-sky-200 bg-sky-50 text-sky-900 text-xs font-semibold hover:bg-sky-100"
            >
              + Add Special Assessment
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Entry Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-primary mb-1">Description *</label>
            <input
              type="text"
              required
              placeholder="e.g. Q1 Dues Payment - Verified by Board"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Entry Type</label>
            <select
              value={form.entryType}
              onChange={(e) => setForm({ ...form, entryType: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="Dues">Dues</option>
              <option value="Fine">Fine</option>
              <option value="Late Fee">Late Fee</option>
              <option value="Special Assessment">Special Assessment</option>
              <option value="Payment">Payment</option>
              <option value="Credit">Credit</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Billing Cycle</label>
            <select
              value={form.billingCycle}
              onChange={(e) => setForm({ ...form, billingCycle: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="Monthly">Monthly</option>
              <option value="Quarterly">Quarterly</option>
              <option value="Semi-Annual">Semi-Annual</option>
              <option value="Annual">Annual</option>
              <option value="One-Time">One-Time</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">
              Amount (+charge / -payment)
            </label>
            <input
              type="number"
              step="0.01"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Payment Method</label>
            <select
              value={form.paymentMethod}
              onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="Square">Square</option>
              <option value="Zelle">Zelle</option>
              <option value="Check">Check</option>
              <option value="N/A">N/A</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Partial">Partial</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">Notes</label>
            <input
              type="text"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
        >
          Save Ledger Entry (Demo)
        </button>
      </form>

      {/* Resident History */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="divide-y divide-border">
          {entries.map((e) => (
            <div
              key={e.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
            >
              <div>
                <p className="font-semibold text-primary">{e.description}</p>
                <p className="text-xs text-muted-foreground">
                  {e.date} • {e.entryType} • {e.paymentMethod} • {e.notes}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-primary">{formatCurrency(e.amount)}</span>
                <StatusBadge status={e.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
