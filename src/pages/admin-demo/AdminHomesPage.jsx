import { useState } from 'react';
import { Search, Home } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { StatusBadge } from '../../components/common/StatusBadge';

export function AdminHomesPage() {
  const { homes, residents } = usePrototype();
  const [search, setSearch] = useState('');
  const [selectedHomeId, setSelectedHomeId] = useState(homes[0]?.id || null);

  const filtered = homes.filter(
    (h) =>
      h.lotNumber.toLowerCase().includes(search.toLowerCase()) ||
      h.address.toLowerCase().includes(search.toLowerCase())
  );

  const selectedHome = homes.find((h) => h.id === selectedHomeId);
  const linkedResidents = selectedHome
    ? residents.filter((r) => r.lotId === selectedHome.id)
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-primary">Homes / Lots (51 Total)</h2>
          <p className="text-sm text-muted-foreground">
            Supports one-home-to-one-or-more-resident-accounts (e.g., Lot 01).
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter lot or address..."
            aria-label="Filter lots"
            className="w-full rounded-lg border border-border bg-card pl-9 pr-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-card border border-border rounded-xl overflow-hidden max-h-[540px] overflow-y-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="sticky top-0 bg-muted border-b border-border text-xs uppercase text-primary">
              <tr>
                <th className="py-3 px-4 font-semibold">Lot</th>
                <th className="py-3 px-4 font-semibold">Address (Demo)</th>
                <th className="py-3 px-4 font-semibold">Accounts</th>
                <th className="py-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((home) => {
                const count = residents.filter((r) => r.lotId === home.id).length;
                return (
                  <tr
                    key={home.id}
                    onClick={() => setSelectedHomeId(home.id)}
                    className={`cursor-pointer transition-colors ${
                      selectedHomeId === home.id ? 'bg-accent/10' : 'hover:bg-muted/40'
                    }`}
                  >
                    <td className="py-3 px-4 font-semibold text-primary whitespace-nowrap">
                      {home.lotNumber}
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{home.address}</td>
                    <td className="py-3 px-4 text-primary font-semibold">{count}</td>
                    <td className="py-3 px-4">
                      <StatusBadge status={home.accountStatus} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-5 bg-card border border-border rounded-xl p-6 space-y-4 self-start">
          {selectedHome ? (
            <>
              <div className="flex items-center gap-2 text-primary">
                <Home className="w-5 h-5 text-accent" aria-hidden="true" />
                <h3 className="text-xl font-bold">{selectedHome.lotNumber} Details</h3>
              </div>
              <div className="text-sm space-y-1.5">
                <p><strong>Address:</strong> {selectedHome.address}</p>
                <p><strong>Occupancy:</strong> {selectedHome.occupancyStatus}</p>
                <p><strong>Notes:</strong> {selectedHome.notes}</p>
              </div>
              <div className="pt-3 border-t border-border space-y-2">
                <h4 className="text-sm font-bold text-primary">
                  Linked Resident Accounts ({linkedResidents.length})
                </h4>
                {linkedResidents.length === 0 ? (
                  <p className="text-xs text-muted-foreground">
                    No demo resident accounts linked to this lot yet.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {linkedResidents.map((r) => (
                      <div key={r.id} className="p-3 rounded-lg bg-muted/50 border border-border text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-primary">{r.name}</span>
                          <StatusBadge status={r.status} />
                        </div>
                        <p className="text-muted-foreground mt-1">{r.email}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Select a lot to view details.</p>
          )}
        </div>
      </div>
    </div>
  );
}
