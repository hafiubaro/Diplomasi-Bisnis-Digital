import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const supplyChainMenu = [
  { label: "Overview", to: "/supply-chain" },
  { label: "Risk Analysis", to: "/supply-chain/risk-analysis" },
  { label: "Inventory", to: "/supply-chain/inventory" },
  { label: "Simulation", to: "/supply-chain/simulation" },
  { label: "User Management", to: "/supply-chain/users" },
  { label: "Recommendation", to: "/supply-chain/recommendation" },
  { label: "Audit", to: "/supply-chain/audit" },
  { label: "Back to Hub", to: "/hub" }
];

function SupplyChainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar
        title="Supply Chain Module"
        subtitle="Resilience Dashboard"
        items={supplyChainMenu}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="mx-auto max-w-[1500px] px-4 py-4 md:px-6 md:py-6">
        <Topbar
          title="Supply Chain Resilience"
          subtitle="Monitor risk, inventory, simulation, and recommendation"
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="mt-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default SupplyChainLayout;