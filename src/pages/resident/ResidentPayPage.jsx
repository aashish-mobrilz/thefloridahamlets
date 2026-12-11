import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  QrCode,
  Landmark,
  CreditCard,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { calculateResidentBalance } from '../../data/ledger';
import { ALTERNATIVE_PAYMENT_METHODS } from '../../data/payment-options';
import { formatBalanceLabel, formatCurrency } from '../../utils/formatters';

export function ResidentPayPage() {
  const { activeResident, ledgerEntries, duesOptions } = usePrototype();
  const [previewNotice, setPreviewNotice] = useState(null);

  const myLedger = ledgerEntries.filter(
    (e) => e.residentId === activeResident.id || e.lotId === activeResident.lotId
  );

  const totalBalance = calculateResidentBalance(
    ledgerEntries,
    activeResident.id,
    activeResident.lotId
  );
  const balanceInfo = formatBalanceLabel(totalBalance);

  const openFines = myLedger
    .filter((e) => e.entryType === 'Fine' && e.status !== 'Paid')
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const openLateFees = myLedger
    .filter((e) => e.entryType === 'Late Fee' && e.status !== 'Paid')
    .reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const finesAndLateFees = Math.round((openFines + openLateFees) * 100) / 100;
  const duesPortion = Math.round((totalBalance - finesAndLateFees) * 100) / 100;

  const customFineOption = duesOptions.find((o) => o.id === 'custom-fine');

  const triggerPrototypePay = (label, amountText) => {
    setPreviewNotice({ label, amountText });
  };

  return (
    <div className="space-y-6">
      {/* Header + Return Links */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-primary">Pay Dues &amp; Fines</h2>
          <p className="text-sm text-muted-foreground">
            Simple payment summary for {activeResident.lotLabel}.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/portal"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-card text-xs font-semibold text-primary hover:bg-muted"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Dashboard</span>
          </Link>
          <Link
            to="/portal/ledger"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90"
          >
            <span>My Ledger</span>
          </Link>
        </div>
      </div>

      {/* 1. Simple Amount Due Breakdown (Dues + Fine + Late Fee) */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
              Your Current Breakdown
            </p>
            <h3 className="text-2xl font-bold font-heading text-primary mt-0.5">
              {balanceInfo.text}
            </h3>
          </div>
          {finesAndLateFees > 0 && (
            <button
              type="button"
              onClick={() =>
                triggerPrototypePay(
                  'Open Fines + Late Fees',
                  formatCurrency(finesAndLateFees)
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-rose-700 text-white text-xs font-semibold hover:bg-rose-800 self-start sm:self-center"
            >
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              <span>Pay Fines &amp; Late Fees ({formatCurrency(finesAndLateFees)})</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-muted/50 border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground font-semibold">HOA Dues Balance</p>
            <p className="text-xl font-bold font-heading text-primary mt-1">
              {formatCurrency(duesPortion)}
            </p>
          </div>
          <div className="bg-muted/50 border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground font-semibold">Open Fines</p>
            <p
              className={`text-xl font-bold font-heading mt-1 ${
                openFines > 0 ? 'text-rose-700' : 'text-primary'
              }`}
            >
              {formatCurrency(openFines)}
            </p>
          </div>
          <div className="bg-muted/50 border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground font-semibold">Open Late Fees</p>
            <p
              className={`text-xl font-bold font-heading mt-1 ${
                openLateFees > 0 ? 'text-rose-700' : 'text-primary'
              }`}
            >
              {formatCurrency(openLateFees)}
            </p>
          </div>
        </div>
      </div>

      {previewNotice && (
        <div
          role="status"
          className="rounded-xl border border-accent/40 bg-accent/10 p-4 flex items-start justify-between gap-4 text-sm"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-primary">
                Prototype Checkout Preview: {previewNotice.label} ({previewNotice.amountText})
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                No payment is processed in this prototype. In WordPress, this opens the
                Board-supplied Square checkout link, and the Board manually posts the
                verified payment to your ledger.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPreviewNotice(null)}
            className="text-xs font-semibold text-primary underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 2. Simple Online Payment Options (Square) */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-primary">Online Payment Options (Square)</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Quarterly dues are due Jan 1, Apr 1, Jul 1, and Oct 1.
          </p>
        </div>

        <div className="divide-y divide-border">
          {duesOptions.map((option) => (
            <div
              key={option.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-bold text-primary text-sm">{option.label}</p>
                <p className="text-xs text-muted-foreground">{option.scheduleNote}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-bold font-heading text-base text-primary">
                  {option.amountDisplay}
                </span>
                {option.squareUrl ? (
                  <a
                    href={option.squareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90"
                  >
                    <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pay via Square</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      triggerPrototypePay(
                        option.label,
                        option.id === 'custom-fine' && finesAndLateFees > 0
                          ? formatCurrency(finesAndLateFees)
                          : option.amountDisplay
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent/90"
                  >
                    <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {option.id === 'custom-fine' ? 'Pay Fine / Fee' : 'Preview Action'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        {!customFineOption?.squareUrl && (
          <p className="text-[11px] text-muted-foreground">
            Note: Custom Fine, Monthly, Quarterly Recurring, and Annual Square links are
            pending client supply.
          </p>
        )}
      </div>

      {/* 3. Zelle & Check Drop-Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-card border border-border rounded-xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <QrCode className="w-4 h-4 text-accent" aria-hidden="true" />
            <h3>Zelle Transfer</h3>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Send to <strong className="text-primary">{ALTERNATIVE_PAYMENT_METHODS.zelle.payee}</strong>{' '}
            and include your Lot number in the memo. Board manually verifies before posting.
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <Landmark className="w-4 h-4 text-accent" aria-hidden="true" />
            <h3>Check / Money Order Drop-Box</h3>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Payable to {ALTERNATIVE_PAYMENT_METHODS.checkDropBox.payableTo} at{' '}
            <strong className="text-primary">
              {ALTERNATIVE_PAYMENT_METHODS.checkDropBox.address},{' '}
              {ALTERNATIVE_PAYMENT_METHODS.checkDropBox.cityStateZip}
            </strong>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
