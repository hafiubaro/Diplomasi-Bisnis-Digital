import SectionCard from "../../components/SectionCard";
import { recommendationData, supplierData, inventoryData } from "../../data/dummyData";

function RecommendationPage() {
  const highRiskSuppliers = supplierData.filter(
    (item) => item.riskLevel === "High"
  );
  const lowBufferItems = inventoryData.filter(
    (item) => item.bufferStatus === "Low"
  );

  return (
    <div className="space-y-6">
      <SectionCard
        title="Strategic Recommendation Panel"
        subtitle="Recommendation outputs based on current supplier risk and inventory conditions."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-5">
            <p className="text-sm text-indigo-100">High Risk Suppliers</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              {highRiskSuppliers.length}
            </h3>
          </div>

          <div className="rounded-2xl border border-amber-400/20 bg-amber-500/10 p-5">
            <p className="text-sm text-amber-100">Low Buffer Items</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              {lowBufferItems.length}
            </h3>
          </div>

          <div className="rounded-2xl border border-fuchsia-400/20 bg-fuchsia-500/10 p-5">
            <p className="text-sm text-fuchsia-100">Strategic Actions</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              {recommendationData.length}
            </h3>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SectionCard
          title="Priority Recommendations"
          subtitle="Main strategic insights generated for supply chain resilience."
        >
          <div className="space-y-4">
            {recommendationData.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      item.priority === "High"
                        ? "border border-red-400/20 bg-red-500/10 text-red-100"
                        : "border border-amber-400/20 bg-amber-500/10 text-amber-100"
                    }`}
                  >
                    {item.priority} Priority
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Recommended Direction"
          subtitle="Short summary for executive-level presentation."
        >
          <div className="space-y-4 text-sm leading-7 text-slate-300">
            <p>
              Based on the current prototype data, the most important direction
              is to reduce dependency on high-risk suppliers and strengthen
              alternative sourcing options.
            </p>
            <p>
              Inventory thresholds should also be reviewed for vulnerable items
              so the business can maintain continuity during disruption.
            </p>
            <p>
              Nearshoring or friendshoring can be positioned as a strategic
              recommendation when route instability, geopolitical tension, or
              excessive lead time starts affecting performance.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {highRiskSuppliers.map((supplier) => (
              <div
                key={supplier.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <h4 className="text-sm font-medium text-white">
                  Review supplier: {supplier.name}
                </h4>
                <p className="mt-2 text-sm text-slate-400">
                  {supplier.country} • Risk Score {supplier.riskScore}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

export default RecommendationPage;