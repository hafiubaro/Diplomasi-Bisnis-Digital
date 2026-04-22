import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const hubMenu = [
  { label: "Dashboard Hub", to: "/hub" },
  { label: "Supply Chain Resilience", to: "/supply-chain" },
  { label: "Trade Data Analytics", to: "/trade-analytics" },
  { label: "Digital Negotiation", to: "/digital-negotiation" },
];

function HubLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar
        title="Farm Nation Enterprise"
        subtitle="Integrated Case Study System"
        items={hubMenu}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="mx-auto max-w-[1500px] px-4 py-4 md:px-6 md:py-6">
        <Topbar
          title="Integrated Dashboard Hub"
          subtitle="Simple, connected, and easier to navigate"
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="mt-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default HubLayout;