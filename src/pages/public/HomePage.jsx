import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CreditCard,
  FileText,
  Mail,
  ShieldCheck,
  Trees,
  Home as HomeIcon,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { COMMUNITY_INFO, HOME_FAQ } from '../../data/payment-options';
import { FaqAccordion } from '../../components/common/FaqAccordion';

export function HomePage() {
  const { isSectionVersionB, announcements, authRole } = usePrototype();
  const isVersionB = isSectionVersionB('home');
  const latestAnnouncements = announcements.slice(0, 3);

  if (isVersionB) {
    // Version B: Panoramic Architectural Hub with Interactive Tabbed Portal Showcase
    return (
      <div className="bg-background">
        {/* 1. Panoramic Gradient Hero + Overlapping 4-Stat Bar */}
        <section className="relative bg-primary text-white">
          <div className="relative min-h-[380px] sm:min-h-[430px] flex items-center overflow-hidden">
            <img
              src="/assets/images/about-community.jpg"
              alt="The Florida Hamlets neighborhood streetscape"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/75 to-primary/35" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full">
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/15 backdrop-blur-sm border border-white/20 text-xs font-semibold uppercase tracking-wider text-white">
                  Est. {COMMUNITY_INFO.established} • {COMMUNITY_INFO.homeCount} Single-Family Homes
                </span>
                <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
                  {COMMUNITY_INFO.name}
                </h1>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  A private single-family neighborhood bordered by protected conservation
                  wetland, designed for straightforward resident services, transparent
                  documents, and online HOA dues.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/dues"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors"
                  >
                    <CreditCard className="w-4 h-4" aria-hidden="true" />
                    <span>Pay HOA Dues</span>
                  </Link>
                  <Link
                    to={authRole === 'visitor' ? '/login' : '/portal'}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-primary text-sm font-semibold hover:bg-white/90 transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{authRole === 'visitor' ? 'Resident Sign In' : 'Open Portal'}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping 4-Stat Floating Strip */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 pb-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 bg-card text-foreground border border-border rounded-2xl p-4 sm:p-5 shadow-lg">
              <div className="px-2">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                  Community Size
                </p>
                <p className="text-xl sm:text-2xl font-bold font-heading text-primary mt-0.5">
                  51 Homes
                </p>
              </div>
              <div className="px-2 border-l border-border">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                  Established
                </p>
                <p className="text-xl sm:text-2xl font-bold font-heading text-primary mt-0.5">
                  2001
                </p>
              </div>
              <div className="px-2 lg:border-l lg:border-border">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                  Quarterly Dues
                </p>
                <p className="text-xl sm:text-2xl font-bold font-heading text-primary mt-0.5">
                  $310.55
                </p>
              </div>
              <div className="px-2 border-l border-border">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                  Shared Amenities
                </p>
                <p className="text-sm sm:text-base font-bold text-primary mt-1">
                  None (Protected Wetland)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Quick-Access 4-Tile Action Matrix */}
        <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: '01',
                to: '/dues',
                title: 'Pay HOA Dues',
                desc: 'Square, Zelle & Check/Drop-Box',
                Icon: CreditCard,
              },
              {
                num: '02',
                to: '/resources',
                title: 'Governing Docs & Forms',
                desc: 'CC&Rs, Bylaws, Rules & ARC Forms',
                Icon: FileText,
              },
              {
                num: '03',
                to: '/finances',
                title: 'Private Finances',
                desc: "Budget, Monthly & Quarterly Treasurer's Reports",
                Icon: ShieldCheck,
              },
              {
                num: '04',
                to: '/contact',
                title: 'Contact the Board',
                desc: 'Board inquiry form & drop-box details',
                Icon: Mail,
              },
            ].map(({ num, to, title, desc, Icon }) => (
              <Link
                key={to}
                to={to}
                className="group bg-card border border-border rounded-2xl p-5 hover:border-accent hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary group-hover:bg-accent group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground">{num}</span>
                </div>
                <div>
                  <h2 className="text-base font-bold text-primary group-hover:text-accent transition-colors">
                    {title}
                  </h2>
                  <p className="text-xs text-muted-foreground mt-1">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Split Community & Conservation Wetland Showcase */}
        <section className="py-12 bg-muted/40 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="bg-card border border-border rounded-3xl p-3 shadow-sm">
                <img
                  src="/assets/images/hero.png"
                  alt="The Florida Hamlets community entrance"
                  className="w-full h-64 sm:h-72 object-cover rounded-2xl"
                />
                <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-semibold text-primary">The Florida Hamlets Entrance</span>
                  <span>Est. 2001 • 51 Homes</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                  Community Disclosure
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-primary mt-1">
                  No Shared Amenities - Protected Conservation Surroundings
                </h2>
              </div>

              <div className="space-y-3">
                {COMMUNITY_INFO.amenityPoints.map((pt) => (
                  <div
                    key={pt.title}
                    className="bg-card border border-border rounded-2xl p-4 flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-bold text-primary">{pt.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        {pt.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent"
              >
                <span>Read About The Florida Hamlets</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Asymmetric Dues Card + Board Announcements Feed */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-primary text-white rounded-3xl p-7 flex flex-col justify-between gap-6 shadow-sm">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                Assessments &amp; Payment Options
              </p>
              <h2 className="text-2xl font-bold text-white">HOA Dues Overview</h2>

              <div className="divide-y divide-white/15 text-sm">
                <div className="py-2.5 flex justify-between">
                  <span className="text-white/80">Quarterly (Jan, Apr, Jul, Oct 1)</span>
                  <span className="font-bold text-white">$310.55</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-white/80">Semi-Annual</span>
                  <span className="font-bold text-white">$620.70</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-white/80">Annual</span>
                  <span className="font-bold text-white">$1,241.26</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-white/80">Monthly &amp; Custom Fines</span>
                  <span className="text-xs font-semibold text-accent">Pending Input</span>
                </div>
              </div>

              <div className="bg-white/10 rounded-xl p-3.5 text-xs text-white/85 space-y-1">
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span>Zelle: {COMMUNITY_INFO.email}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  <span>Drop-Box: {COMMUNITY_INFO.dropBoxAddress}</span>
                </p>
              </div>
            </div>

            <Link
              to="/dues"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors"
            >
              <CreditCard className="w-4 h-4" aria-hidden="true" />
              <span>Pay Dues or View Late Fee Policy</span>
            </Link>
          </div>

          <div className="lg:col-span-7 bg-card border border-border rounded-3xl p-7 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                  Community Updates
                </p>
                <h2 className="text-2xl font-bold text-primary mt-0.5">
                  Board Announcements
                </h2>
              </div>
              <Link to="/news" className="text-xs font-semibold text-accent hover:underline">
                View All News →
              </Link>
            </div>

            <div className="divide-y divide-border flex-1">
              {latestAnnouncements.map((item) => (
                <article key={item.id} className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span>{item.dateDisplay}</span>
                      <span>•</span>
                      <span className="font-semibold text-accent">{item.category}</span>
                    </div>
                    <h3 className="text-base font-bold text-primary">{item.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{item.excerpt}</p>
                  </div>
                  <Link
                    to={`/news/${item.id}`}
                    className="px-3.5 py-2 rounded-lg border border-border text-xs font-semibold text-primary hover:bg-muted shrink-0 self-start sm:self-center"
                  >
                    Read More →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Centered FAQ Section */}
        <section id="faq" className="py-12 bg-muted/40 border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                Quick Answers
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-muted-foreground">
                Have another question?{' '}
                <Link to="/contact" className="text-accent font-semibold hover:underline">
                  Contact the HOA Board →
                </Link>
              </p>
            </div>
            <FaqAccordion items={HOME_FAQ} />
          </div>
        </section>
      </div>
    );
  }

  // Version A: Modern Warm Editorial Asymmetric Layout
  return (
    <div>
      {/* Modern Split Editorial Hero */}
      <section className="bg-background border-b border-border py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-xs font-semibold text-primary">
              <Trees className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>Established {COMMUNITY_INFO.established} • {COMMUNITY_INFO.homeCount} Single-Family Homes</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-[1.1]">
              Quiet Florida Living, Preserved by Neighbors.
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Welcome to <strong className="text-primary">{COMMUNITY_INFO.name}</strong>, a
              private, established community surrounded by protected conservation wetland.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/dues"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors shadow-sm"
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>Pay HOA Dues</span>
              </Link>
              <Link
                to={authRole === 'visitor' ? '/login' : '/portal'}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border bg-card text-primary font-semibold text-sm hover:bg-muted transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>{authRole === 'visitor' ? 'Resident Sign In' : 'Open Resident Portal'}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden border border-border shadow-lg">
              <img
                src="/assets/images/hero.png"
                alt="The Florida Hamlets community entrance"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
            <div className="hidden sm:flex items-center gap-3 bg-card/95 backdrop-blur border border-border rounded-2xl px-5 py-3.5 shadow-lg absolute -bottom-5 left-6">
              <CheckCircle2 className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
              <div className="text-xs">
                <p className="font-bold text-primary">Private 51-Home Community</p>
                <p className="text-muted-foreground">No shared pool or clubhouse • Lower assessments</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial 3-Pillar Community Disclosure */}
      <section className="py-14 bg-muted/40 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                Community Disclosure
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mt-1">
                What Makes The Florida Hamlets Distinct
              </h2>
            </div>
            <Link to="/about" className="text-sm font-semibold text-primary hover:text-accent inline-flex items-center gap-1">
              Full Community Profile <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMMUNITY_INFO.amenityPoints.map((pt, idx) => (
              <div key={pt.title} className="bg-card border border-border rounded-2xl p-6 space-y-2.5">
                <span className="inline-block text-xs font-bold text-accent">0{idx + 1}</span>
                <h3 className="text-xl font-bold text-primary">{pt.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{pt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Story + Community Photo */}
      <section id="about" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-border shadow-sm">
            <img
              src="/assets/images/about-community.jpg"
              alt="The Florida Hamlets neighborhood streetscape"
              className="w-full h-80 object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
              Established 2001
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight">
              A Well-Kept Neighborhood Surrounded by Conservation Wetland
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              {COMMUNITY_INFO.amenitiesDisclosure}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/resources"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted text-primary text-sm font-semibold hover:bg-muted/80"
              >
                <FileText className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Governing Documents</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted text-primary text-sm font-semibold hover:bg-muted/80"
              >
                <HomeIcon className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Contact Board</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Magazine Announcements & Dues Card */}
      <section className="py-16 bg-muted/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                News &amp; Board Announcements
              </h2>
              <Link to="/news" className="text-sm font-semibold text-accent hover:underline">
                View all →
              </Link>
            </div>
            <div className="space-y-4">
              {latestAnnouncements.slice(0, 2).map((item) => (
                <article
                  key={item.id}
                  className="bg-card border border-border rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-sm transition-shadow"
                >
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      {item.dateDisplay}
                    </span>
                    <h3 className="text-lg font-bold text-primary">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.excerpt}</p>
                  </div>
                  <Link
                    to={`/news/${item.id}`}
                    className="px-4 py-2 rounded-lg border border-border text-xs font-semibold text-primary hover:bg-muted shrink-0 self-start sm:self-center"
                  >
                    Read →
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-card border border-border rounded-2xl p-7 space-y-5 shadow-sm h-full flex flex-col justify-between">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                  Dues &amp; Assessments
                </p>
                <h2 className="text-2xl font-bold text-primary">Simple Ways to Pay</h2>
                <div className="divide-y divide-border text-sm pt-2">
                  <div className="py-2.5 flex justify-between">
                    <span className="text-muted-foreground">Quarterly (Jan, Apr, Jul, Oct 1)</span>
                    <span className="font-bold text-primary">$310.55</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-muted-foreground">Semi-Annual</span>
                    <span className="font-bold text-primary">$620.70</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-muted-foreground">Annual</span>
                    <span className="font-bold text-primary">$1,241.26</span>
                  </div>
                </div>
              </div>
              <Link
                to="/dues"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent/90 transition-colors"
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>View Square, Zelle &amp; Drop-Box Options</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Version A: Editorial FAQ Split Section */}
      <section id="faq" className="py-16 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
              Common Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Answers on quarterly dues, By-Laws Section 6 late fees, community amenities,
              and invite-only Resident Portal access.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent pt-1"
            >
              Still have a question? Contact the Board <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={HOME_FAQ} />
          </div>
        </div>
      </section>
    </div>
  );
}
