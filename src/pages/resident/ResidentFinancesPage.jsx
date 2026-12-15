import { FinancialDocumentsGrid } from '../finances/FinancesPage';

export function ResidentFinancesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary">Private Financial Documents</h2>
        <p className="text-sm text-muted-foreground">
          Budgets, Profit &amp; Loss Statements, Balance Sheets, and Reserve summaries for
          active residents.
        </p>
      </div>

      <FinancialDocumentsGrid />
    </div>
  );
}
