import { useState } from 'react';
import { ExternalLink, CreditCard, CheckCircle2, Info } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';

export function DuesCards() {
  const { duesOptions, isSectionVersionB } = usePrototype();
  const [selectedOption, setSelectedOption] = useState(null);
  const isVersionB = isSectionVersionB('dues');

  return (
    <div className="space-y-6">
      {isVersionB ? (
        /* Version B: Structured Table / Comparison Rows on Desktop, Compact Cards on Mobile */
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-muted/70 border-b border-border text-xs uppercase tracking-wider text-primary">
                  <th className="py-3.5 px-5 font-semibold">Payment Option</th>
                  <th className="py-3.5 px-5 font-semibold">Cycle</th>
                  <th className="py-3.5 px-5 font-semibold">Amount</th>
                  <th className="py-3.5 px-5 font-semibold">Schedule / Notes</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {duesOptions.map((option) => (
                  <tr key={option.id} className="hover:bg-muted/30">
                    <td className="py-4 px-5 font-bold text-primary">{option.label}</td>
                    <td className="py-4 px-5 text-muted-foreground">{option.cycle}</td>
                    <td className="py-4 px-5 font-bold font-heading text-lg text-primary">
                      {option.amountDisplay}
                    </td>
                    <td className="py-4 px-5 text-xs text-muted-foreground max-w-xs">
                      {option.scheduleNote}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      {option.squareUrl ? (
                        <a
                          href={option.squareUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90"
                        >
                          <span>Square Checkout</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedOption(option)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent/90"
                        >
                          <span>Preview Action</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-border">
            {duesOptions.map((option) => (
              <div key={option.id} className="p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-primary">{option.label}</h3>
                  <span className="font-bold font-heading text-primary">{option.amountDisplay}</span>
                </div>
                <p className="text-xs text-muted-foreground">{option.scheduleNote}</p>
                {option.squareUrl ? (
                  <a
                    href={option.squareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-semibold"
                  >
                    <span>Open Square Checkout</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedOption(option)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold"
                  >
                    <span>Preview Square Action</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Version A: Spacious Editorial Cards */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {duesOptions.map((option) => (
            <div
              key={option.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-accent">
                    {option.cycle}
                  </span>
                  {option.status === 'available' ? (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                      Square Link Ready
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                      Pending Client Link
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-primary">{option.label}</h3>
                <p className="text-2xl font-bold text-primary mt-2 font-heading">
                  {option.amountDisplay}
                </p>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {option.scheduleNote}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-border/60 flex flex-col gap-2">
                {option.squareUrl ? (
                  <a
                    href={option.squareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <CreditCard className="w-4 h-4" aria-hidden="true" />
                    <span>Open Square Checkout</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedOption(option)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors"
                  >
                    <CreditCard className="w-4 h-4" aria-hidden="true" />
                    <span>Preview Square Action</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedOption && (
        <div
          className="rounded-xl border border-accent/40 bg-accent/10 p-5 flex items-start justify-between gap-4"
          role="status"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-bold text-primary">
                Prototype Payment Action: {selectedOption.label} ({selectedOption.amountDisplay})
              </p>
              <p className="text-muted-foreground mt-1">
                No payment is processed in this frontend prototype. In production WordPress,
                this button will open the Board-supplied Square checkout link for{' '}
                <strong>{selectedOption.label}</strong>, and the Board will manually verify
                and post the payment to the resident&apos;s ledger.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSelectedOption(null)}
            className="text-xs font-semibold text-primary hover:underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 flex items-start gap-3 text-sm text-amber-950">
        <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <p className="font-semibold">Amount Verification Note for Board Review</p>
          <p className="mt-0.5 text-amber-900">
            Quarterly ($310.55), Semi-Annual ($620.70), and Annual ($1,241.26) figures are
            preserved exactly as specified in the SOW. Because Semi-Annual and Annual amounts
            do not equal 2× and 4× the quarterly figure (and the temporary live site showed
            $1,241.40 for Annual), these amounts are flagged for Board confirmation prior to
            WordPress implementation.
          </p>
        </div>
      </div>
    </div>
  );
}
