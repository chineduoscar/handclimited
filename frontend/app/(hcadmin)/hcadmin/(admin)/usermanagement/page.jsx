"use client";

import { useState } from "react";

const ROLES = { admin: "Admin", superadmin: "Superadmin" };

const field =
  "h-10 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-[#013486]";
const button =
  "h-10 rounded-md bg-[#013486] px-4 text-sm font-semibold text-white hover:brightness-125";

export default function UserManagementPage() {
  const [members, setMembers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  function addMember(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    const email = String(form.get("email")).trim().toLowerCase();

    if (members.some((m) => m.email === email)) {
      setError("This email has already been added.");
      return;
    }

    setMembers([...members, { name, email, role: form.get("role") }]);
    setError("");
    setShowForm(false);
  }

  function updateRole(email, role) {
    setMembers(members.map((m) => (m.email === email ? { ...m, role } : m)));
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#013486]">Users</h1>
          <p className="mt-1 text-sm text-slate-500">
            People who can use this admin portal.
          </p>
        </div>
        <button
          type="button"
          className={button}
          onClick={() => {
            setShowForm(!showForm);
            setError("");
          }}
        >
          {showForm ? "Cancel" : "Add user"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={addMember}
          className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 md:flex-row"
        >
          <input
            className={`${field} flex-1`}
            name="name"
            aria-label="Full name"
            placeholder="Full name"
            required
          />
          <input
            className={`${field} flex-1`}
            type="email"
            name="email"
            aria-label="Email address"
            placeholder="Email address"
            required
          />
          <select className={field} name="role" aria-label="Role">
            <option value="admin">Admin</option>
            <option value="superadmin">Superadmin</option>
          </select>
          <button type="submit" className={button}>
            Save
          </button>
        </form>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full min-w-130 text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((m) => (
              <tr key={m.email}>
                <td className="px-5 py-3 font-semibold text-slate-800">
                  {m.name}
                </td>
                <td className="px-5 py-3 text-slate-600">{m.email}</td>
                <td className="px-5 py-3">
                  <select
                    className={field}
                    value={m.role}
                    aria-label={`Role for ${m.name}`}
                    onChange={(e) => updateRole(m.email, e.target.value)}
                  >
                    {Object.entries(ROLES).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
            {members.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="px-5 py-10 text-center text-slate-500"
                >
                  No users yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
