import { useState } from "react";
import SectionCard from "../../components/SectionCard";
import { userData as initialUserData } from "../../data/dummyData";
import { exportToCSV, exportToJSON } from "../../utils/exportUtils";

function UserManagementPage() {
  const [users, setUsers] = useState(initialUserData);
  const [form, setForm] = useState({
    name: "",
    email: "",
    team: "",
    status: "Active",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddUser = (event) => {
    event.preventDefault();

    const newUser = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      team: form.team,
      status: form.status,
    };

    setUsers((prev) => [newUser, ...prev]);
    setForm({
      name: "",
      email: "",
      team: "",
      status: "Active",
    });
  };

  const activeUsers = users.filter((user) => user.status === "Active").length;
  const inactiveUsers = users.filter((user) => user.status === "Inactive").length;

  return (
    <div className="space-y-6">
      <SectionCard
        title="User Management"
        subtitle="Simple frontend-only user management for the prototype system."
        rightSlot={
          <div className="flex flex-wrap gap-2">
            <button
              className="secondary-btn"
              onClick={() => exportToJSON("user-management-data", users)}
            >
              Export JSON
            </button>
            <button
              className="primary-btn"
              onClick={() => exportToCSV("user-management-data", users)}
            >
              Export CSV
            </button>
          </div>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-5">
            <p className="text-sm text-emerald-100">Active Users</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              {activeUsers}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-400/20 bg-slate-500/10 p-5">
            <p className="text-sm text-slate-200">Inactive Users</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              {inactiveUsers}
            </h3>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <SectionCard
          title="Input User"
          subtitle="Add a simple user without complex access-role logic."
        >
          <form onSubmit={handleAddUser} className="grid gap-4">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Full Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter full name"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Email</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-300">Team</label>
                <input
                  name="team"
                  value={form.team}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g. Operations"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Status
                </label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <button type="submit" className="primary-btn w-full md:w-fit">
              Add User
            </button>
          </form>
        </SectionCard>

        <SectionCard
          title="User List"
          subtitle="Current frontend state for user data."
        >
          <div className="space-y-3">
            {users.map((user) => (
              <div
                key={user.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {user.name}
                    </h4>
                    <p className="mt-1 text-sm text-slate-400">{user.email}</p>
                    <p className="mt-2 text-sm text-slate-300">{user.team}</p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      user.status === "Active"
                        ? "border border-emerald-400/20 bg-emerald-500/10 text-emerald-100"
                        : "border border-slate-400/20 bg-slate-500/10 text-slate-200"
                    }`}
                  >
                    {user.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

export default UserManagementPage;