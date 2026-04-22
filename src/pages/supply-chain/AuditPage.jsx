import { useMemo, useState } from "react";
import SectionCard from "../../components/SectionCard";
import { auditData as initialAuditData } from "../../data/dummyData";
import { exportToCSV, exportToJSON } from "../../utils/exportUtils";

function AuditPage() {
  const [logs, setLogs] = useState(initialAuditData);
  const [form, setForm] = useState({
    action: "",
    actor: "",
    module: "",
  });

  const totalLogs = logs.length;

  const modules = useMemo(() => {
    return [...new Set(logs.map((log) => log.module))];
  }, [logs]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddLog = (event) => {
    event.preventDefault();

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(
      now.getHours()
    ).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    const newLog = {
      id: Date.now(),
      action: form.action,
      actor: form.actor,
      module: form.module,
      timestamp,
    };

    setLogs((prev) => [newLog, ...prev]);
    setForm({
      action: "",
      actor: "",
      module: "",
    });
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Audit Trail"
        subtitle="Simple immutable-style activity log preview for the frontend prototype."
        rightSlot={
          <div className="flex flex-wrap gap-2">
            <button
              className="secondary-btn"
              onClick={() => exportToJSON("audit-trail-data", logs)}
            >
              Export JSON
            </button>
            <button
              className="primary-btn"
              onClick={() => exportToCSV("audit-trail-data", logs)}
            >
              Export CSV
            </button>
          </div>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-5">
            <p className="text-sm text-indigo-100">Total Audit Logs</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              {totalLogs}
            </h3>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-300">Tracked Modules</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              {modules.length}
            </h3>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <SectionCard
          title="Add Audit Log"
          subtitle="Manual audit input for demo and presentation purposes."
        >
          <form onSubmit={handleAddLog} className="grid gap-4">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Action
              </label>
              <input
                name="action"
                value={form.action}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g. Updated supplier risk score"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Actor</label>
              <input
                name="actor"
                value={form.actor}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g. Alya Firdaus"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Module</label>
              <input
                name="module"
                value={form.module}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g. Risk Analysis"
                required
              />
            </div>

            <button type="submit" className="primary-btn w-full md:w-fit">
              Add Audit Entry
            </button>
          </form>
        </SectionCard>

        <SectionCard
          title="Audit Log List"
          subtitle="Recent recorded actions in the system."
        >
          <div className="space-y-3">
            {logs.map((log) => (
              <div
                key={log.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <h4 className="text-sm font-medium text-white">
                    {log.action}
                  </h4>
                  <span className="text-xs text-slate-400">{log.timestamp}</span>
                </div>

                <p className="mt-2 text-sm text-slate-300">
                  {log.actor} • {log.module}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

export default AuditPage;