import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';

export function InviteSetupPage() {
  const [expired, setExpired] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setCompleted(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="First-Time Resident Activation"
        title="Invitation Password Setup"
        description="Demonstrates the invite-only account activation screen when a resident clicks their Board invitation link."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Resident Sign In', to: '/login' },
          { label: 'Invitation Setup' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => {
              setExpired((v) => !v);
              setCompleted(false);
              setError('');
            }}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-border bg-card text-primary hover:bg-muted"
          >
            {expired ? 'Preview Valid Invitation' : 'Preview Expired Invitation'}
          </button>
        }
      />

      <section className="py-12 max-w-lg mx-auto px-4 sm:px-6">
        <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-5">
          {expired ? (
            <div className="space-y-4 text-center py-4">
              <AlertTriangle className="w-12 h-12 text-amber-600 mx-auto" aria-hidden="true" />
              <h2 className="text-xl font-bold text-primary">Invitation Link Expired</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This invitation link has expired or has already been used. Please contact
                the HOA Board to request a new invitation link.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
              >
                Request New Invitation Link
              </Link>
            </div>
          ) : completed ? (
            <div className="space-y-4 text-center py-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" aria-hidden="true" />
              <h2 className="text-xl font-bold text-primary">Account Activated (Demo)</h2>
              <p className="text-sm text-muted-foreground">
                Your simulated password has been set. No real credentials were saved in
                this frontend prototype.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
              >
                Proceed to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <KeyRound className="w-5 h-5 text-accent" aria-hidden="true" />
                <h2 className="text-lg font-bold">Set Your Resident Portal Password</h2>
              </div>
              <p className="text-xs text-muted-foreground">
                Invited Lot: <strong>Lot 01 — 2501 Hamlets Lane (Demo)</strong>
              </p>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 p-3 flex items-center gap-2 text-sm text-rose-900"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label htmlFor="invite-pw" className="block text-sm font-semibold text-primary mb-1">
                  New Password (min. 8 characters)
                </label>
                <input
                  id="invite-pw"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="invite-pw-confirm" className="block text-sm font-semibold text-primary mb-1">
                  Confirm New Password
                </label>
                <input
                  id="invite-pw-confirm"
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
              >
                Activate Resident Account (Demo)
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
