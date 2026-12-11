import { Link } from 'react-router-dom';
import { MapPin, Mail, ArrowUpRight, ShieldCheck, CreditCard, Home } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';
import { COMMUNITY_INFO } from '../../data/payment-options';

export function SiteFooter() {
  const { designVersion } = usePrototype();
  const isVersionB = designVersion === 'B';

  if (isVersionB) {
    // Version B: Dark Navy Architectural Split-Panel Footer
    return (
      <footer className="bg-primary text-primary-foreground border-t-4 border-accent mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Brand & Action Column */}
            <div className="lg:col-span-4 space-y-4 lg:border-r lg:border-white/15 lg:pr-8">
              <div className="inline-flex items-center gap-3 bg-white/10 border border-white/15 text-white px-3.5 py-2 rounded-xl">
                <img
                  src="/assets/logos/logo-horizontal-light.png"
                  alt="The Florida Hamlets HOA"
                  className="h-9 w-auto object-contain"
                />
                <div className="leading-tight">
                  <p className="font-heading text-base font-bold text-white">
                    {COMMUNITY_INFO.shortName}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-white/75">
                    Est. {COMMUNITY_INFO.established} • {COMMUNITY_INFO.homeCount} Homes
                  </p>
                </div>
              </div>

              <p className="text-xs text-white/75 leading-relaxed">
                Private single-family community bordered by protected conservation wetland.
                No shared pool, clubhouse, or shared green spaces.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  to="/dues"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent/90 transition-colors"
                >
                  <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pay Dues</span>
                </Link>
                <Link
                  to="/portal"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Resident Portal</span>
                </Link>
              </div>
            </div>

            {/* Right Structured Columns */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-accent">
                    Public Pages
                  </h3>
                  <nav aria-label="Public footer links" className="flex flex-col gap-2 text-sm text-white/80">
                    <Link to="/" className="hover:text-white transition-colors">Home</Link>
                    <Link to="/about" className="hover:text-white transition-colors">About the HOA</Link>
                    <Link to="/news" className="hover:text-white transition-colors">News &amp; Notices</Link>
                    <Link to="/resources" className="hover:text-white transition-colors">Resources &amp; Forms</Link>
                  </nav>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-accent">
                    Portal &amp; Board
                  </h3>
                  <nav aria-label="Portal footer links" className="flex flex-col gap-2 text-sm text-white/80">
                    <Link to="/login" className="hover:text-white transition-colors">Resident Sign In</Link>
                    <Link to="/finances" className="hover:text-white transition-colors">Private Finances</Link>
                    <Link to="/dues" className="hover:text-white transition-colors">Pay Dues &amp; Fines</Link>
                    <Link to="/admin-demo" className="text-accent font-semibold hover:text-white transition-colors">
                      Board / Admin Demo
                    </Link>
                  </nav>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-accent">
                    Contact &amp; Drop-Box
                  </h3>
                  <div className="space-y-2.5 text-sm text-white/80">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        {COMMUNITY_INFO.dropBoxAddress}
                        <br />
                        {COMMUNITY_INFO.cityStateZip}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <a href={`mailto:${COMMUNITY_INFO.email}`} className="text-white hover:underline break-all">
                        {COMMUNITY_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Schedule Strip */}
              <div className="bg-white/10 border border-white/15 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-white">
                  Quarterly Dues: $310.55 (Due Jan 1, Apr 1, Jul 1, Oct 1)
                </span>
                <Link to="/contact" className="font-semibold text-accent hover:text-white transition-colors">
                  Send Board Inquiry →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="bg-black/20 border-t border-white/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/75">
            <p>© {new Date().getFullYear()} {COMMUNITY_INFO.name}. Prototype for Client Review.</p>
            <p className="font-semibold text-white">
              Designed and Developed by{' '}
              <a
                href="https://mobrilz.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline hover:text-white"
              >
                MOBRILZ.com
              </a>
            </p>
          </div>
        </div>
      </footer>
    );
  }

  // Version A: Modern Warm Editorial Footer (Clean Navy + Top CTA Ribbon + Asymmetric Grid)
  return (
    <footer className="bg-primary text-primary-foreground mt-auto border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Top Modern Action Ribbon */}
        <div className="bg-white/5 border border-white/15 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="/assets/logos/logo-horizontal-light.png"
              alt="The Florida Hamlets HOA"
              className="h-12 w-auto object-contain shrink-0"
            />
            <div>
              <h2 className="font-heading text-xl font-bold text-white">
                {COMMUNITY_INFO.name}
              </h2>
              <p className="text-xs text-white/75 mt-0.5 flex items-center gap-2">
                <Home className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>
                  {COMMUNITY_INFO.homeCount} Single-Family Homes • Est. {COMMUNITY_INFO.established} • Protected Conservation Wetland
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/dues"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent/90 transition-colors"
            >
              <span>Pay Dues Online</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-primary text-xs font-semibold hover:bg-white/90 transition-colors"
            >
              <span>Contact the Board</span>
            </Link>
          </div>
        </div>

        {/* Asymmetric 3-Zone Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
              Community Directory
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <Link to="/" className="text-white/80 hover:text-white transition-colors">Home</Link>
              <Link to="/finances" className="text-white/80 hover:text-white transition-colors">Private Finances</Link>
              <Link to="/about" className="text-white/80 hover:text-white transition-colors">About Us</Link>
              <Link to="/portal" className="text-white/80 hover:text-white transition-colors">Resident Portal</Link>
              <Link to="/news" className="text-white/80 hover:text-white transition-colors">News &amp; Notices</Link>
              <Link to="/login" className="text-white/80 hover:text-white transition-colors">Resident Sign In</Link>
              <Link to="/resources" className="text-white/80 hover:text-white transition-colors">Resources &amp; PDFs</Link>
              <Link to="/admin-demo" className="text-accent hover:text-white font-semibold transition-colors">Admin Demo</Link>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-accent">
              HOA Office &amp; Drop-Box
            </p>
            <div className="space-y-2.5 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {COMMUNITY_INFO.dropBoxAddress}
                  <br />
                  {COMMUNITY_INFO.cityStateZip}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <a href={`mailto:${COMMUNITY_INFO.email}`} className="hover:underline break-all">
                  {COMMUNITY_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-accent">
              Quarterly Schedule
            </p>
            <p className="text-sm font-semibold text-white">$310.55 / Quarter</p>
            <p className="text-xs text-white/75 leading-relaxed">
              Due Jan 1, Apr 1, Jul 1, and Oct 1. Late fees begin on the 15th per By-Laws
              Section 6.
            </p>
          </div>
        </div>

        {/* Bottom Bar with Mandatory MOBRILZ Credit */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p>© {new Date().getFullYear()} {COMMUNITY_INFO.shortName} HOA. All rights reserved.</p>
          <p className="font-semibold text-white">
            Designed and Developed by{' '}
            <a
              href="https://mobrilz.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline hover:text-white"
            >
              Mobrilz
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
