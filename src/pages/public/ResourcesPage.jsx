import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Download, FolderOpen, Search } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { usePrototype } from '../../context/PrototypeContext';

const CATEGORIES = ['All', 'Governing Documents', 'Forms & Applications'];

export function ResourcesPage() {
  const { resources, setPdfPreview, isSectionVersionB } = usePrototype();
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const isVersionB = isSectionVersionB('resources');

  const matchesSearch = (doc) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      doc.title.toLowerCase().includes(q) ||
      doc.description.toLowerCase().includes(q) ||
      doc.category.toLowerCase().includes(q)
    );
  };

  const governing = resources.filter(
    (r) => r.category === 'Governing Documents' && matchesSearch(r)
  );
  const forms = resources.filter(
    (r) => r.category === 'Forms & Applications' && matchesSearch(r)
  );

  const showGoverning = activeCategory === 'All' || activeCategory === 'Governing Documents';
  const showForms = activeCategory === 'All' || activeCategory === 'Forms & Applications';

  const openPreview = (doc) =>
    setPdfPreview({
      title: doc.title,
      category: doc.category,
      fileName: doc.fileName,
    });

  return (
    <div>
      <PageHeader
        section="resources"
        eyebrow="Documents & Forms"
        title="Community Resources"
        description="Access official governing documents and resident application forms. PDF files pending client supply are marked as prototype placeholders."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Resources' }]}
      />

      {isVersionB ? (
        /* Version B: Searchable Structured Directory Table */
        <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-card border border-border rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Document categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    activeCategory === cat
                      ? 'bg-primary text-white'
                      : 'bg-muted/60 text-primary hover:bg-muted'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

           
          </div>

          {[
            { show: showGoverning, title: 'Governing Documents', items: governing },
            { show: showForms, title: 'Forms & Applications', items: forms },
          ]
            .filter((g) => g.show)
            .map((group) => (
              <div key={group.title} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-primary flex items-center gap-2">
                    {/* <FolderOpen className="w-5 h-5 text-accent" aria-hidden="true" /> */}
                    <span>{group.title}</span>
                  </h2>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {group.items.length} items
                  </span>
                </div>

                {group.items.length === 0 ? (
                  <div className="bg-card border border-border rounded-xl p-6 text-sm text-muted-foreground">
                    No documents match &ldquo;{search}&rdquo;.
                  </div>
                ) : (
                  <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
                    {/* Desktop Directory Table */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-muted/60 border-b border-border text-xs uppercase tracking-wider text-primary">
                            <th className="py-3 px-5 font-semibold">Document</th>
                            <th className="py-3 px-5 font-semibold">Description</th>
                            <th className="py-3 px-5 font-semibold">File Status</th>
                            <th className="py-3 px-5 font-semibold text-right">PDF Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {group.items.map((doc) => (
                            <tr key={doc.id} className="hover:bg-muted/30">
                              <td className="py-4 px-5 font-bold text-primary whitespace-nowrap">
                                {doc.title}
                              </td>
                              <td className="py-4 px-5 text-xs text-muted-foreground max-w-md">
                                {doc.description}
                              </td>
                              <td className="py-4 px-5 whitespace-nowrap">
                                <span className="text-[11px] px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                                  Placeholder PDF
                                </span>
                              </td>
                              <td className="py-4 px-5 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => openPreview(doc)}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90"
                                >
                                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>View / Download</span>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Compact List */}
                    <div className="md:hidden divide-y divide-border">
                      {group.items.map((doc) => (
                        <div key={doc.id} className="p-4 space-y-2">
                          <h3 className="font-bold text-primary text-sm">{doc.title}</h3>
                          <p className="text-xs text-muted-foreground">{doc.description}</p>
                          <button
                            type="button"
                            onClick={() => openPreview(doc)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>View / Download PDF</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
        </section>
      ) : (
        /* Version A: Warm Editorial Card Grid (Centered Category Pills + 2-Column Cards) */
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Document categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                    activeCategory === cat
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-card border border-border text-primary hover:bg-muted'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Click any document to open the Demo PDF preview.
            </p>
          </div>

          {[
            { show: showGoverning, title: 'Governing Documents', items: governing },
            { show: showForms, title: 'Forms & Applications', items: forms },
          ]
            .filter((g) => g.show)
            .map((group) => (
              <div key={group.title} className="space-y-6">
                <div className="flex items-center gap-2.5">
                  {/* <FolderOpen className="w-5 h-5 text-accent" aria-hidden="true" /> */}
                  <h2 className="text-2xl sm:text-3xl font-bold text-primary">{group.title}</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {group.items.map((doc) => (
                    <article
                      key={doc.id}
                      className="bg-card border border-border rounded-2xl p-6 flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                            {doc.category}
                          </span>
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                            Placeholder PDF
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-primary">{doc.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {doc.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-3">
                        <span className="text-xs text-muted-foreground truncate">
                          {doc.fileName}
                        </span>
                        <button
                          type="button"
                          onClick={() => openPreview(doc)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>View PDF</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}

          <div className="bg-muted/60 border border-border rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3 text-sm">
              <FileText className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-primary">Looking for Private Financial Reports?</p>
                <p className="text-muted-foreground mt-0.5">
                  The Budget, Monthly Treasurer&apos;s Reports, and Quarterly Treasurer&apos;s Reports
                  are available to signed-in residents.
                </p>
              </div>
            </div>
            <Link
              to="/finances"
              className="px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary/90 shrink-0 self-start sm:self-center"
            >
              Open Private Finances →
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
