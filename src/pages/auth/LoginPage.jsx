import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, LogIn, ShieldCheck, AlertCircle } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { usePrototype } from '../../context/PrototypeContext';

export function LoginPage() {
  const { signInAs, residents } = usePrototype();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email address and password.');
      return;
    }

    if (email.toLowerCase().includes('admin')) {
      signInAs('admin');
      navigate('/admin-demo');
      return;
    }

    const matched = residents.find(
      (r) => r.email.toLowerCase() === email.trim().toLowerCase()
    );
    const target = matched || residents[0];
    signInAs('resident', target.id);
    if (target.status === 'Inactive') {
      navigate('/unauthorized?state=inactive');
    } else {
      navigate('/portal');
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Invite-Only Access"
        title="Resident Portal Sign In"
        description="Resident accounts are created by HOA Board invitation only. Public self-registration is not enabled."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Resident Sign In' }]}
      />

      <section className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-card border border-border rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-3 bg-muted/60 border border-border rounded-lg p-4 text-sm">
            <Lock className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-primary">Invite-Only Resident Access</p>
              <p className="text-muted-foreground mt-0.5">
                Only invited homeowners and authorized household members can sign in. Need
                an invitation? Contact{' '}
                <Link to="/contact" className="text-accent underline font-semibold">
                  hoa@thefloridahamlets.com
                </Link>
                .
              </p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-rose-200 bg-rose-50 p-3.5 flex items-center gap-2.5 text-sm text-rose-900"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-sm font-semibold text-primary mb-1">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="resident.due@demo.thefloridahamlets.com"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="login-password" className="block text-sm font-semibold text-primary">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs font-semibold text-accent hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter demo password"
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 pr-11 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground hover:text-primary"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Sign In to Portal (Demo)</span>
            </button>
          </form>

          <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>Received a Board invitation link?</span>
            <Link to="/invite" className="text-accent font-semibold hover:underline">
              Preview Invitation Password Setup →
            </Link>
          </div>
        </div>

        {/* Prototype Quick-Preview Accounts */}
        <div className="lg:col-span-5 bg-card border border-border rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <ShieldCheck className="w-5 h-5 text-accent" aria-hidden="true" />
            <h2 className="text-lg font-bold">Prototype Quick Sign-In</h2>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            For client review only: jump directly into simulated Resident or Board/Admin
            views without entering credentials. Production authentication is enforced
            server-side in WordPress.
          </p>
          <div className="space-y-2">
            {residents.slice(0, 5).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  signInAs('resident', r.id);
                  navigate('/portal');
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-lg border border-border hover:border-accent hover:bg-muted/40 transition-colors"
              >
                <p className="text-sm font-semibold text-primary">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.scenarioLabel}</p>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                signInAs('resident', 'res-06');
                navigate('/unauthorized?state=inactive');
              }}
              className="w-full text-left px-3.5 py-2.5 rounded-lg border border-border hover:border-amber-400 hover:bg-amber-50/40 transition-colors"
            >
              <p className="text-sm font-semibold text-primary">Preview Inactive Account State</p>
              <p className="text-xs text-muted-foreground">Robin Brooks (Inactive Resident)</p>
            </button>
            <button
              type="button"
              onClick={() => {
                signInAs('admin');
                navigate('/admin-demo');
              }}
              className="w-full text-left px-3.5 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <p className="text-sm font-semibold">Preview Board / Admin Demo</p>
              <p className="text-xs text-white/80">Future wp-admin HOA management workflows</p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
