import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Calendar,
  ArrowLeft,
  ArrowRight,
  Megaphone,
  Search,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { usePrototype } from '../../context/PrototypeContext';

export function NewsPage() {
  const { id } = useParams();
  const { announcements, isSectionVersionB } = usePrototype();
  const isVersionB = isSectionVersionB('news');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');

  const baseList = announcements;
  const categories = ['All', ...Array.from(new Set(baseList.map((a) => a.category)))];

  const visibleAnnouncements = baseList.filter((item) => {
    if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
    if (
      search.trim() &&
      !item.title.toLowerCase().includes(search.toLowerCase()) &&
      !item.excerpt.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const selected = id ? baseList.find((a) => a.id === id) : null;

  if (id && selected) {
    return (
      <div>
        <PageHeader
          section="news"
          eyebrow={selected.category}
          title={selected.title}
          description={`Published ${selected.dateDisplay}`}
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'News & Announcements', to: '/news' },
            { label: selected.title },
          ]}
        />
        <section className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to News &amp; Announcements</span>
          </Link>

          <article className="bg-card border border-border rounded-2xl p-6 sm:p-10 space-y-6 shadow-sm">
            {selected.isSample && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
                Illustrative Sample Announcement (Prototype)
              </div>
            )}

            {selected.image && (
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-64 sm:h-80 object-cover rounded-xl border border-border"
              />
            )}

            <div className="space-y-4 text-base text-foreground/85 leading-relaxed">
              {selected.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap gap-3">
              <Link
                to="/dues"
                className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90"
              >
                Pay HOA Dues
              </Link>
              <Link
                to="/resources"
                className="px-4 py-2 rounded-lg border border-border text-primary text-xs font-semibold hover:bg-muted"
              >
                Community Resources
              </Link>
            </div>
          </article>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        section="news"
        eyebrow="Community Updates"
        title="News & Board Announcements"
        description="Official notices, dues reminders, and community updates. Managed as editable posts in the future WordPress site."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'News' }]}
        
      />

      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {baseList.length > 0 && (
          <div className="bg-card border border-border rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter announcements">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    categoryFilter === cat
                      ? 'bg-primary text-white'
                      : 'bg-muted/70 text-primary hover:bg-muted'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search announcements..."
                aria-label="Search announcements"
                className="w-full rounded-lg border border-border bg-background pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </div>
        )}

        {visibleAnnouncements.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-10 text-center max-w-xl mx-auto space-y-3">
            <Megaphone className="w-10 h-10 text-muted-foreground mx-auto" aria-hidden="true" />
            <h2 className="text-xl font-bold text-primary">No Announcements Available</h2>
            <p className="text-sm text-muted-foreground">
              There are currently no announcements matching this view. Check back soon or
              contact{' '}
              <Link to="/contact" className="text-accent underline">
                hoa@thefloridahamlets.com
              </Link>
              .
            </p>
          </div>
        ) : isVersionB ? (
          /* Version B: Featured Alert Banner + 3-Column Visual Cards + Scannable Archive Table */
          <div className="space-y-8">
            {visibleAnnouncements[0] && (
              <div className="bg-primary text-white rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-accent">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Latest Notice • {visibleAnnouncements[0].dateDisplay}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    {visibleAnnouncements[0].title}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 max-w-2xl">
                    {visibleAnnouncements[0].excerpt}
                  </p>
                </div>
                <Link
                  to={`/news/${visibleAnnouncements[0].id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent/90 shrink-0 self-start md:self-center"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleAnnouncements.map((item) => (
                <article
                  key={item.id}
                  className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:border-accent transition-colors"
                >
                  <div className="h-1.5 bg-accent" />
                  <div className="p-5 flex-1 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-accent">{item.category}</span>
                      <span className="text-muted-foreground">{item.dateDisplay}</span>
                    </div>
                    <h3 className="text-lg font-bold text-primary">{item.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.excerpt}</p>
                  </div>
                  <div className="px-5 py-3 bg-muted/40 border-t border-border flex items-center justify-end text-xs">
                    <Link
                      to={`/news/${item.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

          
          </div>
        ) : (
          /* Version A: Asymmetric Bento Bulletin Board + Quick-Read Modal */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 7 Cols: Large Visual Lead Bulletin */}
            {visibleAnnouncements[0] && (
              <article className="lg:col-span-7 bg-card border border-border rounded-3xl overflow-hidden flex flex-col shadow-sm">
                <div className="relative h-64 sm:h-72 bg-muted">
                  <img
                    src={visibleAnnouncements[0].image || '/assets/images/about-community.jpg'}
                    alt={visibleAnnouncements[0].title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/90 text-white text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    Featured Bulletin
                  </span>
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="font-semibold uppercase tracking-wider text-accent">
                        {visibleAnnouncements[0].category}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        {visibleAnnouncements[0].dateDisplay}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                      {visibleAnnouncements[0].title}
                    </h2>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {visibleAnnouncements[0].excerpt}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={`/news/${visibleAnnouncements[0].id}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* Right 5 Cols: Stacked Editorial Dispatch Cards (Consistent Styling) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {visibleAnnouncements.slice(1).map((item) => (
                <article
                  key={item.id}
                  className="flex-1 bg-card border border-border rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-4 shadow-sm hover:border-accent transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-accent">
                        {item.category}
                      </span>
                      <span className="text-muted-foreground">{item.dateDisplay}</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.excerpt}</p>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={`/news/${item.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
