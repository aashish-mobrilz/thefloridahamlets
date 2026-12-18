import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  Users,
  ReceiptText,
  FileCheck2,
  FolderLock,
  FileText,
  CreditCard,
  Shield,
} from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';

const ADMIN_NAV = [
  { to: '/admin-demo', label: 'Overview', Icon: LayoutDashboard, end: true },
  { to: '/admin-demo/homes', label: 'Homes / Lots (51)', Icon: Home },
  { to: '/admin-demo/residents', label: 'Residents', Icon: Users },
  { to: '/admin-demo/ledger', label: 'Ledger', Icon: ReceiptText },
  { to: '/admin-demo/arc', label: 'ARC Forms', Icon: FileCheck2 },
  { to: '/admin-demo/estoppel', label: 'Estoppel', Icon: FileText },
  { to: '/admin-demo/finances', label: 'Financial PDFs', Icon: FolderLock },
  { to: '/admin-demo/content', label: 'Resources & News', Icon: FileText },
  { to: '/admin-demo/payments', label: 'Payment Settings', Icon: CreditCard },
];

export function AdminDemoLayout() {
  const { authRole, signInAs } = usePrototype();

  return (
    <div className="bg-background min-h-[75vh]">
      <div className="bg-primary text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-accent">
              <Shield className="w-4 h-4" aria-hidden="true" />
              <span>Admin Demo: Future WordPress Admin Concept</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              HOA Board Management Prototype
            </h1>
          </div>
          {authRole !== 'admin' && (
            <button
              type="button"
              onClick={() => signInAs('admin')}
              className="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent/90 self-start sm:self-center"
            >
              Switch Active Role to Board Admin
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3">
          <nav
            aria-label="Admin Demo navigation"
            className="bg-card border border-border rounded-xl p-2 flex flex-row lg:flex-col gap-1 overflow-x-auto"
          >
            {ADMIN_NAV.map(({ to, label, Icon, end }) => (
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
