import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { COMMUNITY_INFO } from '../../data/payment-options';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [simulateError, setSimulateError] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (simulateError) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <PageHeader
        section="contact"
        eyebrow="Get in Touch"
        title="Contact the HOA Board"
        description="Send an inquiry to The Florida Hamlets Board of Directors. Form submission is simulated in this frontend prototype."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 space-y-5">
            <h2 className="text-xl font-bold text-primary">Board Contact Details</h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-primary">HOA Email</p>
                  <a
                    href={`mailto:${COMMUNITY_INFO.email}`}
                    className="text-accent hover:underline"
                  >
                    {COMMUNITY_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-primary">Drop-Box &amp; Mailing Address</p>
                  <p className="text-muted-foreground">
                    {COMMUNITY_INFO.name}
                    <br />
                    {COMMUNITY_INFO.dropBoxAddress}
                    <br />
                    {COMMUNITY_INFO.cityStateZip}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted/60 border border-border rounded-xl p-5 text-xs text-muted-foreground space-y-2">
            <p className="font-semibold text-primary">Prototype Demonstration Controls</p>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={simulateError}
                onChange={(e) => setSimulateError(e.target.checked)}
                className="rounded border-border"
              />
              <span>Simulate server/delivery error on submit</span>
            </label>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-5"
          >
            <h2 className="text-2xl font-bold text-primary">Send a Message</h2>

            {status === 'success' && (
              <div
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3 text-sm text-emerald-900"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Prototype Inquiry Submitted</p>
                  <p className="mt-0.5">
                    In the production WordPress site, your message will be delivered to{' '}
                    {COMMUNITY_INFO.email}. No real email was sent in this prototype.
                  </p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-sm text-rose-900"
              >
                <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Simulated Delivery Error</p>
                  <p className="mt-0.5">
                    Unable to send your message right now. Please try again or email{' '}
                    {COMMUNITY_INFO.email} directly.
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-primary mb-1">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="text-xs text-rose-700 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-primary mb-1">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-sm font-semibold text-primary mb-1">
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <p className="text-xs text-rose-700 mt-1">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-primary mb-1">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <p className="text-xs text-rose-700 mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Send Inquiry</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
