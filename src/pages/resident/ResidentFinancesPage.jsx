import { FinancialDocumentsGrid } from '../finances/FinancesPage';

export function ResidentFinancesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-primary">Private Financial Documents</h2>
        <p className="text-sm text-muted-foreground">
          Access the HOA Budget, Monthly Treasurer&apos;s Reports, and Quarterly Treasurer&apos;s Reports.
        </p>
      </div>

      <FinancialDocumentsGrid />
    </div>
  );
}
