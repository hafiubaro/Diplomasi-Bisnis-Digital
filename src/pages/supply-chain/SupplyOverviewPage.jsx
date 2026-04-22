import { Link } from "react-router-dom";
import {
  ShieldAlert,
  Boxes,
  FlaskConical,
  Sparkles,
  ArrowRight,
  TrendingUp,
  TriangleAlert,
  Activity,
} from "lucide-react";
import SectionCard from "../../components/SectionCard";
import StatCard from "../../components/StatCard";
import RevealOnScroll from "../../components/RevealOnScroll";
import SupplyOverviewChart from "../../components/SupplyOverviewChart";
import {
  supplierData,
  inventoryData,
  simulationData,
  recommendationData,
  auditData,
  supplyOverviewTrendData,
  supplyAlerts,
} from "../../data/dummyData";

function SupplyOverviewPage() {
  const criticalSuppliers = supplierData.filter(
    (item) => item.riskLevel === "High"
  ).length;

  const lowBufferItems = inventoryData.filter(
    (item) => item.bufferStatus === "Low"
  ).length;

  const simulationCount = simulationData.length;
  const recommendationCount = recommendationData.length;

  const topRiskSupplier = supplierData.reduce((prev, current) =>
    current.riskScore > prev.riskScore ? current : prev
  );

  return (
    <div className="space-y-6">
      <RevealOnScroll>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={<ShieldAlert size={22} />}
            label="Critical Suppliers"
            value={String(criticalSuppliers)}
            description="Suppliers that need closer monitoring."
            tone="indigo"
          />
          <StatCard
            icon={<Boxes size={22} />}
            label="Low Buffer Items"
            value={String(lowBufferItems)}
            description="Inventory below minimum threshold."
            tone="orange"
          />
          <StatCard
            icon={<FlaskConical size={22} />}
            label="Scenarios"
            value={String(simulationCount)}
            description="Prepared disruption simulations."
            tone="blue"
          />
          <StatCard
            icon={<Sparkles size={22} />}
            label="Recommendations"
            value={String(recommendationCount)}
            description="Strategic actions ready to review."
            tone="green"
          />
        </section>
      </RevealOnScroll>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <RevealOnScroll delay={80}>
          <SectionCard
            title="Resilience Trend"
            subtitle="Interactive risk and inventory health chart"
            rightSlot={
              <div className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 md:flex">
                <TrendingUp size={16} />
                Last 6 months
              </div>
            }
          >
            <SupplyOverviewChart data={supplyOverviewTrendData} />
          </SectionCard>
        </RevealOnScroll>

        <RevealOnScroll delay={130}>
          <SectionCard
            title="Quick Summary"
            subtitle="Fast insight for presentation and decision support"
          >
            <div className="space-y-4">
              <div className="rounded-[24px] border border-indigo-100 bg-indigo-50/70 p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-indigo-600">
                    <ShieldAlert size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Top risk supplier</p>
                    <h4 className="mt-1 text-lg font-semibold text-slate-900">
                      {topRiskSupplier.name}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      Score {topRiskSupplier.riskScore} • {topRiskSupplier.country}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-emerald-100 bg-emerald-50/70 p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-emerald-600">
                    <Activity size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Current direction</p>
                    <h4 className="mt-1 text-lg font-semibold text-slate-900">
                      Stabilize supply and protect inventory
                    </h4>
                    <p className="mt-1 text-sm text-slate-600">
                      Reduce dependency and strengthen backup sourcing.
                    </p>
                  </div>
                </div>
              </div>

              <Link to="/supply-chain/risk-analysis" className="primary-btn w-full">
                Open Risk Analysis
                <ArrowRight size={16} />
              </Link>
            </div>
          </SectionCard>
        </RevealOnScroll>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <RevealOnScroll delay={120}>
          <SectionCard
            title="Current Alerts"
            subtitle="Important signals that need attention"
          >
            <div className="space-y-3">
              {supplyAlerts.map((alert) => {
                const tone =
                  alert.type === "critical"
                    ? "border-red-100 bg-red-50"
                    : alert.type === "warning"
                    ? "border-amber-100 bg-amber-50"
                    : "border-sky-100 bg-sky-50";

                const iconTone =
                  alert.type === "critical"
                    ? "text-red-600"
                    : alert.type === "warning"
                    ? "text-amber-600"
                    : "text-sky-600";

                return (
                  <div
                    key={alert.id}
                    className={`rounded-[22px] border p-4 ${tone}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 ${iconTone}`}>
                        <TriangleAlert size={18} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">
                          {alert.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {alert.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </RevealOnScroll>

        <RevealOnScroll delay={180}>
          <SectionCard
            title="Quick Access"
            subtitle="Shortcut to the main supply chain tools"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                to="/supply-chain/inventory"
                className="hover-lift rounded-[22px] border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm font-semibold text-slate-900">Inventory</p>
                <p className="mt-1 text-sm text-slate-500">
                  Check stock and buffer status
                </p>
              </Link>

              <Link
                to="/supply-chain/simulation"
                className="hover-lift rounded-[22px] border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm font-semibold text-slate-900">Simulation</p>
                <p className="mt-1 text-sm text-slate-500">
                  Review disruption scenarios
                </p>
              </Link>

              <Link
                to="/supply-chain/recommendation"
                className="hover-lift rounded-[22px] border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm font-semibold text-slate-900">
                  Recommendation
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  View strategic actions
                </p>
              </Link>

              <Link
                to="/supply-chain/audit"
                className="hover-lift rounded-[22px] border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm font-semibold text-slate-900">Audit</p>
                <p className="mt-1 text-sm text-slate-500">
                  Inspect recent activity logs
                </p>
              </Link>
            </div>
          </SectionCard>
        </RevealOnScroll>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <RevealOnScroll delay={160}>
          <SectionCard
            title="Supplier Snapshot"
            subtitle="Short list of current supplier conditions"
          >
            <div className="space-y-3">
              {supplierData.slice(0, 3).map((supplier) => (
                <div
                  key={supplier.id}
                  className="rounded-[22px] border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        {supplier.name}
                      </h4>
                      <p className="mt-1 text-sm text-slate-500">
                        {supplier.country} • {supplier.category}
                      </p>
                    </div>

                    <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                      Score {supplier.riskScore}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </RevealOnScroll>

        <RevealOnScroll delay={220}>
          <SectionCard
            title="Recent Activity"
            subtitle="Latest audit entries"
          >
            <div className="space-y-3">
              {auditData.slice(0, 3).map((log) => (
                <div
                  key={log.id}
                  className="rounded-[22px] border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {log.action}
                    </h4>
                    <span className="text-xs text-slate-500">{log.timestamp}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    {log.actor} • {log.module}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>
        </RevealOnScroll>
      </div>
    </div>
  );
}

export default SupplyOverviewPage;