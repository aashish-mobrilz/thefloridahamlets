import { Link } from 'react-router-dom';
import {
  Home,
  Users,
  ReceiptText,
  FileCheck2,
  AlertTriangle,
  UserPlus,
  PlusCircle,
  Upload,
  ArrowRight,
} from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import {
  formatCurrency,
  formatShortDate,
  cleanDemoLabel,
  formatLotLabel,
} from '../../utils/formatters';
import { StatusBadge } from '../../components/common/StatusBadge';

export function AdminOverviewPage() {
  const { homes, residents, ledgerEntries, arcRequests } = usePrototype();

  const activeResidents = residents.filter((r) => r.status === 'Active').length;
  const pendingArcList = arcRequests.filter((a) => a.status === 'Pending');
  const totalOutstanding = ledgerEntries.reduce(
    (sum, e) => sum + Number(e.amount || 0),
    0
  );

  const openFinesAndLateFees = ledgerEntries.filter(
    (e) => (e.entryType === 'Fine' || e.entryType === 'Late Fee') && e.status !== 'Paid'
  );
  const recentEntries = [...ledgerEntries]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  const getResidentName = (residentId, lotId) => {
    const res = residents.find((r) => r.id === residentId);
    return res ? cleanDemoLabel(res.name) : formatLotLabel(lotId);
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-950">
        <strong>Prototype Notice:</strong> All counts and financial totals below are
        calculated from clearly labelled demonstration data for wp-admin workflow approval.
      </div>

      {/* 1. Quick Board Tasks Bar */}
      <div className="bg-card border border-border rounded-xl p-4">
        <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-3">
          Common Board Tasks
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Link
            to="/admin-demo/residents"
            className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            <UserPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Add / Invite Resident</span>
          </Link>
          <Link
            to="/admin-demo/ledger"
            className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent/90 transition-colors"
          >
            <PlusCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Post Payment or Fine</span>
          </Link>
          <Link
            to="/admin-demo/arc"
            className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border border-border bg-background text-primary text-xs font-semibold hover:bg-muted transition-colors"
          >
            <FileCheck2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>Review Pending ARC ({pendingArcList.length})</span>
          </Link>
          <Link
            to="/admin-demo/finances"
            className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border border-border bg-background text-primary text-xs font-semibold hover:bg-muted transition-colors"
          >
            <Upload className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>Upload Financial PDF</span>
          </Link>
        </div>
      </div>

      {/* 2. Clickable KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/admin-demo/homes"
          className="bg-card border border-border rounded-xl p-5 hover:border-accent transition-colors block"
        >
          <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold uppercase">
            <span>Total Homes</span>
            <Home className="w-4 h-4 text-accent" aria-hidden="true" />
          </div>
          <p className="text-3xl font-bold font-heading text-primary mt-2">{homes.length}</p>
          <p className="text-xs text-accent font-semibold mt-1">View all 51 lots →</p>
        </Link>

        <Link
          to="/admin-demo/residents"
          className="bg-card border border-border rounded-xl p-5 hover:border-accent transition-colors block"
        >
          <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold uppercase">
            <span>Active Accounts</span>
            <Users className="w-4 h-4 text-accent" aria-hidden="true" />
          </div>
          <p className="text-3xl font-bold font-heading text-primary mt-2">{activeResidents}</p>
          <p className="text-xs text-accent font-semibold mt-1">
            Manage {residents.length} demo profiles →
          </p>
        </Link>

        <Link
          to="/admin-demo/ledger"
          className="bg-card border border-border rounded-xl p-5 hover:border-accent transition-colors block"
        >
          <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold uppercase">
            <span>Demo Ledger Net</span>
            <ReceiptText className="w-4 h-4 text-accent" aria-hidden="true" />
          </div>
          <p className="text-3xl font-bold font-heading text-primary mt-2">
            {formatCurrency(totalOutstanding)}
          </p>
          <p className="text-xs text-accent font-semibold mt-1">Open Ledger Admin →</p>
        </Link>

        <Link
          to="/admin-demo/arc"
          className="bg-card border border-border rounded-xl p-5 hover:border-accent transition-colors block"
        >
          <div className="flex items-center justify-between text-muted-foreground text-xs font-semibold uppercase">
            <span>Pending ARC</span>
            <FileCheck2 className="w-4 h-4 text-accent" aria-hidden="true" />
          </div>
          <p className="text-3xl font-bold font-heading text-primary mt-2">
            {pendingArcList.length}
          </p>
          <p className="text-xs text-accent font-semibold mt-1">Review ARC queue →</p>
        </Link>
      </div>

      {/* 3. Open Fines & Late Fees + Pending ARC Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
              <h2 className="text-lg font-bold text-primary">
                Open Fines &amp; Late Fees ({openFinesAndLateFees.length})
              </h2>
            </div>
            <Link to="/admin-demo/ledger" className="text-xs font-semibold text-accent hover:underline">
              + Issue Fine / Fee
            </Link>
          </div>

          {openFinesAndLateFees.length === 0 ? (
            <p className="text-sm text-muted-foreground">No open fines or late fees.</p>
          ) : (
            <div className="divide-y divide-border">
              {openFinesAndLateFees.map((entry) => (
                <div
                  key={entry.id}
                  className="py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-primary truncate">
                      {cleanDemoLabel(entry.description)}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground/80">
                        {getResidentName(entry.residentId, entry.lotId)}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-muted text-primary font-medium text-[11px]">
                        {formatLotLabel(entry.lotId)}
                      </span>
                      <span>{formatShortDate(entry.date)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-bold text-rose-700">{formatCurrency(entry.amount)}</span>
                    <StatusBadge status={entry.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-card border border-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
              <h2 className="text-lg font-bold text-primary">
                Pending ARC Requests ({pendingArcList.length})
              </h2>
            </div>
            <Link to="/admin-demo/arc" className="text-xs font-semibold text-accent hover:underline">
              Manage ARC →
            </Link>
          </div>

          {pendingArcList.length === 0 ? (
            <p className="text-sm text-muted-foreground">No pending ARC requests.</p>
          ) : (
            <div className="divide-y divide-border">
              {pendingArcList.map((arc) => (
                <div
                  key={arc.id}
                  className="py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-primary truncate">
                      {cleanDemoLabel(arc.title)}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground/80">
                        {getResidentName(arc.residentId, arc.lotId)}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-muted text-primary font-medium text-[11px]">
                        {formatLotLabel(arc.lotId)}
                      </span>
                      <span>{formatShortDate(arc.submissionDate)}</span>
                    </div>
                  </div>
                  <StatusBadge status={arc.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 4. Recent Ledger Activity */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-primary">Recently Added Demo Ledger Entries</h2>
          <Link
            to="/admin-demo/ledger"
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
          >
            <span>Manage All Entries</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="divide-y divide-border">
          {recentEntries.map((entry) => (
            <div
              key={entry.id}
              className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
            >
              <div>
                <p className="font-semibold text-primary">
                  {cleanDemoLabel(entry.description)}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground/80">
                    {getResidentName(entry.residentId, entry.lotId)}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-muted text-primary font-medium text-[11px]">
                    {formatLotLabel(entry.lotId)}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-accent/10 text-accent font-semibold text-[11px]">
                    {entry.entryType}
                  </span>
                  <span>{formatShortDate(entry.date)}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-primary">{formatCurrency(entry.amount)}</span>
                <StatusBadge status={entry.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
