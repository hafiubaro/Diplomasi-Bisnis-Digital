import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-[0_12px_28px_rgba(15,23,42,0.10)]">
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        <p className="mt-1 text-sm text-slate-600">
          Risk Index:{" "}
          <span className="font-semibold text-indigo-600">{payload[0]?.value}</span>
        </p>
        <p className="mt-1 text-sm text-slate-600">
          Inventory Health:{" "}
          <span className="font-semibold text-emerald-600">{payload[1]?.value}</span>
        </p>
      </div>
    );
  }

  return null;
}

function SupplyOverviewChart({ data }) {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" />
          <XAxis
            dataKey="month"
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />

          <Line
            type="monotone"
            dataKey="riskIndex"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ r: 5, fill: "#6366f1" }}
            activeDot={{ r: 8, fill: "#4f46e5" }}
          />

          <Line
            type="monotone"
            dataKey="inventoryHealth"
            stroke="#10b981"
            strokeWidth={3}
            dot={{ r: 5, fill: "#10b981" }}
            activeDot={{ r: 8, fill: "#059669" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SupplyOverviewChart;