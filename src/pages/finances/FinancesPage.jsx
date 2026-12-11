import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Download, FolderKanban, FileSpreadsheet } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { usePrototype } from '../../context/PrototypeContext';
import { FINANCIAL_CATEGORIES } from '../../data/documents';

export function FinancesPage() {
  const { authRole, activeResident, financialDocuments, setPdfPreview, signInAs } =
    usePrototype();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const isAuthorized =
    authRole === 'admin' ||
    (authRole === 'resident' && activeResident?.status === 'Active');

  const publishedDocs = financialDocuments.filter(
    (d) => d.published && (selectedCategory === 'All' || d.category === selectedCategory)
  );

  return (
    <div>
      <PageHeader
        eyebrow="Protected HOA Records"
        title="Private Financial Postings"
        description="Budgets, Profit & Loss Statements, Balance Sheets, and Reserve summaries are restricted to active, signed-in residents and Board administrators."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Private Finances' }]}
        
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!isAuthorized ? (
          <div className="max-w-xl mx-auto bg-card border border-border rounded-xl p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-primary">
              {authRole === 'resident' && activeResident?.status === 'Inactive'
                ? 'Active Resident Account Required'
                : 'Resident Sign In Required'}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Private HOA financial documents (Budgets, P&amp;L Statements, Balance Sheets,
              and Reserves) are only visible to signed-in, active residents. In production,
              file protection is enforced server-side in WordPress.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                to="/login"
                className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
              >
                Go to Resident Sign In
              </Link>
              <button
                type="button"
                onClick={() => signInAs('resident', 'res-01')}
                className="px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90"
              >
                Quick Preview as Demo Resident
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Financial categories">
              {['All', ...FINANCIAL_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border text-primary hover:bg-muted'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {publishedDocs.length === 0 ? (
              <div className="bg-card border border-border rounded-xl p-10 text-center max-w-xl mx-auto space-y-3">
                <FileSpreadsheet className="w-10 h-10 text-muted-foreground mx-auto" aria-hidden="true" />
                <h2 className="text-xl font-bold text-primary">No Financial Reports Published</h2>
                <p className="text-sm text-muted-foreground">
                  No reports are currently published in this category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {publishedDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="bg-card border border-border rounded-xl p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                          <FolderKanban className="w-3.5 h-3.5" aria-hidden="true" />
                          {doc.category}
                        </span>
                        <span className="text-xs font-semibold text-muted-foreground">
                          {doc.period}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-primary">{doc.title}</h3>
                      <p className="text-sm text-muted-foreground">{doc.notes}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setPdfPreview({
                          title: doc.title,
                          category: doc.category,
                          fileName: doc.fileName,
                          note: doc.notes,
                        })
                      }
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 self-start"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>View / Download PDF</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
