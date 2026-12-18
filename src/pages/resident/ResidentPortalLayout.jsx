import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ReceiptText,
  FileCheck2,
  FileText,
  CreditCard,
  FolderLock,
  Home,
} from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { UnauthorizedPage } from '../auth/UnauthorizedPage';

const PORTAL_NAV = [
  { to: '/portal', label: 'Dashboard', Icon: LayoutDashboard, end: true },
  { to: '/portal/ledger', label: 'My Ledger', Icon: ReceiptText },
  { to: '/portal/arc', label: 'ARC Forms', Icon: FileCheck2 },
  { to: '/portal/estoppel', label: 'Estoppel', Icon: FileText },
  { to: '/portal/pay', label: 'Pay Dues & Fines', Icon: CreditCard },
  { to: '/portal/finances', label: 'Financial Documents', Icon: FolderLock },
];

export function ResidentPortalLayout() {
  const { authRole, activeResident } = usePrototype();

  if (authRole === 'visitor') {
    return <UnauthorizedPage defaultState="visitor" />;
  }

  if (authRole === 'resident' && activeResident?.status === 'Inactive') {
    return <UnauthorizedPage defaultState="inactive" />;
  }

  return (
    <div className="bg-background min-h-[75vh]">
      {/* Top Banner matching Admin Demo UI concept */}
      <div className="bg-primary text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-accent">
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Resident Portal (Demo)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {authRole === 'admin'
                ? `Viewing Resident Portal: ${activeResident.name}`
                : `Welcome, ${activeResident.name}`}
            </h1>
            <p className="text-sm text-white/80 mt-0.5">{activeResident.lotLabel}</p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            <StatusBadge status={activeResident.status} />
            {authRole === 'admin' && (
              <Link
                to="/admin-demo"
                className="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent/90"
              >
                Back to Admin Demo
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* 12-Column Sidebar + Content Grid matching AdminDemoLayout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3">
          <nav
            aria-label="Resident portal navigation"
            className="bg-card border border-border rounded-xl p-2 flex flex-row lg:flex-col gap-1 overflow-x-auto"
          >
            {PORTAL_NAV.map(({ to, label, Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-primary hover:bg-muted'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-9 min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
