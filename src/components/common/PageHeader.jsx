import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';

export function PageHeader({ eyebrow, title, description, breadcrumbs = [], actions }) {
  const { isSectionVersionB } = usePrototype();
  const isVersionB = isSectionVersionB('chrome');

  return (
    <section
      className={
        isVersionB
          ? 'bg-primary text-primary-foreground border-b border-white/10 py-8 sm:py-10'
          : 'bg-muted/60 border-b border-border py-10 sm:py-14'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs">
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={`w-3.5 h-3.5 ${isVersionB ? 'text-white/50' : 'text-muted-foreground'}`}
                    aria-hidden="true"
                  />
                )}
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className={
                      isVersionB
                        ? 'text-white/75 hover:text-white'
                        : 'text-muted-foreground hover:text-primary'
                    }
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={isVersionB ? 'text-white font-semibold' : 'text-primary font-semibold'}>
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl">
            {eyebrow && (
              <p
                className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2 ${
                  isVersionB ? 'text-accent' : 'text-accent'
                }`}
              >
                {eyebrow}
              </p>
            )}
            <h1
              className={`text-3xl sm:text-4xl font-bold leading-tight ${
                isVersionB ? 'text-white' : 'text-primary'
              }`}
            >
              {title}
            </h1>
            {description && (
              <p
                className={`mt-3 text-base leading-relaxed ${
                  isVersionB ? 'text-white/80' : 'text-muted-foreground'
                }`}
              >
                {description}
              </p>
            )}
          </div>
          {actions && <div className="shrink-0">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
