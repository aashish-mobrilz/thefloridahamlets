import { useSearchParams, Link } from 'react-router-dom';
import { Lock, UserX, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';

const STATES = {
  visitor: {
    title: 'Sign In Required',
    badge: 'Protected Resident Area',
    Icon: Lock,
    description:
      'You must be signed in with an invited resident account to view this protected page. Production access control will be enforced server-side in WordPress.',
    primaryAction: { label: 'Resident Sign In', to: '/login' },
  },
  inactive: {
    title: 'Account Inactive',
    badge: 'Inactive Resident Account',
    Icon: UserX,
    description:
      'Your resident portal account is currently marked Inactive (e.g., pending property transfer or Board reactivation). Please contact the HOA Board for assistance.',
    primaryAction: { label: 'Contact HOA Board', to: '/contact' },
  },
  role: {
    title: 'Insufficient Role Permissions',
    badge: 'Role Boundary Demonstration',
    Icon: ShieldAlert,
    description:
      'Your current demo role does not have permission to access this screen. Switch roles in the Prototype Control Bar or sign in with an authorized account.',
    primaryAction: { label: 'Return Home', to: '/' },
  },
};

export function UnauthorizedPage({ defaultState = 'visitor' }) {
  const [params, setParams] = useSearchParams();
  const currentKey = params.get('state') || defaultState;
  const current = STATES[currentKey] || STATES.visitor;
  const { Icon } = current;

  return (
    <div>
      <PageHeader
        eyebrow="Access Control Presentation"
        title={current.title}
        description="UI demonstration of protected access boundaries. Real authorization is enforced server-side in WordPress."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Access Notice' }]}
      />

      <section className="py-12 max-w-2xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap gap-2 justify-center">
          <button
            type="button"
            onClick={() => setParams({ state: 'visitor' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              currentKey === 'visitor'
                ? 'bg-primary text-white'
                : 'bg-card border border-border text-primary'
            }`}
          >
            1. Logged-Out Visitor
          </button>
          <button
            type="button"
            onClick={() => setParams({ state: 'inactive' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              currentKey === 'inactive'
                ? 'bg-primary text-white'
                : 'bg-card border border-border text-primary'
            }`}
          >
            2. Inactive Resident
          </button>
          <button
            type="button"
            onClick={() => setParams({ state: 'role' })}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              currentKey === 'role'
                ? 'bg-primary text-white'
                : 'bg-card border border-border text-primary'
            }`}
          >
            3. Insufficient Role
          </button>
        </div>

        <div className="bg-card border border-border rounded-xl p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center mx-auto">
            <Icon className="w-7 h-7" aria-hidden="true" />
          </div>
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded bg-muted text-primary">
            {current.badge}
          </span>
          <h2 className="text-2xl font-bold text-primary">{current.title}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{current.description}</p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to={current.primaryAction.to}
              className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
            >
              {current.primaryAction.label}
            </Link>
            <Link
              to="/"
              className="px-5 py-2.5 rounded-lg border border-border bg-card text-primary text-sm font-semibold hover:bg-muted"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
