import { useNavigate } from 'react-router-dom';
import { Layers, UserCheck, ShieldAlert } from 'lucide-react';
import { usePrototype } from '../../context/PrototypeContext';

export function PrototypeBar() {
  const {
    designVersion,
    setDesignVersion,
    authRole,
    activeResidentId,
    residents,
    signInAs,
    signOut,
  } = usePrototype();
  const navigate = useNavigate();

  const handleRoleChange = (e) => {
    const val = e.target.value;
    if (val === 'visitor') {
      signOut();
      navigate('/');
    } else if (val === 'admin') {
      signInAs('admin');
      navigate('/admin-demo');
    } else {
      signInAs('resident', val);
      navigate('/portal');
    }
  };

  const selectValue =
    authRole === 'visitor'
      ? 'visitor'
      : authRole === 'admin'
      ? 'admin'
      : activeResidentId;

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
          {/* Version A / B Switcher */}
          <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg border border-slate-700 max-w-full">
            <Layers className="w-3.5 h-3.5 text-slate-400 ml-1.5 shrink-0 hidden sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setDesignVersion('A')}
              className={`px-2 sm:px-2.5 py-1 rounded-md font-semibold whitespace-nowrap transition-colors ${
                designVersion === 'A'
                  ? 'bg-accent text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
              aria-pressed={designVersion === 'A'}
            >
              <span className="sm:hidden">Version A</span>
              <span className="hidden sm:inline">Version A</span>
            </button>
            <button
              type="button"
              onClick={() => setDesignVersion('B')}
              className={`px-2 sm:px-2.5 py-1 rounded-md font-semibold whitespace-nowrap transition-colors ${
                designVersion === 'B'
                  ? 'bg-accent text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
              aria-pressed={designVersion === 'B'}
            >
              <span className="sm:hidden">Version B</span>
              <span className="hidden sm:inline">Version B</span>
            </button>
          </div>

          {/* Demo Role / Scenario Selector */}
          <label className="flex items-center gap-1.5 min-w-0 max-w-full flex-1 sm:flex-initial">
            <UserCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span className="sr-only">Preview Demo Role</span>
            <select
              value={selectValue}
              onChange={handleRoleChange}
              aria-label="Preview Demo Role"
              className="bg-slate-800 text-slate-100 border border-slate-600 rounded-md px-2.5 py-1 text-xs font-medium focus:border-accent w-full sm:max-w-[270px] truncate"
            >
              <option value="visitor">Role: Public Visitor (Logged Out)</option>
              <optgroup label="Resident Portal Scenarios (Demo)">
                {residents.map((r) => (
                  <option key={r.id} value={r.id}>
                    Resident: {r.name} — {r.scenarioLabel}
                  </option>
                ))}
              </optgroup>
              <option value="admin">Role: Board / Admin Demo</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
