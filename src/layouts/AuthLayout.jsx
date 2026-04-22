import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.18),transparent_22%),radial-gradient(circle_at_80%_15%,rgba(217,70,239,0.16),transparent_20%),radial-gradient(circle_at_50%_80%,rgba(56,189,248,0.12),transparent_24%)]" />
      <div className="relative z-10 min-h-screen">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;