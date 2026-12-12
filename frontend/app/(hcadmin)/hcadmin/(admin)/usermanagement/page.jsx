"use client";

import { useEffect, useState } from "react";
import ConfirmDeleteModal from "../../../components/ConfirmDeleteModal";
import { useAdminUser } from "../../../../../lib/admin-auth-context";
import { apiRequest } from "../../../../../lib/api";

const ROLES = {
  user: "User",
  admin: "Admin",
  superadmin: "Superadmin",
};

const field =
  "h-10 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-[#013486] disabled:bg-slate-100";

export default function UserManagementPage() {
  const currentUser = useAdminUser();
  const [members, setMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [userToDelete, setUserToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    apiRequest("/users")
      .then(({ data }) => {
        if (active) setMembers(data);
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message || "Unable to load users.");
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function updateRole(id, role) {
    setError("");
    setNotice("");
    try {
      const { data } = await apiRequest(`/users/${id}/role`, {
        method: "PATCH",
        body: { role },
      });
      setMembers((users) => users.map((user) => (user.id === id ? data : user)));
      setNotice(`Role updated for ${data.full_name}.`);
    } catch (requestError) {
      setError(requestError.message || "Unable to update the role.");
    }
  }

  async function deleteUser() {
    if (!userToDelete) return;
    setIsDeleting(true);
    setDeleteError("");
    setNotice("");
    try {
      await apiRequest(`/users/${userToDelete.id}`, { method: "DELETE" });
      setMembers((users) =>
        users.filter((item) => item.id !== userToDelete.id),
      );
      setNotice(`${userToDelete.full_name} was deleted.`);
      setUserToDelete(null);
    } catch (requestError) {
      setDeleteError(requestError.message || "Unable to delete the user.");
    } finally {
      setIsDeleting(false);
    }
  }

  if (currentUser?.role !== "superadmin") return null;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-[#013486]">User management</h1>
        <p className="mt-1 text-sm text-slate-500">
          Review accounts, approve access, and manage user roles.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="text-sm text-green-700">
          {notice}
        </p>
      )}

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full min-w-160 text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((member) => {
              const isCurrentUser = member.id === currentUser.id;
              return (
                <tr key={member.id}>
                  <td className="px-5 py-3 font-semibold text-slate-800">
                    {member.full_name}
                  </td>
                  <td className="px-5 py-3 text-slate-600">{member.email}</td>
                  <td className="px-5 py-3">
                    <select
                      className={field}
                      value={member.role}
                      aria-label={`Role for ${member.full_name}`}
                      disabled={isCurrentUser}
                      onChange={(event) =>
                        updateRole(member.id, event.target.value)
                      }
                    >
                      {Object.entries(ROLES).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3">
                    <button
                      type="button"
                      className="text-sm font-semibold text-red-700 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                      disabled={isCurrentUser}
                      onClick={() => {
                        setDeleteError("");
                        setUserToDelete(member);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
            {!isLoading && members.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-5 py-10 text-center text-slate-500"
                >
                  No users yet
                </td>
              </tr>
            )}
            {isLoading && (
              <tr>
                <td
                  colSpan={4}
                  className="px-5 py-10 text-center text-slate-500"
                >
                  Loading users…
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <ConfirmDeleteModal
        isOpen={Boolean(userToDelete)}
        title="Delete user account?"
        description={
          userToDelete
            ? `This will permanently delete ${userToDelete.full_name}'s account.`
            : "This will permanently delete this user account."
        }
        error={deleteError}
        isBusy={isDeleting}
        onCancel={() => setUserToDelete(null)}
        onConfirm={deleteUser}
      />
    </div>
  );
}
