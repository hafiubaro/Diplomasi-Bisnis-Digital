import { NavLink } from "react-router-dom";
import { X, ShieldCheck, BarChart3, FilePenLine, LayoutDashboard, ChevronRight } from "lucide-react";

function Sidebar({ title, subtitle, items = [], open, onClose }) {
  const getIcon = (label) => {
    if (label.toLowerCase().includes("supply")) return <ShieldCheck size={18} />;
    if (label.toLowerCase().includes("trade")) return <BarChart3 size={18} />;
    if (label.toLowerCase().includes("negotiation")) return <FilePenLine size={18} />;
    return <LayoutDashboard size={18} />;
  };

  return (
    <>
      {open && <div className="overlay-backdrop" onClick={onClose} />}

      <aside
        className={`drawer-panel transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col p-5">
          <div className="mb-6 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-400 text-lg font-bold text-white shadow-md">
                F
              </div>
              <div>
                <h1 className="text-base font-semibold text-slate-900">{title}</h1>
                <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
              </div>
            </div>

            <button className="icon-btn h-10 w-10" onClick={onClose}>
              <X size={18} />
            </button>
          </div>

          <div className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Main Navigation
          </div>

          <nav className="flex flex-1 flex-col gap-2">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/hub" || item.to === "/supply-chain"}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
                }
              >
                <span className="text-indigo-500">{getIcon(item.label)}</span>
                <span className="flex-1">{item.label}</span>
                <ChevronRight size={16} className="text-slate-400" />
              </NavLink>
            ))}
          </nav>

          <div className="soft-card mt-6 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-400">
              Integrated System
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Clean navigation drawer for a simpler dashboard experience.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;