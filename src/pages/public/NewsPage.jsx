import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Calendar,
  ArrowLeft,
  ArrowRight,
  Megaphone,
  Search,
  Sparkles,
  MessageSquare,
  ThumbsUp,
  Send,
} from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { usePrototype } from '../../context/PrototypeContext';

const INITIAL_COMMUNITY_POSTS = [
  {
    id: 'cp-1',
    author: 'HOA Board',
    lot: 'Community Notice',
    topic: 'Dues Reminder',
    text: 'Quarterly dues reminders are posted on the homepage Announcements. Questions about your individual balance can be checked anytime in the Resident Portal.',
    time: 'Today',
    likes: 4,
    liked: false,
    replies: [
      { id: 'r-1', author: 'Maria R. (Lot 14)', text: 'Thanks! Just checked my ledger in the portal.' },
    ],
  },
  {
    id: 'cp-2',
    author: 'David K.',
    lot: 'Lot 27',
    topic: 'Neighbor Tip',
    text: 'Heads up: street sweeping is scheduled along the main loop Thursday morning, so remember to keep cars off the curb.',
    time: '2 days ago',
    likes: 7,
    liked: false,
    replies: [],
  },
];

export function NewsPage() {
  const { id } = useParams();
  const { announcements, isSectionVersionB } = usePrototype();
  const isVersionB = isSectionVersionB('news');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [posts, setPosts] = useState(INITIAL_COMMUNITY_POSTS);
  const [postAuthor, setPostAuthor] = useState('');
  const [postTopic, setPostTopic] = useState('Question');
  const [postText, setPostText] = useState('');
  const [replyDrafts, setReplyDrafts] = useState({});
  const [openReplyId, setOpenReplyId] = useState(null);

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!postText.trim()) return;
    setPosts((prev) => [
      {
        id: `cp-${Date.now()}`,
        author: postAuthor.trim() || 'Resident',
        lot: 'The Florida Hamlets',
        topic: postTopic,
        text: postText.trim(),
        time: 'Just now',
        likes: 0,
        liked: false,
        replies: [],
      },
      ...prev,
    ]);
    setPostText('');
  };

  const toggleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleAddReply = (e, postId) => {
    e.preventDefault();
    const draft = (replyDrafts[postId] || '').trim();
    if (!draft) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [
                ...p.replies,
                { id: `r-${Date.now()}`, author: 'Resident', text: draft },
              ],
            }
          : p
      )
    );
    setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
    setOpenReplyId(null);
  };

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
        eyebrow="Interactive Community Hub"
        title="Community News & Interactive Board"
        description="Share neighborhood updates, ask questions, reply to neighbors, and review HOA Board announcements."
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

      {/* Interactive Neighbor Discussion & Updates */}
      <section className="pb-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-t border-border pt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddPost}
            className="lg:col-span-5 bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Resident Interaction
              </p>
              <h2 className="text-xl font-bold text-primary">Post a Community Update or Question</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Monthly group emails cover major news; use this space to check in with neighbors.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={postAuthor}
                onChange={(e) => setPostAuthor(e.target.value)}
                placeholder="Your Name / Lot (optional)"
                aria-label="Your Name or Lot"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-primary"
              />
              <select
                value={postTopic}
                onChange={(e) => setPostTopic(e.target.value)}
                aria-label="Post topic"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-primary"
              >
                <option value="Question">Question</option>
                <option value="Neighbor Tip">Neighbor Tip</option>
                <option value="Event Idea">Event Idea</option>
                <option value="Board Feedback">Board Feedback</option>
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder="Share a quick note, question, or neighbor tip..."
              aria-label="Community post message"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-primary"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Post to Community Board</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-card border border-border rounded-2xl p-5 space-y-3 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary">{post.author}</span>
                    <span className="text-muted-foreground">• {post.lot}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-muted text-accent font-semibold">
                      {post.topic}
                    </span>
                    <span className="text-muted-foreground">{post.time}</span>
                  </div>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">{post.text}</p>
                <div className="flex items-center gap-4 pt-1 text-xs">
                  <button
                    type="button"
                    onClick={() => toggleLike(post.id)}
                    className={`inline-flex items-center gap-1.5 font-semibold transition-colors ${
                      post.liked ? 'text-accent' : 'text-muted-foreground hover:text-primary'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Helpful ({post.likes})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenReplyId(openReplyId === post.id ? null : post.id)}
                    className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground hover:text-primary"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reply ({post.replies.length})</span>
                  </button>
                </div>

                {post.replies.length > 0 && (
                  <div className="pl-4 border-l-2 border-border space-y-2 pt-1">
                    {post.replies.map((rep) => (
                      <div key={rep.id} className="text-xs text-foreground/85">
                        <span className="font-semibold text-primary">{rep.author}: </span>
                        <span>{rep.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                {openReplyId === post.id && (
                  <form
                    onSubmit={(e) => handleAddReply(e, post.id)}
                    className="flex gap-2 pt-1"
                  >
                    <input
                      type="text"
                      value={replyDrafts[post.id] || ''}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      placeholder="Write a reply..."
                      aria-label="Reply text"
                      className="flex-1 rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-primary"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent/90"
                    >
                      Send
                    </button>
                  </form>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
