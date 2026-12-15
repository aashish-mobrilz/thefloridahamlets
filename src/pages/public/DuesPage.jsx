import { QrCode, Landmark, MailCheck, AlertTriangle } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { DuesCards } from '../../components/cards/DuesCards';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { ALTERNATIVE_PAYMENT_METHODS, LATE_FEE_FAQ } from '../../data/payment-options';

export function DuesPage() {
  return (
    <div>
      <PageHeader
        section="dues"
        eyebrow="HOA Assessments"
        title="Pay HOA Dues & Fines"
        description="Choose from Square payment options, Zelle, or check/money order drop-box. No real payments are processed in this prototype."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Pay Dues' }]}
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Square / Online Options */}
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary">
            Online Payment Options (Square)
          </h2>
          <p className="text-sm text-muted-foreground">
            Quarterly dues are due January 1, April 1, July 1, and October 1.
          </p>
          <DuesCards />
        </div>

        {/* Zelle & Check / Drop-Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Zelle */}
          <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <MailCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary">Pay via Zelle</h2>
                <p className="text-sm text-muted-foreground">
                  Payee: <strong className="text-primary">{ALTERNATIVE_PAYMENT_METHODS.zelle.payee}</strong>
                </p>
              </div>
            </div>

            <div className="bg-muted/60 border border-dashed border-border rounded-xl p-6 flex flex-col items-center text-center gap-2">
              <QrCode className="w-16 h-16 text-primary/60" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded">
                Zelle QR Asset Pending Client Supply
              </p>
              <p className="text-xs text-muted-foreground max-w-xs">
                Client-provided Zelle QR code will be placed here for the WordPress build.
              </p>
            </div>

            <ul className="space-y-2 text-sm text-foreground/85 list-disc pl-5">
              {ALTERNATIVE_PAYMENT_METHODS.zelle.instructions.map((inst, i) => (
                <li key={i}>{inst}</li>
              ))}
            </ul>
          </div>

          {/* Check / Drop-Box */}
          <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Landmark className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary">
                  Check / Money Order / Drop-Box
                </h2>
                <p className="text-sm text-muted-foreground">
                  Address:{' '}
                  <strong className="text-primary">
                    {ALTERNATIVE_PAYMENT_METHODS.checkDropBox.address}
                  </strong>
                </p>
              </div>
            </div>

            <div className="bg-muted/60 border border-border rounded-xl p-4 text-sm space-y-1">
              <p className="font-semibold text-primary">Drop-Box &amp; Mailing Address:</p>
              <p>{ALTERNATIVE_PAYMENT_METHODS.checkDropBox.payableTo}</p>
              <p>{ALTERNATIVE_PAYMENT_METHODS.checkDropBox.address}</p>
              <p>{ALTERNATIVE_PAYMENT_METHODS.checkDropBox.cityStateZip}</p>
            </div>

            <ul className="space-y-2 text-sm text-foreground/85 list-disc pl-5">
              {ALTERNATIVE_PAYMENT_METHODS.checkDropBox.instructions.map((inst, i) => (
                <li key={i}>{inst}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Late Fee FAQ */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
         
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">Late Fee FAQ</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Per By-Laws Section 6: late fees begin on the 15th of the due quarter and continue
            every two weeks thereafter.
          </p>
          <FaqAccordion items={LATE_FEE_FAQ} />
        </div>
      </section>
    </div>
  );
}
