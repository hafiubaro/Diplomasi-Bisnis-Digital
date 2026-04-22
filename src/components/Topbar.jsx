import { Menu, Bell, Sparkles } from "lucide-react";

function Topbar({ title, subtitle, onMenuClick }) {
  return (
    <header className="glass-card px-5 py-4 md:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <button className="icon-btn" onClick={onMenuClick}>
            <Menu size={20} />
          </button>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-400">
              Software Engineering Project
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 md:block">
            <div className="flex items-center gap-2 text-sm font-medium text-amber-700">
              <Sparkles size={16} />
              Prototype UI
            </div>
          </div>

          <button className="icon-btn">
            <Bell size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;