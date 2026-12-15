import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogIn, LayoutDashboard, Shield, LogOut } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';

const PUBLIC_NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/news', label: 'News' },
  { to: '/grapevine', label: 'Grapevine' },
  { to: '/buzz', label: 'Hamlets Buzz' },
  { to: '/resources', label: 'Resources' },
  { to: '/finances', label: 'Finances' },
  { to: '/dues', label: 'Pay Dues' },
  { to: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isSectionVersionB, authRole, signOut } = usePrototype();
  const navigate = useNavigate();

  const isVersionB = isSectionVersionB('chrome');

  const handleSignOut = () => {
    signOut();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="bg-card text-foreground border-b border-border sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-20 py-2 gap-3">
          {/* Brand Logo */}
          <Link
            to="/"
            className={`flex items-center gap-2.5 sm:gap-3 min-w-0 shrink rounded-lg px-2.5 py-1.5 transition-opacity hover:opacity-90 ${
              isVersionB ? 'bg-[hsl(var(--banner-blue))]' : 'bg-primary'
            }`}
          >
            <img
              src="/assets/logos/logo-horizontal.png"
              alt="The Florida Hamlets HOA"
              className="h-8 sm:h-11 w-auto object-contain shrink-0"
            />
            <div className="flex flex-col leading-tight text-white min-w-0">
              <span className="font-heading text-sm sm:text-lg font-bold tracking-wide truncate">
                The Florida Hamlets
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.18em] uppercase text-white/80 truncate">
                Homeowners Association
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (xl+ to prevent horizontal overflow on 1024px tablets/laptops) */}
          <nav
            aria-label="Main navigation"
            className={`hidden xl:flex items-center shrink-0 ${
              isVersionB ? 'gap-3.5 ml-3' : 'gap-0.5'
            }`}
          >
            {PUBLIC_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  isVersionB
                    ? `text-sm font-semibold tracking-wide whitespace-nowrap transition-colors ${
                        isActive
                          ? 'text-accent underline underline-offset-8 decoration-2'
                          : 'text-primary/80 hover:text-primary'
                      }`
                    : `px-2.5 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                        isActive
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-primary/80 hover:text-primary hover:bg-card/80'
                      }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Auth / Portal CTA */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            {authRole === 'visitor' ? (
              <Link
                to="/login"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isVersionB
                    ? 'bg-accent text-white hover:bg-accent/90'
                    : 'bg-primary text-primary-foreground hover:bg-primary/90'
                }`}
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>Resident Sign In</span>
              </Link>
            ) : (
              <>
                <Link
                  to={authRole === 'admin' ? '/admin-demo' : '/portal'}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-accent text-white hover:bg-accent/90 transition-colors"
                >
                  {authRole === 'admin' ? (
                    <Shield className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{authRole === 'admin' ? 'Admin Demo' : 'Resident Portal'}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold border border-border text-primary hover:bg-muted transition-colors"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden p-2 rounded-lg text-primary hover:bg-muted transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t px-4 py-4 space-y-2 bg-card border-border text-primary">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {PUBLIC_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-accent text-white'
                      : 'text-primary hover:bg-muted'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-border/30 flex flex-col gap-2">
            {authRole === 'visitor' ? (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-accent text-white"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>Resident Sign In</span>
              </Link>
            ) : (
              <>
                <Link
                  to={authRole === 'admin' ? '/admin-demo' : '/portal'}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-accent text-white"
                >
                  <span>{authRole === 'admin' ? 'Admin Demo' : 'Resident Portal'}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border border-current/25"
                >
                  <span>Sign Out</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
