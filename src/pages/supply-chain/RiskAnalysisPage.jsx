import { useMemo, useState } from "react";
import {
  ShieldAlert,
  Globe,
  Clock3,
  Plus,
  Download,
  FileJson,
  Search,
} from "lucide-react";
import SectionCard from "../../components/SectionCard";
import RevealOnScroll from "../../components/RevealOnScroll";
import StatCard from "../../components/StatCard";
import { supplierData as initialSupplierData } from "../../data/dummyData";
import { exportToCSV, exportToJSON } from "../../utils/exportUtils";

function RiskAnalysisPage() {
  const [suppliers, setSuppliers] = useState(initialSupplierData);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    country: "",
    category: "",
    riskLevel: "Medium",
    riskScore: "",
    leadTime: "",
    note: "",
  });

  const summary = useMemo(() => {
    const high = suppliers.filter((item) => item.riskLevel === "High").length;
    const medium = suppliers.filter((item) => item.riskLevel === "Medium").length;
    const low = suppliers.filter((item) => item.riskLevel === "Low").length;
    const highestRisk =
      suppliers.length > 0
        ? suppliers.reduce((prev, current) =>
            current.riskScore > prev.riskScore ? current : prev
          )
        : null;

    return { high, medium, low, highestRisk };
  }, [suppliers]);

  const filteredSuppliers = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return suppliers;

    return suppliers.filter((item) =>
      [item.name, item.country, item.category, item.riskLevel, item.note]
        .join(" ")
        .toLowerCase()
        .includes(keyword)
    );
  }, [suppliers, search]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddSupplier = (event) => {
    event.preventDefault();

    const newSupplier = {
      id: Date.now(),
      name: form.name,
      country: form.country,
      category: form.category,
      riskLevel: form.riskLevel,
      riskScore: Number(form.riskScore) || 0,
      leadTime: Number(form.leadTime) || 0,
      status:
        form.riskLevel === "High"
          ? "Critical"
          : form.riskLevel === "Medium"
          ? "Monitor"
          : "Stable",
      note: form.note || "No additional note.",
    };

    setSuppliers((prev) => [newSupplier, ...prev]);

    setForm({
      name: "",
      country: "",
      category: "",
      riskLevel: "Medium",
      riskScore: "",
      leadTime: "",
      note: "",
    });
  };

  const getRiskBadgeClass = (riskLevel) => {
    if (riskLevel === "High") {
      return "border-red-100 bg-red-50 text-red-600";
    }
    if (riskLevel === "Medium") {
      return "border-amber-100 bg-amber-50 text-amber-600";
    }
    return "border-emerald-100 bg-emerald-50 text-emerald-600";
  };

  const getProgressClass = (riskLevel) => {
    if (riskLevel === "High") return "bg-red-500";
    if (riskLevel === "Medium") return "bg-amber-500";
    return "bg-emerald-500";
  };

  return (
    <div className="space-y-6">
      <RevealOnScroll>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={<ShieldAlert size={22} />}
            label="High Risk"
            value={String(summary.high)}
            description="Suppliers that need urgent monitoring."
            tone="orange"
          />
          <StatCard
            icon={<Globe size={22} />}
            label="Medium Risk"
            value={String(summary.medium)}
            description="Suppliers with moderate exposure."
            tone="indigo"
          />
          <StatCard
            icon={<Clock3 size={22} />}
            label="Low Risk"
            value={String(summary.low)}
            description="Suppliers currently considered stable."
            tone="green"
          />
          <StatCard
            icon={<ShieldAlert size={22} />}
            label="Top Risk Score"
            value={summary.highestRisk ? String(summary.highestRisk.riskScore) : "0"}
            description={
              summary.highestRisk
                ? `${summary.highestRisk.name}`
                : "No supplier data"
            }
            tone="blue"
          />
        </section>
      </RevealOnScroll>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <RevealOnScroll delay={80}>
          <SectionCard
            title="Add Supplier"
            subtitle="Input supplier data for risk monitoring"
          >
            <form onSubmit={handleAddSupplier} className="grid gap-4">
              <div>
                <label className="mb-2 block text-sm text-slate-500">
                  Supplier Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter supplier name"
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Country
                  </label>
                  <input
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter country"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Category
                  </label>
                  <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter category"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Risk Level
                  </label>
                  <select
                    name="riskLevel"
                    value={form.riskLevel}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Risk Score
                  </label>
                  <input
                    name="riskScore"
                    type="number"
                    value={form.riskScore}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="0 - 100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Lead Time
                  </label>
                  <input
                    name="leadTime"
                    type="number"
                    value={form.leadTime}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Days"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-500">
                  Risk Note
                </label>
                <textarea
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  rows="4"
                  className="input-field resize-none"
                  placeholder="Short explanation about supplier condition"
                />
              </div>

              <button type="submit" className="primary-btn w-full md:w-fit">
                <Plus size={16} />
                Add Supplier
              </button>
            </form>
          </SectionCard>
        </RevealOnScroll>

        <RevealOnScroll delay={130}>
          <SectionCard
            title="Supplier Risk List"
            subtitle="Monitor supplier condition and export current data"
            rightSlot={
              <div className="flex flex-wrap gap-2">
                <button
                  className="secondary-btn"
                  onClick={() => exportToJSON("supplier-risk-data", suppliers)}
                >
                  <FileJson size={16} />
                  JSON
                </button>
                <button
                  className="primary-btn"
                  onClick={() => exportToCSV("supplier-risk-data", suppliers)}
                >
                  <Download size={16} />
                  CSV
                </button>
              </div>
            }
          >
            <div className="mb-4 relative">
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field pl-11"
                placeholder="Search supplier, country, category, or risk level"
              />
            </div>

            <div className="space-y-4">
              {filteredSuppliers.map((supplier) => (
                <div
                  key={supplier.id}
                  className="hover-lift rounded-[24px] border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base font-semibold text-slate-900">
                          {supplier.name}
                        </h4>
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-medium ${getRiskBadgeClass(
                            supplier.riskLevel
                          )}`}
                        >
                          {supplier.riskLevel}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-slate-500">
                        {supplier.country} • {supplier.category}
                      </p>

                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {supplier.note}
                      </p>
                    </div>

                    <div className="w-full max-w-[260px] shrink-0">
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-slate-500">Risk Score</span>
                        <span className="font-semibold text-slate-900">
                          {supplier.riskScore}/100
                        </span>
                      </div>

                      <div className="h-2.5 w-full rounded-full bg-slate-100">
                        <div
                          className={`h-2.5 rounded-full ${getProgressClass(
                            supplier.riskLevel
                          )}`}
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(0, supplier.riskScore)
                            )}%`,
                          }}
                        />
                      </div>

                      <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                        <span>Lead Time</span>
                        <span>{supplier.leadTime} days</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredSuppliers.length === 0 && (
                <div className="rounded-[24px] border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                  <p className="text-sm text-slate-500">
                    No supplier matched your search.
                  </p>
                </div>
              )}
            </div>
          </SectionCard>
        </RevealOnScroll>
      </div>
    </div>
  );
}

export default RiskAnalysisPage;