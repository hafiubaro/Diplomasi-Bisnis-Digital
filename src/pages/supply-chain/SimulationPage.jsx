import { useMemo, useState } from "react";
import {
  FlaskConical,
  TriangleAlert,
  Wallet,
  Sparkles,
  Plus,
  Download,
  FileJson,
} from "lucide-react";
import SectionCard from "../../components/SectionCard";
import RevealOnScroll from "../../components/RevealOnScroll";
import StatCard from "../../components/StatCard";
import SimulationMiniChart from "../../components/SimulationMiniChart";
import {
  simulationData as initialSimulationData,
  simulationTrendData,
} from "../../data/dummyData";
import { exportToCSV, exportToJSON } from "../../utils/exportUtils";

function SimulationPage() {
  const [scenarios, setScenarios] = useState(initialSimulationData);
  const [form, setForm] = useState({
    scenarioName: "",
    disruptionType: "Logistics Delay",
    duration: "",
    impact: "Medium",
    estimatedCost: "",
    recommendation: "",
  });

  const summary = useMemo(() => {
    const highImpact = scenarios.filter((item) => item.impact === "High").length;
    const mediumImpact = scenarios.filter(
      (item) => item.impact === "Medium"
    ).length;
    const totalCost = scenarios.reduce(
      (acc, item) => acc + Number(item.estimatedCost || 0),
      0
    );
    const topScenario =
      scenarios.length > 0
        ? scenarios.reduce((prev, current) =>
            current.estimatedCost > prev.estimatedCost ? current : prev
          )
        : null;

    return { highImpact, mediumImpact, totalCost, topScenario };
  }, [scenarios]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddScenario = (event) => {
    event.preventDefault();

    const newScenario = {
      id: Date.now(),
      scenarioName: form.scenarioName,
      disruptionType: form.disruptionType,
      duration: Number(form.duration) || 0,
      impact: form.impact,
      estimatedCost: Number(form.estimatedCost) || 0,
      recommendation:
        form.recommendation || "Review sourcing strategy and increase flexibility.",
    };

    setScenarios((prev) => [newScenario, ...prev]);

    setForm({
      scenarioName: "",
      disruptionType: "Logistics Delay",
      duration: "",
      impact: "Medium",
      estimatedCost: "",
      recommendation: "",
    });
  };

  const getImpactBadgeClass = (impact) => {
    if (impact === "High") return "border-red-100 bg-red-50 text-red-600";
    if (impact === "Medium") return "border-amber-100 bg-amber-50 text-amber-600";
    return "border-emerald-100 bg-emerald-50 text-emerald-600";
  };

  return (
    <div className="space-y-6">
      <RevealOnScroll>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={<FlaskConical size={22} />}
            label="Total Scenarios"
            value={String(scenarios.length)}
            description="Scenario simulations currently available."
            tone="indigo"
          />
          <StatCard
            icon={<TriangleAlert size={22} />}
            label="High Impact"
            value={String(summary.highImpact)}
            description="Scenarios with significant disruption effect."
            tone="orange"
          />
          <StatCard
            icon={<Sparkles size={22} />}
            label="Medium Impact"
            value={String(summary.mediumImpact)}
            description="Scenarios that require measured response."
            tone="blue"
          />
          <StatCard
            icon={<Wallet size={22} />}
            label="Total Cost"
            value={`$${summary.totalCost}`}
            description="Estimated total cost from current scenarios."
            tone="green"
          />
        </section>
      </RevealOnScroll>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <RevealOnScroll delay={80}>
          <SectionCard
            title="Scenario Overview"
            subtitle="Quick comparison of impact and estimated cost"
          >
            <SimulationMiniChart data={simulationTrendData} />
          </SectionCard>
        </RevealOnScroll>

        <RevealOnScroll delay={130}>
          <SectionCard
            title="Top Scenario"
            subtitle="Main simulation that needs attention"
          >
            {summary.topScenario ? (
              <div className="space-y-4">
                <div className="rounded-[24px] border border-indigo-100 bg-indigo-50/70 p-5">
                  <p className="text-sm text-slate-500">Scenario Name</p>
                  <h4 className="mt-1 text-xl font-semibold text-slate-900">
                    {summary.topScenario.scenarioName}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    {summary.topScenario.disruptionType} •{" "}
                    {summary.topScenario.duration} days
                  </p>
                </div>

                <div className="rounded-[24px] border border-emerald-100 bg-emerald-50/70 p-5">
                  <p className="text-sm text-slate-500">Estimated Cost</p>
                  <h4 className="mt-1 text-xl font-semibold text-slate-900">
                    ${summary.topScenario.estimatedCost}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    Priority impact level: {summary.topScenario.impact}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No scenario data available.</p>
            )}
          </SectionCard>
        </RevealOnScroll>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <RevealOnScroll delay={120}>
          <SectionCard
            title="Add Scenario"
            subtitle="Input disruption scenario for prototype simulation"
          >
            <form onSubmit={handleAddScenario} className="grid gap-4">
              <div>
                <label className="mb-2 block text-sm text-slate-500">
                  Scenario Name
                </label>
                <input
                  name="scenarioName"
                  value={form.scenarioName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter scenario name"
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Disruption Type
                  </label>
                  <select
                    name="disruptionType"
                    value={form.disruptionType}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="Logistics Delay">Logistics Delay</option>
                    <option value="Trade Restriction">Trade Restriction</option>
                    <option value="Demand Surge">Demand Surge</option>
                    <option value="Supplier Shutdown">Supplier Shutdown</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Impact
                  </label>
                  <select
                    name="impact"
                    value={form.impact}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Duration
                  </label>
                  <input
                    name="duration"
                    type="number"
                    value={form.duration}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Days"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Estimated Cost
                  </label>
                  <input
                    name="estimatedCost"
                    type="number"
                    value={form.estimatedCost}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Estimated cost"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-500">
                  Recommendation
                </label>
                <textarea
                  name="recommendation"
                  value={form.recommendation}
                  onChange={handleChange}
                  rows="4"
                  className="input-field resize-none"
                  placeholder="Short recommendation"
                />
              </div>

              <button type="submit" className="primary-btn w-full md:w-fit">
                <Plus size={16} />
                Add Scenario
              </button>
            </form>
          </SectionCard>
        </RevealOnScroll>

        <RevealOnScroll delay={180}>
          <SectionCard
            title="Scenario Results"
            subtitle="Compare and export current simulation data"
            rightSlot={
              <div className="flex flex-wrap gap-2">
                <button
                  className="secondary-btn"
                  onClick={() => exportToJSON("simulation-scenarios", scenarios)}
                >
                  <FileJson size={16} />
                  JSON
                </button>
                <button
                  className="primary-btn"
                  onClick={() => exportToCSV("simulation-scenarios", scenarios)}
                >
                  <Download size={16} />
                  CSV
                </button>
              </div>
            }
          >
            <div className="space-y-4">
              {scenarios.map((scenario) => (
                <div
                  key={scenario.id}
                  className="hover-lift rounded-[24px] border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base font-semibold text-slate-900">
                          {scenario.scenarioName}
                        </h4>
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-medium ${getImpactBadgeClass(
                            scenario.impact
                          )}`}
                        >
                          {scenario.impact} Impact
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-slate-500">
                        {scenario.disruptionType} • {scenario.duration} days
                      </p>

                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        {scenario.recommendation}
                      </p>
                    </div>

                    <div className="w-full max-w-[230px] shrink-0 rounded-[20px] border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm text-slate-500">Estimated Cost</p>
                      <h4 className="mt-1 text-xl font-semibold text-slate-900">
                        ${scenario.estimatedCost}
                      </h4>
                      <p className="mt-2 text-sm text-slate-500">
                        Duration: {scenario.duration} days
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </RevealOnScroll>
      </div>
    </div>
  );
}

export default SimulationPage;