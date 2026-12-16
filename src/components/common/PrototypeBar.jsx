import { Layers, ShieldAlert } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';

export function PrototypeBar() {
  const { designVersion, setDesignVersion } = usePrototype();

  return (
    <div
      className="bg-slate-900 text-slate-100 border-b border-slate-700 text-xs"
      role="region"
      aria-label="Prototype review controls"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold border border-amber-400/30">
            <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
            <span>UI/UX Prototype</span>
          </span>
         
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto min-w-0">
          {/* Version A / B / C Switcher */}
          <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg border border-slate-700 max-w-full">
            <Layers className="w-3.5 h-3.5 text-slate-400 ml-1.5 shrink-0 hidden sm:block" aria-hidden="true" />
            {['A', 'B', 'C'].map((ver) => (
              <button
                key={ver}
                type="button"
                onClick={() => setDesignVersion(ver)}
                className={`px-2 sm:px-2.5 py-1 rounded-md font-semibold whitespace-nowrap transition-colors ${
                  designVersion === ver
                    ? 'bg-accent text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
                aria-pressed={designVersion === ver}
              >
                {ver === 'C' ? 'Version C' : `Version ${ver}`}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
