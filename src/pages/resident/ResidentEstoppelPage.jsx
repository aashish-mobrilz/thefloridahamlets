import { FileText, Download } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { StatusBadge } from '../../components/common/StatusBadge';

export function ResidentEstoppelPage() {
  const { activeResident, estoppelRecords, setPdfPreview } = usePrototype();

  const myEstoppel = estoppelRecords.filter(
    (e) => e.residentId === activeResident.id || e.lotId === activeResident.lotId
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary">Estoppel Paperwork</h2>
        <p className="text-sm text-muted-foreground">
          Property purchase &amp; closing Estoppel Certificates for {activeResident.lotLabel}.
        </p>
      </div>

      {myEstoppel.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-10 text-center space-y-2">
          <FileText className="w-10 h-10 text-muted-foreground mx-auto" aria-hidden="true" />
          <h3 className="text-lg font-bold text-primary">No Estoppel paperwork on file yet.</h3>
          <p className="text-sm text-muted-foreground">
            Estoppel Certificates issued when purchasing or transferring the property will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {myEstoppel.map((record) => (
            <div
              key={record.id}
              className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-primary">{record.title}</h3>
                  <StatusBadge status={record.status} />
                </div>
                <p className="text-xs text-muted-foreground">
                  Issued Date: <strong className="text-foreground">{record.issuedDate}</strong>
                </p>
                <div className="bg-muted/50 border border-border rounded-lg p-3 text-xs text-foreground/85">
                  <p className="font-semibold text-primary mb-0.5">Board Notes</p>
                  <p>{record.notes}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPdfPreview({
                    title: record.title,
                    category: `Estoppel (${record.status})`,
                    fileName: record.pdfLabel,
                    note: record.notes,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 self-start"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>View / Download Estoppel PDF</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
