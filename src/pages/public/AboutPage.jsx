import { Link } from 'react-router-dom';
import {
  FileText,
  Mail,
  ShieldCheck,
  Trees,
  Home,
  Calendar,
  MapPin,
  ArrowRight,
  CheckCircle2,
  CreditCard,
} from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { usePrototype } from '../../context/PrototypeContext';
import { COMMUNITY_INFO } from '../../data/payment-options';

export function AboutPage() {
  const { isSectionVersionB } = usePrototype();
  const isVersionB = isSectionVersionB('about');

  return (
    <div>
      <PageHeader
        section="about"
        eyebrow="Community Profile"
        title="About The Florida Hamlets"
        description="A private 51-home single-family residential community established in 2001."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {isVersionB ? (
        /* Version B: Visual Hero Overlay + Interactive Community Explorer + Dark Action Strip */
        <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* 1. Full-Width Visual Showcase Banner */}
          <div className="relative rounded-3xl overflow-hidden bg-primary text-white shadow-lg min-h-[300px] flex items-end">
            <img
              src="/assets/images/about-community.jpg"
              alt="The Florida Hamlets neighborhood streetscape"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/65 to-primary/20" />
            <div className="relative z-10 p-6 sm:p-10 w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-white text-xs font-semibold">
                  Established {COMMUNITY_INFO.established} • {COMMUNITY_INFO.homeCount} Single-Family Homes
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                  Private Residential Living Surrounded by Protected Wetland
                </h2>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {COMMUNITY_INFO.amenitiesDisclosure}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  to="/resources"
                  className="px-4 py-2.5 rounded-xl bg-white text-primary text-xs font-semibold hover:bg-white/90"
                >
                  Governing Documents
                </Link>
                <Link
                  to="/login"
                  className="px-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-semibold hover:bg-white/25"
                >
                  Resident Sign In
                </Link>
              </div>
            </div>
          </div>

          {/* 2. Simple 2-Column Visual Story Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-border bg-muted h-64 sm:h-72">
              <img
                src="/assets/images/hero.png"
                alt="The Florida Hamlets community entrance"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                Neighborhood &amp; Heritage
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                51 Single-Family Homes Established in 2001
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                The Florida Hamlets Homeowners Association was established in{' '}
                {COMMUNITY_INFO.established} as a private, manageable community of{' '}
                {COMMUNITY_INFO.homeCount} single-family residences. Our Board focuses on
                covenant stewardship, architectural review, and clear financial
                communication, without the overhead of large resort-style facilities.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div className="bg-muted/60 border border-border rounded-xl p-4 flex items-center gap-3">
                  <Home className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-primary text-sm">51 Residences</p>
                    <p className="text-xs text-muted-foreground">Single-family lots</p>
                  </div>
                </div>
                <div className="bg-muted/60 border border-border rounded-xl p-4 flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-primary text-sm">Est. 2001</p>
                    <p className="text-xs text-muted-foreground">Protected wetland border</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Simple, Scannable 3-Card Amenities & Wetland Disclosure */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                  Community Disclosure
                </p>
                <h2 className="text-2xl font-bold text-primary mt-1">
                  No Shared Amenities - Protected Conservation Surroundings
                </h2>
              </div>
              <Link to="/resources" className="text-xs font-semibold text-accent hover:underline">
                View Governing Documents →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {COMMUNITY_INFO.amenityPoints.map((pt) => (
                <div
                  key={pt.title}
                  className="bg-card border border-border rounded-2xl p-6 space-y-3 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-primary">{pt.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pt.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Dark Navy Quick Actions & Contact Strip */}
          <div className="bg-primary text-white rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                Board Contact &amp; Drop-Box
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {COMMUNITY_INFO.dropBoxAddress}, {COMMUNITY_INFO.cityStateZip}
              </h3>
              <p className="text-sm text-white/80 flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>{COMMUNITY_INFO.email}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/dues"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent/90"
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>Pay Dues</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-primary text-xs font-semibold hover:bg-white/90"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Contact Board</span>
              </Link>
            </div>
          </div>
        </section>
      ) : (
        /* Version A: Modern Warm Editorial Story & Overlapping Showcase */
        <div>
          <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-xs font-semibold text-primary">
                <Trees className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                Est. {COMMUNITY_INFO.established} • {COMMUNITY_INFO.homeCount} Single-Family Homes
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-primary leading-tight">
                A Close-Knit Florida Neighborhood Bordered by Nature
              </h2>
              <p className="text-foreground/80 leading-relaxed">
                The Florida Hamlets Homeowners Association was established in{' '}
                <strong>{COMMUNITY_INFO.established}</strong> and comprises{' '}
                <strong>{COMMUNITY_INFO.homeCount} single-family homes</strong>. With no
                shared pool, clubhouse, or shared green spaces, our community keeps
                assessments focused on neighborhood upkeep and covenant stewardship.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Governing Documents</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card text-primary text-sm font-semibold hover:bg-muted"
                >
                  <Mail className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>Contact Board</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="rounded-3xl overflow-hidden border border-border shadow-md bg-muted">
                <img
                  src="/assets/images/about-community.jpg"
                  alt="The Florida Hamlets neighborhood"
                  className="w-full h-80 sm:h-[400px] object-cover"
                />
              </div>
              <div className="hidden sm:flex items-center gap-4 bg-card/95 backdrop-blur border border-border rounded-2xl px-5 py-4 shadow-lg absolute -bottom-5 right-6">
                <div>
                  <p className="text-2xl font-bold font-heading text-primary">51 Homes</p>
                  <p className="text-xs text-muted-foreground">Protected wetland perimeter</p>
                </div>
              </div>
            </div>
          </section>

          {/* Warm Editorial 3-Pillar Disclosure */}
          <section className="py-14 bg-muted/50 border-y border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
                  Amenities &amp; Surroundings Disclosure
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                  What Makes The Florida Hamlets Different from Larger HOAs
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {COMMUNITY_INFO.amenityPoints.map((pt, idx) => (
                  <div
                    key={pt.title}
                    className="bg-card border border-border rounded-2xl p-6 space-y-3"
                  >
                    <span className="inline-block text-xs font-bold text-accent">0{idx + 1}</span>
                    <h3 className="text-xl font-bold text-primary">{pt.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pt.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Bottom Quick Navigation Cards */}
          <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  to: '/resources',
                  title: 'Documents & Forms',
                  desc: 'View CC&Rs, Bylaws, Rules, and ARC / Tenant / Vehicle forms.',
                  Icon: FileText,
                },
                {
                  to: '/login',
                  title: 'Invite-Only Resident Portal',
                  desc: 'Sign in to check your personal ledger, ARC status, and finances.',
                  Icon: ShieldCheck,
                },
                {
                  to: '/contact',
                  title: 'Reach the HOA Board',
                  desc: `Email ${COMMUNITY_INFO.email} or use the ${COMMUNITY_INFO.dropBoxAddress} drop-box.`,
                  Icon: Mail,
                },
              ].map(({ to, title, desc, Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className="group bg-card border border-border rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-accent transition-colors"
                >
                  <div className="space-y-2">
                    <Icon className="w-5 h-5 text-accent" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-primary group-hover:text-accent">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:text-accent">
                    Explore <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
