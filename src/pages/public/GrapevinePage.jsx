import { useState } from 'react';
import {
  Globe,
  PenLine,
  Calendar,
  Store,
  FileText,
  Send,
  Paperclip,
  Clock,
  User,
  Search,
  Plus,
  X,
} from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { SocialShareIcons } from '../../components/common/SocialShareIcons';
import { usePrototype } from '../../context/PrototypeContext';

const CATEGORIES = [
  { id: 'Blog / Website', label: 'Blog / Website', icon: Globe },
  { id: 'Thought / Tip', label: 'Thought / Tip', icon: PenLine },
  { id: 'Local Event', label: 'Local Event', icon: Calendar },
  { id: 'Business Rec.', label: 'Business Rec.', icon: Store },
  { id: 'File / Document', label: 'File / Document', icon: FileText },
];

const INITIAL_POSTS = [
  {
    id: 'gv-1',
    category: 'Thought / Tip',
    author: 'Test Resident',
    time: '1d ago',
    title: 'Hello Grapevine',
    body: 'Just testing the community feed!',
    attachment: '',
  },
  {
    id: 'gv-2',
    category: 'Business Rec.',
    author: 'Lot 14 Neighbor',
    time: '3d ago',
    title: 'Kissimmee Lawn & Irrigation',
    body: 'Great experience getting two sprinkler heads replaced along the front walkway; prompt and reasonably priced.',
    attachment: '',
  },
  {
    id: 'gv-3',
    category: 'Blog / Website',
    author: 'Lot 44 Neighbor',
    time: '5d ago',
    title: 'ReadyOsceola Storm & Sandbag Map',
    body: 'Handy county bookmark for hurricane season updates, road closures, and local alerts.',
    attachment: 'readyosceola.org',
  },
  {
    id: 'gv-4',
    category: 'File / Document',
    author: 'Lot 31 Neighbor',
    time: '1w ago',
    title: 'Osceola Bulk & Yard Waste Calendar',
    body: 'Quick printable PDF reminder for Wednesday bulk pickup and holiday collection shifts.',
    attachment: 'osceola-waste-schedule.pdf',
  },
  {
    id: 'gv-5',
    category: 'Local Event',
    author: 'Lot 08 Neighbor',
    time: '1w ago',
    title: 'Saturday Driveway Plant & Book Swap',
    body: 'Extra potted bromeliads and paperbacks available Saturday 9:00 AM–Noon. Stop by to trade!',
    attachment: '',
  },
];

