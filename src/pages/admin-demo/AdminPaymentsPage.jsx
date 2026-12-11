import { useState } from 'react';
import { CreditCard, CheckCircle2 } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { ALTERNATIVE_PAYMENT_METHODS } from '../../data/payment-options';

export function AdminPaymentsPage() {
  const { duesOptions, setDuesOptions } = usePrototype();
  const [toast, setToast] = useState('');

  const handleLinkChange = (id, value) => {
    setDuesOptions((prev) =>
      prev.map((opt) =>
        opt.id === id
          ? {
              ...opt,
              squareUrl: value || null,
              status: value ? 'available' : 'pending-link',
            }
          : opt
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary">Payment Information / Settings</h2>
        <p className="text-sm text-muted-foreground">
          Visual configuration concept for Square links, Zelle payee, and Check/Drop-Box
          instructions. No API secrets or credentials are stored in this prototype.
        </p>
      </div>

      {toast && (
        <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 flex items-center justify-between text-sm text-emerald-900">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            {toast}
          </span>
          <button type="button" onClick={() => setToast('')} className="text-xs font-semibold underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-primary flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-accent" aria-hidden="true" />
          <span>Square Payment Links</span>
        </h3>
        <div className="space-y-4">
          {duesOptions.map((opt) => (
            <div key={opt.id} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center border-b border-border/60 pb-3">
              <div className="sm:col-span-5">
                <p className="text-sm font-bold text-primary">{opt.label}</p>
                <p className="text-xs text-muted-foreground">{opt.amountDisplay}</p>
              </div>
              <div className="sm:col-span-7">
                <input
                  type="url"
                  value={opt.squareUrl || ''}
                  onChange={(e) => handleLinkChange(opt.id, e.target.value)}
                  placeholder="https://square.link/u/... (Pending client URL)"
                  aria-label={`Square link for ${opt.label}`}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                />
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setToast('Saved payment configuration in prototype memory.')}
          className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
        >
          Save Settings (Demo)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-card border border-border rounded-xl p-5 space-y-2 text-sm">
          <h4 className="font-bold text-primary">Zelle Configuration</h4>
          <p className="text-muted-foreground">Payee: {ALTERNATIVE_PAYMENT_METHODS.zelle.payee}</p>
          <p className="text-xs text-amber-800">QR Code Asset: Pending client upload</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 space-y-2 text-sm">
          <h4 className="font-bold text-primary">Check / Drop-Box Configuration</h4>
          <p className="text-muted-foreground">
            {ALTERNATIVE_PAYMENT_METHODS.checkDropBox.address},{' '}
            {ALTERNATIVE_PAYMENT_METHODS.checkDropBox.cityStateZip}
          </p>
        </div>
      </div>
    </div>
  );
}
