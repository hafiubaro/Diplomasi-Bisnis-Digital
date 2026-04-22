import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();
    navigate("/hub");
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="glass-card flex flex-col justify-between p-8 md:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-indigo-200/80">
              Farm Nation Enterprise
            </p>
            <h1 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Integrated Academic ERP Prototype
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
              One shared login and one integrated dashboard for three case
              studies. The main completed module focuses on Supply Chain
              Resilience Dashboard for proactive risk monitoring, inventory
              buffer planning, simulation, recommendation, and audit.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                Case Study 01
              </p>
              <p className="mt-2 text-sm font-medium text-white">
                Supply Chain Resilience
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                Case Study 02
              </p>
              <p className="mt-2 text-sm font-medium text-white">
                Trade Data Analytics
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                Case Study 03
              </p>
              <p className="mt-2 text-sm font-medium text-white">
                Digital Negotiation
              </p>
            </div>
          </div>
        </div>

        <div className="glass-card p-8 md:p-10">
          <div className="mx-auto max-w-md">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
              Shared Access
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
              Welcome back
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              This prototype uses frontend-only login for navigation flow. No
              backend authentication is required yet.
            </p>

            <form onSubmit={handleLogin} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Email / Username
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Password
                </label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="Enter your password"
                />
              </div>

              <button type="submit" className="primary-btn w-full">
                Login to Dashboard Hub
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-indigo-400/10 bg-indigo-500/10 p-4">
              <p className="text-sm leading-7 text-slate-200">
                Prototype note: login button only redirects to the main hub
                dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;