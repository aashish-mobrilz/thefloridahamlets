import { FileCheck2, Download } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { StatusBadge } from '../../components/common/StatusBadge';

export function ResidentArcPage() {
  const { activeResident, arcRequests, setPdfPreview } = usePrototype();

  const myArc = arcRequests.filter(
    (a) => a.residentId === activeResident.id || a.lotId === activeResident.lotId
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary">Architectural Change Requests (ARC)</h2>
        <p className="text-sm text-muted-foreground">
          Records for {activeResident.lotLabel}.
        </p>
      </div>

      {myArc.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-10 text-center space-y-2">
          <FileCheck2 className="w-10 h-10 text-muted-foreground mx-auto" aria-hidden="true" />
          <h3 className="text-lg font-bold text-primary">No ARC forms on file yet.</h3>
          <p className="text-sm text-muted-foreground">
            When you submit an Architectural Change Request form to the Board, its review
            status and decision PDF will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {myArc.map((record) => (
            <div
              key={record.id}
              className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-primary">{record.title}</h3>
                  <StatusBadge status={record.status} />
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>Submitted: <strong className="text-foreground">{record.submissionDate}</strong></p>
                  <p>
                    Approval Date:{' '}
                    <strong className="text-foreground">
                      {record.approvalDate || 'Pending / N/A'}
                    </strong>
                  </p>
                </div>
                <div className="bg-muted/50 border border-border rounded-lg p-3 text-xs text-foreground/85">
                  <p className="font-semibold text-primary mb-0.5">Board Notes</p>
                  <p>{record.boardNotes}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPdfPreview({
                    title: record.title,
                    category: `ARC Record (${record.status})`,
                    fileName: record.pdfLabel,
                    note: record.boardNotes,
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 self-start"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>View / Download ARC PDF</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