export function GrapevinePage() {
  const { designVersion, setPdfPreview } = usePrototype();
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [selectedCategory, setSelectedCategory] = useState('Thought / Tip');
  const [filterCategory, setFilterCategory] = useState('All');
  const [search, setSearch] = useState('');

  // Version A drawer toggle
  const [aComposerOpen, setAComposerOpen] = useState(false);

  // Version C mode tab
  const [cTab, setCTab] = useState('feed'); // 'feed' | 'post' | 'vault'

  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [attachment, setAttachment] = useState('');

  const visiblePosts = posts.filter((p) => {
    if (filterCategory !== 'All' && p.category !== filterCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title.trim() && !body.trim()) return;
    setPosts((prev) => [
      {
        id: `gv-${Date.now()}`,
        category: selectedCategory,
        author: author.trim() || 'Hamlets Resident',
        time: 'Just now',
        title: title.trim() || selectedCategory,
        body: body.trim(),
        attachment,
      },
      ...prev,
    ]);
    setTitle('');
    setBody('');
    setAttachment('');
    if (designVersion === 'A') setAComposerOpen(false);
    if (designVersion === 'C') setCTab('feed');
  };

  const renderAttachment = (post) => {
    if (!post.attachment) return null;
    if (post.attachment.endsWith('.pdf')) {
      return (
        <button
          type="button"
          onClick={() =>
            setPdfPreview({
              title: post.title,
              category: post.category,
              fileName: post.attachment,
            })
          }
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
        >
          <Paperclip className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{post.attachment}</span>
        </button>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{post.attachment}</span>
      </span>
    );
  };

  const renderComposerForm = (compact = false) => (
    <div
      className={`bg-card border border-border rounded-2xl ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      } space-y-4 shadow-sm`}
    >
      <div>
        <h2 className="text-lg font-bold text-primary">Share Something with the Community</h2>
        <p className="text-xs text-muted-foreground">
          Posts go live immediately for all residents to see.
        </p>
      </div>

      <div className={compact ? 'flex flex-wrap gap-1.5' : 'grid grid-cols-2 sm:grid-cols-5 gap-2'}>
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                active
                  ? 'bg-primary text-white border-primary'
                  : 'bg-background text-primary border-border hover:bg-muted'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handlePublish} className="space-y-3">
        <div className={compact ? 'space-y-3' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your Name (optional)"
            aria-label="Your Name"
            className="w-full px-3.5 py-2 rounded-xl border border-border bg-background text-xs text-primary"
          />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title or Subject"
            aria-label="Title or Subject"
            required
            className="w-full px-3.5 py-2 rounded-xl border border-border bg-background text-xs text-primary"
          />
        </div>

        <textarea
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={`Write your ${selectedCategory.toLowerCase()} for neighbors...`}
          aria-label="Message"
          required
          className="w-full px-3.5 py-2 rounded-xl border border-border bg-background text-xs text-primary"
        />

        <label className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-dashed border-border bg-muted/40 text-xs text-muted-foreground cursor-pointer">
          <span className="inline-flex items-center gap-2 truncate">
            <Paperclip className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
            <span>{attachment || 'Attach file (optional)'}</span>
          </span>
          <span className="px-2 py-0.5 rounded bg-card border border-border text-primary font-semibold shrink-0">
            Choose file
          </span>
          <input
            type="file"
            className="sr-only"
            onChange={(e) => setAttachment(e.target.files?.[0]?.name || '')}
          />
        </label>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent/90 transition-colors"
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Post to The Grapevine</span>
        </button>
      </form>
    </div>
  );

  const renderFilterAndSearch = () => (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex flex-wrap gap-1.5">
        {['All', ...CATEGORIES.map((c) => c.id)].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              filterCategory === cat
                ? 'bg-primary text-white'
                : 'bg-card border border-border text-primary hover:bg-muted'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="relative w-full sm:w-56">
        <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search feed..."
          aria-label="Search community feed"
          className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-border bg-card text-xs text-primary"
        />
      </div>
    </div>
  );

  const linkAndFilePosts = posts.filter(
    (p) => p.category === 'Blog / Website' || p.category === 'File / Document' || p.attachment
  );

  return (
    <div>
      <PageHeader
        section={designVersion === 'A' ? 'resources' : 'news'}
        eyebrow="Community Sharing"
        title="The Grapevine"
        description="Share blogs, interesting websites, tips, events, files, and local business recommendations with your neighbors."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'The Grapevine' }]}
      />

      <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* ================================================================
            VERSION A: 3-Column Bulletin Board + Toggleable Composer Drawer
           ================================================================ */}
        {designVersion === 'A' && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
              <div className="flex-1">{renderFilterAndSearch()}</div>
              <button
                type="button"
                onClick={() => setAComposerOpen((o) => !o)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent/90 shrink-0"
              >
                {aComposerOpen ? (
                  <>
                    <X className="w-4 h-4" aria-hidden="true" />
                    <span>Close Composer</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Share a Post</span>
                  </>
                )}
              </button>
            </div>

            {aComposerOpen && <div className="max-w-3xl mx-auto">{renderComposerForm()}</div>}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visiblePosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm"
                >
                  <div className="h-1.5 bg-accent" />
                  <div className="p-5 space-y-2.5 flex-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold uppercase tracking-wider text-accent">
                        {post.category}
                      </span>
                      <span className="text-muted-foreground">{post.time}</span>
                    </div>
                    <h3 className="text-base font-bold text-primary">{post.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{post.body}</p>
                    {renderAttachment(post)}
                  </div>
                  <div className="px-5 py-3 bg-muted/40 border-t border-border text-xs font-semibold text-primary flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
                    <span>{post.author}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================
            VERSION B: 12-Col Asymmetric Split (Sticky Composer Left + Timeline Right)
           ================================================================ */}
        {designVersion === 'B' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              {renderComposerForm(true)}
            </aside>

            <div className="lg:col-span-8 space-y-5">
              {renderFilterAndSearch()}
              <div className="bg-card border border-border rounded-2xl divide-y divide-border shadow-sm overflow-hidden">
                {visiblePosts.map((post) => {
                  const catObj = CATEGORIES.find((c) => c.id === post.category);
                  const Icon = catObj?.icon || PenLine;
                  return (
                    <article key={post.id} className="p-5 flex items-start gap-4 hover:bg-muted/20">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="flex-1 space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-primary">{post.author}</span>
                            <span className="px-2 py-0.5 rounded bg-accent/10 text-accent font-semibold">
                              {post.category}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            {post.time}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-primary">{post.title}</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {post.body}
                        </p>
                        {renderAttachment(post)}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            VERSION C: Interactive Tabbed Neighbor Exchange
           ================================================================ */}
        {designVersion === 'C' && (
          <div className="space-y-6">
            <div className="bg-primary text-white rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-widest font-semibold text-accent">
                  Resident Exchange • {posts.length} Posts
                </p>
                <h2 className="text-xl sm:text-2xl font-bold">
                  Browse neighbor updates, post a note, or view shared files
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'feed', label: `Community Feed (${posts.length})` },
                  { id: 'post', label: '+ Share Something' },
                  { id: 'vault', label: `Links & Files (${linkAndFilePosts.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCTab(t.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      cTab === t.id
                        ? 'bg-accent text-white'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {cTab === 'post' && <div className="max-w-3xl mx-auto">{renderComposerForm()}</div>}

            {cTab === 'vault' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {linkAndFilePosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-card border border-border rounded-2xl p-5 space-y-2 shadow-sm"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                      {post.category}
                    </span>
                    <h3 className="text-base font-bold text-primary">{post.title}</h3>
                    <p className="text-xs text-muted-foreground">{post.body}</p>
                    <div className="pt-1 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Shared by {post.author}</span>
                      {renderAttachment(post)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {cTab === 'feed' && (
              <div className="space-y-5">
                {renderFilterAndSearch()}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {visiblePosts.map((post) => (
                    <article
                      key={post.id}
                      className="bg-card border border-border rounded-2xl p-5 space-y-2.5 shadow-sm"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="px-2.5 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">
                          {post.category}
                        </span>
                        <span className="text-muted-foreground">{post.time}</span>
                      </div>
                      <h3 className="text-base font-bold text-primary">{post.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {post.body}
                      </p>
                      <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                        <span className="font-semibold text-primary">{post.author}</span>
                        {renderAttachment(post)}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Share & Disclaimer Footer Strip */}
        <div className="bg-primary text-white rounded-2xl p-6 text-center space-y-4">
          <div className="flex flex-col items-center gap-2.5">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-white/75">
              Share The Grapevine
            </span>
            <SocialShareIcons className="justify-center" />
          </div>
          <p className="text-xs text-white/75 max-w-2xl mx-auto leading-relaxed">
            The Grapevine is a community sharing space for Florida Hamlets residents. Posts are
            shared as-is and do not represent the views of the HOA Board. Please keep content
            respectful and relevant to our community.
          </p>
        </div>
      </div>
    </div>
  );
}
