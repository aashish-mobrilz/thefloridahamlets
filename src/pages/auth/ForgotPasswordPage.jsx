import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle'); // 'idle' | 'sent' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState('error');
      setErrorMsg('Please enter a valid registered email address.');
      return;
    }
    if (email.toLowerCase().includes('unknown')) {
      setState('error');
      setErrorMsg('Demo error: That email is not registered as an invited resident.');
      return;
    }
    setErrorMsg('');
    setState('sent');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Account Recovery"
        title="Forgot Password"
        description="Demonstration of the resident password-reset request flow."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Resident Sign In', to: '/login' },
          { label: 'Forgot Password' },
        ]}
      />

      <section className="py-12 max-w-lg mx-auto px-4 sm:px-6">
        <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-5">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Sign In</span>
          </Link>

          {state === 'sent' && (
            <div
              role="status"
              className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3 text-sm text-emerald-900"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold">Reset Instructions Simulated</p>
                <p className="mt-0.5">
                  In the production WordPress system, password reset instructions would be
                  emailed to <strong>{email}</strong> if an active resident account exists.
                </p>
              </div>
            </div>
          )}

          {state === 'error' && (
            <div
              role="alert"
              className="rounded-lg border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-sm text-rose-900"
            >
              <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="forgot-email" className="block text-sm font-semibold text-primary mb-1">
                Registered Resident Email
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="resident.due@demo.thefloridahamlets.com"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
              />
              <p className="text-xs text-muted-foreground mt-1.5">
                Tip: Enter an email containing &ldquo;unknown&rdquo; to preview the invalid/unrecognized error state.
              </p>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send Reset Instructions (Demo)</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
