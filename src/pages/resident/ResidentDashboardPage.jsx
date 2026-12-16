import { Link } from 'react-router-dom';
import {
  ReceiptText,
  FileCheck2,
  CreditCard,
  FolderLock,
  ArrowRight,
  Calendar,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { calculateResidentBalance } from '../../data/ledger';
import {
  formatBalanceLabel,
  formatCurrency,
  formatShortDate,
  cleanDemoLabel,
} from '../../utils/formatters';
import { StatusBadge } from '../../components/common/StatusBadge';

export function ResidentDashboardPage() {
  const { activeResident, ledgerEntries, arcRequests, announcements } = usePrototype();

  const myLedger = ledgerEntries.filter(
    (e) => e.residentId === activeResident.id || e.lotId === activeResident.lotId
  );
  const myArc = arcRequests.filter(
    (a) => a.residentId === activeResident.id || a.lotId === activeResident.lotId
  );
  const balance = calculateResidentBalance(
    ledgerEntries,
    activeResident.id,
    activeResident.lotId
  );
  const balanceInfo = formatBalanceLabel(balance);
  const openFines = myLedger.filter(
    (e) => (e.entryType === 'Fine' || e.entryType === 'Late Fee') && e.status !== 'Paid'
  );
  const finesTotal = openFines.reduce((sum, e) => sum + Number(e.amount || 0), 0);

  return (
    <div className="space-y-6">
      {/* 1. Friendly Account Status Banner */}
      <div
        className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          balance > 0
            ? 'bg-primary text-white border-primary'
            : balance < 0
            ? 'bg-sky-50 border-sky-200 text-sky-950'
            : 'bg-emerald-50 border-emerald-200 text-emerald-950'
        }`}
      >
        <div className="flex items-start gap-3">
          {balance > 0 ? (
            <CreditCard className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2
              className={`w-5 h-5 shrink-0 mt-0.5 ${
                balance < 0 ? 'text-sky-700' : 'text-emerald-700'
              }`}
              aria-hidden="true"
            />
          )}
          <div>
            <p className="font-bold text-base">
              {balance > 0
                ? `Current Balance Due: ${formatCurrency(balance)}`
                : balance < 0
                ? `Account Credit: ${formatCurrency(Math.abs(balance))}`
                : 'Your HOA Account Is Paid in Full ($0.00 Due)'}
            </p>
            <p
              className={`text-xs mt-0.5 ${
                balance > 0 ? 'text-white/80' : 'text-muted-foreground'
              }`}
            >
              {balance > 0
                ? 'Pay online via Square, Zelle (hoa@thefloridahamlets.com), or Check Drop-Box (2539 Hamlets Lane).'
                : balance < 0
                ? 'Your overpayment credit will automatically apply to future quarterly dues.'
                : 'Thank you! No dues, fines, or late fees are currently owed.'}
            </p>
          </div>
        </div>

        <Link
          to={balance > 0 ? '/portal/pay' : '/portal/ledger'}
          className={`px-4 py-2 rounded-lg text-xs font-semibold shrink-0 self-start sm:self-center ${
            balance > 0
              ? 'bg-accent text-white hover:bg-accent/90'
              : 'bg-primary text-white hover:bg-primary/90'
          }`}
        >
          {balance > 0 ? 'Pay Dues & Fines →' : 'View My Ledger →'}
        </Link>
      </div>

      {/* 2. Clickable Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/portal/ledger"
          className="bg-card border border-border rounded-xl p-5 hover:border-accent transition-colors space-y-1.5 block"
        >
          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
            Account Balance
          </p>
          <p
            className={`text-2xl sm:text-3xl font-bold font-heading ${
              balanceInfo.kind === 'credit'
                ? 'text-sky-700'
                : balanceInfo.kind === 'paid'
                ? 'text-emerald-700'
                : 'text-primary'
            }`}
          >
            {balanceInfo.text}
          </p>
          <p className="text-xs font-semibold text-accent">Open My Ledger →</p>
        </Link>

        <Link
          to={openFines.length > 0 ? '/portal/pay' : '/portal/ledger'}
          className="bg-card border border-border rounded-xl p-5 hover:border-accent transition-colors space-y-1.5 block"
        >
          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
            Open Fines &amp; Late Fees
          </p>
          <p
            className={`text-2xl sm:text-3xl font-bold font-heading ${
              finesTotal > 0 ? 'text-rose-700' : 'text-emerald-700'
            }`}
          >
            {formatCurrency(finesTotal)}
          </p>
          <p className="text-xs font-semibold text-accent">
            {openFines.length > 0
              ? `${openFines.length} open item(s) - pay now →`
              : 'All clear'}
          </p>
        </Link>

        <div className="bg-card border border-border rounded-xl p-5 space-y-1.5">
          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
            Assigned Lot
          </p>
          <p className="text-sm font-bold text-primary leading-snug">{activeResident.lotLabel}</p>
          <div className="pt-1">
            <StatusBadge status={activeResident.status} />
          </div>
        </div>

        <Link
          to="/portal/arc"
          className="bg-card border border-border rounded-xl p-5 hover:border-accent transition-colors space-y-1.5 block"
        >
          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
            ARC Requests
          </p>
          <p className="text-2xl sm:text-3xl font-bold font-heading text-primary">
            {myArc.length}
          </p>
          <p className="text-xs font-semibold text-accent">View ARC status →</p>
        </Link>
      </div>

      {/* 3. Itemized Open Fines & Late Fees Alert (when present) */}
      {openFines.length > 0 && (
        <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-rose-900">
              <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold">Open Fines &amp; Late Fees</h2>
                <p className="text-xs text-rose-800">
                  Total unpaid: <strong>{formatCurrency(finesTotal)}</strong>
                </p>
              </div>
            </div>
            <Link
              to="/portal/pay"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90 self-start sm:self-center"
            >
              <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pay Dues &amp; Fines</span>
            </Link>
          </div>

          <div className="divide-y divide-rose-200/80 bg-card border border-rose-200 rounded-lg px-4">
            {openFines.map((item) => (
              <div
                key={item.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
              >
                <div>
                  <p className="font-semibold text-primary">
                    {cleanDemoLabel(item.description)}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 font-semibold text-[11px]">
                      {item.entryType}
                    </span>
                    <span>{formatShortDate(item.date)}</span>
                    {item.notes && <span className="text-muted-foreground">({item.notes})</span>}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-rose-700">{formatCurrency(item.amount)}</span>
                  <StatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            to: '/portal/ledger',
            title: 'My Ledger',
            desc: 'Itemized dues, payments & credits',
            Icon: ReceiptText,
          },
          {
            to: '/portal/arc',
            title: 'ARC Forms',
            desc: 'Track exterior change approvals',
            Icon: FileCheck2,
          },
          {
            to: '/portal/finances',
            title: 'Finances',
            desc: "Budget & Treasurer's Reports",
            Icon: FolderLock,
          },
          {
            to: '/portal/pay',
            title: 'Pay Dues & Fines',
            desc: 'Square, Zelle & Check Drop-Box',
            Icon: CreditCard,
          },
        ].map(({ to, title, desc, Icon }) => (
          <Link
            key={to}
            to={to}
            className="group rounded-xl border border-border bg-card p-4 hover:border-accent transition-all flex items-start gap-3"
          >
            <Icon className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-sm text-primary group-hover:text-accent">{title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* 5. Recent Ledger + ARC Summary + Board Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-card border border-border rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-primary">Recent Ledger Activity</h2>
            <Link to="/portal/ledger" className="text-xs font-semibold text-accent hover:underline">
              Full Ledger →
            </Link>
          </div>
          {myLedger.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4">No ledger entries on file yet.</p>
          ) : (
            <div className="divide-y divide-border">
              {myLedger.slice(0, 4).map((entry) => (
                <div
                  key={entry.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-primary">
                      {cleanDemoLabel(entry.description)}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <span className="px-1.5 py-0.5 rounded bg-muted text-primary font-semibold text-[11px]">
                        {entry.entryType}
                      </span>
                      <span>{formatShortDate(entry.date)}</span>
                      {entry.paymentMethod !== 'N/A' && <span>via {entry.paymentMethod}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-primary">
                      {formatCurrency(entry.amount)}
                    </span>
                    <StatusBadge status={entry.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* ARC Status Summary */}
          <div className="bg-card border border-border rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-primary">ARC Status Summary</h2>
              <Link to="/portal/arc" className="text-xs font-semibold text-accent hover:underline">
                View All →
              </Link>
            </div>
            {myArc.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No ARC forms on file yet. Download the ARC form from{' '}
                <Link to="/resources" className="text-accent underline">
                  Resources
                </Link>
                .
              </p>
            ) : (
              <div className="space-y-2.5">
                {myArc.slice(0, 2).map((arc) => (
                  <div
                    key={arc.id}
                    className="p-3 rounded-lg bg-muted/50 border border-border flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-primary truncate">
                        {cleanDemoLabel(arc.title)}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {formatShortDate(arc.submissionDate)}
                      </p>
                    </div>
                    <StatusBadge status={arc.status} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Board Notices */}
          <div className="bg-card border border-border rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-primary">Board Notices</h2>
              <Link to="/news" className="text-xs font-semibold text-accent hover:underline">
                All News <ArrowRight className="w-3 h-3 inline" aria-hidden="true" />
              </Link>
            </div>
            <div className="space-y-2.5">
              {announcements.slice(0, 2).map((a) => (
                <Link
                  key={a.id}
                  to={`/news/${a.id}`}
                  className="block p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    {a.dateDisplay}
                  </p>
                  <p className="text-sm font-semibold text-primary mt-1">{a.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
