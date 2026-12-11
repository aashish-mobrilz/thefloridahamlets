import { useEffect } from 'react';
import { FileText, X, Info } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';

export function PdfPreviewDialog() {
  const { pdfPreview, setPdfPreview } = usePrototype();

  useEffect(() => {
    if (!pdfPreview) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPdfPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pdfPreview, setPdfPreview]);

  if (!pdfPreview) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-preview-title"
    >
      <div className="bg-card border border-border rounded-xl max-w-lg w-full shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-primary text-primary-foreground">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-accent" aria-hidden="true" />
            <h2 id="pdf-preview-title" className="text-lg font-bold">
              PDF Document Preview (Prototype)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPdfPreview(null)}
            aria-label="Close document preview"
            className="p-1.5 rounded-lg text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-accent font-semibold">
              {pdfPreview.category || 'Document'}
            </p>
            <h3 className="text-xl font-bold text-primary mt-1">
              {pdfPreview.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              File reference: <code className="text-xs bg-muted px-1.5 py-0.5 rounded">{pdfPreview.fileName}</code>
            </p>
          </div>

          <div className="bg-muted/60 border border-border rounded-lg p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-foreground/80 space-y-1">
              <p className="font-semibold text-primary">Prototype Placeholder Notice</p>
              <p>
                {pdfPreview.note ||
                  'The actual PDF file has not yet been supplied for this prototype. In the approved WordPress build, clicking this action will open or securely download the official Board-uploaded PDF.'}
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setPdfPreview(null)}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
