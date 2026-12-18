import { useState } from 'react';
import { ReceiptText, Search } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { calculateResidentBalance } from '../../data/ledger';
import { formatBalanceLabel, formatCurrency } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/StatusBadge';

export function ResidentLedgerPage() {
  const { activeResident, ledgerEntries } = usePrototype();
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateSearch, setDateSearch] = useState('');

  const residentEntries = ledgerEntries.filter(
    (e) => e.residentId === activeResident.id || e.lotId === activeResident.lotId
  );

  const filtered = residentEntries.filter((e) => {
    if (typeFilter !== 'All' && e.entryType !== typeFilter) return false;
    if (statusFilter !== 'All' && e.status !== statusFilter) return false;
    if (
      dateSearch.trim() &&
      !e.date.includes(dateSearch.trim()) &&
      !e.description.toLowerCase().includes(dateSearch.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const balance = calculateResidentBalance(
    ledgerEntries,
    activeResident.id,
    activeResident.lotId
  );
  const balanceInfo = formatBalanceLabel(balance);

  return (
    <div className="space-y-6">
      {/* Balance Banner */}
      <div className="bg-card border border-border rounded-xl p-6">
        <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
          My Ledger Balance ({activeResident.lotLabel})
        </p>
        <p className="text-3xl font-bold font-heading text-primary mt-1">
          {balanceInfo.text}
        </p>
        {balance < 0 && (
          <p className="text-xs text-sky-700 font-semibold mt-1">
            Overpayment credit balance will apply toward future assessments.
          </p>
        )}
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="block">
          <span className="text-xs font-semibold text-primary block mb-1">Search Date / Description</span>
          <div className="relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={dateSearch}
              onChange={(e) => setDateSearch(e.target.value)}
              placeholder="e.g. 2027-01 or Dues"
              className="w-full rounded-lg border border-border bg-background pl-9 pr-3 py-2 text-sm"
            />
          </div>
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-primary block mb-1">Entry Type</span>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="All">All Types</option>
            <option value="Dues">Dues</option>
            <option value="Fine">Fine</option>
            <option value="Late Fee">Late Fee</option>
            <option value="Special Assessment">Special Assessment</option>
            <option value="Payment">Payment</option>
            <option value="Credit">Credit</option>
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-primary block mb-1">Status</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="All">All Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
            <option value="Partial">Partial</option>
          </select>
        </label>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-10 text-center space-y-2">
          <ReceiptText className="w-10 h-10 text-muted-foreground mx-auto" aria-hidden="true" />
          <h2 className="text-lg font-bold text-primary">No Ledger Entries Found</h2>
          <p className="text-sm text-muted-foreground">
            There are no ledger entries matching your current filters.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-card border border-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-muted/70 border-b border-border text-xs uppercase tracking-wider text-primary">
                    <th className="py-3 px-4 font-semibold">Date</th>
                    <th className="py-3 px-4 font-semibold">Description</th>
                    <th className="py-3 px-4 font-semibold">Type</th>
                    <th className="py-3 px-4 font-semibold">Cycle</th>
                    <th className="py-3 px-4 font-semibold">Method</th>
                    <th className="py-3 px-4 font-semibold text-right">Amount</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((entry) => (
                    <tr key={entry.id} className="hover:bg-muted/30">
                      <td className="py-3.5 px-4 whitespace-nowrap text-muted-foreground">
                        {entry.date}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-primary">{entry.description}</p>
                        {entry.notes && (
                          <p className="text-xs text-muted-foreground mt-0.5">{entry.notes}</p>
                        )}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{entry.entryType}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{entry.billingCycle}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">{entry.paymentMethod}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right font-bold text-primary">
                        {formatCurrency(entry.amount)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusBadge status={entry.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filtered.map((entry) => (
              <div
                key={entry.id}
                className="bg-card border border-border rounded-xl p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-muted-foreground">{entry.date}</p>
                    <p className="font-bold text-primary">{entry.description}</p>
                  </div>
                  <StatusBadge status={entry.status} />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground pt-1 border-t border-border/60">
                  <span>Type: <strong className="text-foreground">{entry.entryType}</strong></span>
                  <span>Cycle: <strong className="text-foreground">{entry.billingCycle}</strong></span>
                  <span>Method: <strong className="text-foreground">{entry.paymentMethod}</strong></span>
                  <span>Amount: <strong className="text-primary">{formatCurrency(entry.amount)}</strong></span>
                </div>
                {entry.notes && (
                  <p className="text-xs text-muted-foreground italic">{entry.notes}</p>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
