import { useMemo, useState } from "react";
import {
  Boxes,
  AlertTriangle,
  PackageCheck,
  Plus,
  Download,
  FileJson,
  Search,
} from "lucide-react";
import SectionCard from "../../components/SectionCard";
import RevealOnScroll from "../../components/RevealOnScroll";
import StatCard from "../../components/StatCard";
import { inventoryData as initialInventoryData } from "../../data/dummyData";
import { exportToCSV, exportToJSON } from "../../utils/exportUtils";

function InventoryPage() {
  const [items, setItems] = useState(initialInventoryData);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    itemName: "",
    currentStock: "",
    minimumStock: "",
    unit: "",
  });

  const summary = useMemo(() => {
    const lowBuffer = items.filter((item) => item.bufferStatus === "Low").length;
    const safeBuffer = items.filter((item) => item.bufferStatus === "Safe").length;
    const totalStock = items.reduce((acc, item) => acc + Number(item.currentStock || 0), 0);
    const criticalItem =
      items.length > 0
        ? items.reduce((prev, current) => {
            const prevGap = prev.currentStock - prev.minimumStock;
            const currentGap = current.currentStock - current.minimumStock;
            return currentGap < prevGap ? current : prev;
          })
        : null;

    return { lowBuffer, safeBuffer, totalStock, criticalItem };
  }, [items]);

  const filteredItems = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return items;

    return items.filter((item) =>
      [item.itemName, item.unit, item.bufferStatus]
        .join(" ")
        .toLowerCase()
        .includes(keyword)
    );
  }, [items, search]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddItem = (event) => {
    event.preventDefault();

    const currentStock = Number(form.currentStock) || 0;
    const minimumStock = Number(form.minimumStock) || 0;

    const newItem = {
      id: Date.now(),
      itemName: form.itemName,
      currentStock,
      minimumStock,
      unit: form.unit,
      bufferStatus: currentStock < minimumStock ? "Low" : "Safe",
    };

    setItems((prev) => [newItem, ...prev]);

    setForm({
      itemName: "",
      currentStock: "",
      minimumStock: "",
      unit: "",
    });
  };

  const getStatusBadgeClass = (status) => {
    if (status === "Low") {
      return "border-amber-100 bg-amber-50 text-amber-600";
    }
    return "border-emerald-100 bg-emerald-50 text-emerald-600";
  };

  const getProgressWidth = (current, minimum) => {
    if (minimum <= 0) return 100;
    return Math.min(100, Math.round((current / minimum) * 100));
  };

  const getProgressClass = (status) => {
    if (status === "Low") return "bg-amber-500";
    return "bg-emerald-500";
  };

  return (
    <div className="space-y-6">
      <RevealOnScroll>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={<Boxes size={22} />}
            label="Total Items"
            value={String(items.length)}
            description="All inventory items tracked in the prototype."
            tone="indigo"
          />
          <StatCard
            icon={<PackageCheck size={22} />}
            label="Safe Buffer"
            value={String(summary.safeBuffer)}
            description="Items above the minimum stock threshold."
            tone="green"
          />
          <StatCard
            icon={<AlertTriangle size={22} />}
            label="Low Buffer"
            value={String(summary.lowBuffer)}
            description="Items that need restock attention."
            tone="orange"
          />
          <StatCard
            icon={<Boxes size={22} />}
            label="Total Stock"
            value={String(summary.totalStock)}
            description="Combined stock count from current dummy data."
            tone="blue"
          />
        </section>
      </RevealOnScroll>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <RevealOnScroll delay={80}>
          <SectionCard
            title="Add Inventory Item"
            subtitle="Input stock data for the frontend prototype"
          >
            <form onSubmit={handleAddItem} className="grid gap-4">
              <div>
                <label className="mb-2 block text-sm text-slate-500">
                  Item Name
                </label>
                <input
                  name="itemName"
                  value={form.itemName}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Enter item name"
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Current Stock
                  </label>
                  <input
                    name="currentStock"
                    type="number"
                    value={form.currentStock}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Current stock"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Minimum Stock
                  </label>
                  <input
                    name="minimumStock"
                    type="number"
                    value={form.minimumStock}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Minimum stock"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-500">
                    Unit
                  </label>
                  <input
                    name="unit"
                    value={form.unit}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g. tons"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="primary-btn w-full md:w-fit">
                <Plus size={16} />
                Add Item
              </button>
            </form>
          </SectionCard>
        </RevealOnScroll>

        <RevealOnScroll delay={130}>
          <SectionCard
            title="Inventory Status"
            subtitle="Monitor stock level and export current data"
            rightSlot={
              <div className="flex flex-wrap gap-2">
                <button
                  className="secondary-btn"
                  onClick={() => exportToJSON("inventory-buffer-data", items)}
                >
                  <FileJson size={16} />
                  JSON
                </button>
                <button
                  className="primary-btn"
                  onClick={() => exportToCSV("inventory-buffer-data", items)}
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
                placeholder="Search item, unit, or status"
              />
            </div>

            {summary.criticalItem && (
              <div className="mb-4 rounded-[22px] border border-amber-100 bg-amber-50 p-4">
                <p className="text-sm font-semibold text-slate-900">
                  Most critical item
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {summary.criticalItem.itemName} is currently the closest to or
                  below the minimum threshold.
                </p>
              </div>
            )}

            <div className="space-y-4">
              {filteredItems.map((item) => {
                const progress = getProgressWidth(item.currentStock, item.minimumStock);

                return (
                  <div
                    key={item.id}
                    className="hover-lift rounded-[24px] border border-slate-200 bg-white p-5"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-base font-semibold text-slate-900">
                            {item.itemName}
                          </h4>
                          <span
                            className={`rounded-full border px-3 py-1 text-xs font-medium ${getStatusBadgeClass(
                              item.bufferStatus
                            )}`}
                          >
                            {item.bufferStatus} Buffer
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-slate-500">
                          {item.currentStock} {item.unit} available • minimum{" "}
                          {item.minimumStock} {item.unit}
                        </p>
                      </div>

                      <div className="w-full max-w-[280px] shrink-0">
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="text-slate-500">Stock Health</span>
                          <span className="font-semibold text-slate-900">
                            {progress}%
                          </span>
                        </div>

                        <div className="h-2.5 w-full rounded-full bg-slate-100">
                          <div
                            className={`h-2.5 rounded-full ${getProgressClass(
                              item.bufferStatus
                            )}`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                          <span>Status</span>
                          <span>{item.bufferStatus}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredItems.length === 0 && (
                <div className="rounded-[24px] border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                  <p className="text-sm text-slate-500">
                    No inventory item matched your search.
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

export default InventoryPage;