function StatCard({ icon, label, value, description, tone = "indigo" }) {
  const toneMap = {
    indigo: "bg-indigo-50 text-indigo-600",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-sky-50 text-sky-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="metric-card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="metric-label">{label}</p>
          <h4 className="metric-value">{value}</h4>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-500">
            {description}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
            toneMap[tone] || toneMap.indigo
          }`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StatCard;