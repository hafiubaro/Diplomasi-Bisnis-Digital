import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import HubLayout from "../layouts/HubLayout";
import SupplyChainLayout from "../layouts/SupplyChainLayout";

import LoginPage from "../pages/auth/LoginPage";
import HubDashboardPage from "../pages/hub/HubDashboardPage";

import SupplyOverviewPage from "../pages/supply-chain/SupplyOverviewPage";
import RiskAnalysisPage from "../pages/supply-chain/RiskAnalysisPage";
import InventoryPage from "../pages/supply-chain/InventoryPage";
import SimulationPage from "../pages/supply-chain/SimulationPage";
import UserManagementPage from "../pages/supply-chain/UserManagementPage";
import RecommendationPage from "../pages/supply-chain/RecommendationPage";
import AuditPage from "../pages/supply-chain/AuditPage";

import TradeAnalyticsPage from "../pages/placeholders/TradeAnalyticsPage";
import DigitalNegotiationPage from "../pages/placeholders/DigitalNegotiationPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<HubLayout />}>
          <Route path="/hub" element={<HubDashboardPage />} />
          <Route path="/trade-analytics" element={<TradeAnalyticsPage />} />
          <Route
            path="/digital-negotiation"
            element={<DigitalNegotiationPage />}
          />
        </Route>

        <Route element={<SupplyChainLayout />}>
          <Route path="/supply-chain" element={<SupplyOverviewPage />} />
          <Route path="/supply-chain/risk-analysis" element={<RiskAnalysisPage />} />
          <Route path="/supply-chain/inventory" element={<InventoryPage />} />
          <Route path="/supply-chain/simulation" element={<SimulationPage />} />
          <Route path="/supply-chain/users" element={<UserManagementPage />} />
          <Route
            path="/supply-chain/recommendation"
            element={<RecommendationPage />}
          />
          <Route path="/supply-chain/audit" element={<AuditPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;