
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  district?: string;
  isVerified?: boolean;
  createdAt?: string;
}

const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function ManageUsersPage() {
  const { data: session, isPending } = useSession();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  useEffect(() => {
    if (isPending) return;

    if (!session?.user || session.user.role !== "admin") {
      setLoading(false);
      return;
    }

    const fetchUsers = async () => {
      try {
        const response = await fetch(`${apiUrl}/api/admin/users`, {
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load users");
        }

        setUsers(result.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [session, isPending]);

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!session?.user || session.user.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold text-red-700">Access Denied</h2>
        <Link href="/" className="text-green-700 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "all" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <main className="min-h-screen bg-[#FFFDF3] px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/dashboard/admin"
          className="mb-6 inline-block font-semibold text-green-700 hover:underline"
        >
          ← Back to Admin Dashboard
        </Link>

        <div className="mb-8 rounded-2xl bg-[#1B5E35] p-8 text-white">
          <p className="text-green-100">Farmora Administration</p>
          <h1 className="mt-2 text-3xl font-bold">Manage Users</h1>
          <p className="mt-3 text-green-100">
            View and monitor all registered Farmora accounts.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Registered Accounts</p>
            <h2 className="mt-2 text-3xl font-bold text-green-800">
              {users.length}
            </h2>
          </div>

          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Filtered Accounts</p>
            <h2 className="mt-2 text-3xl font-bold text-green-800">
              {filteredUsers.length}
            </h2>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm sm:flex-row">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
          >
            <option value="all">All Roles</option>
            {Array.from(new Set(users.map((user) => user.role))).map(
              (role) => (
                <option key={role} value={role}>
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </option>
              )
            )}
          </select>
        </div>

        {loading ? (
          <div className="rounded-xl bg-white p-10 text-center">
            Loading users...
          </div>
        ) : error ? (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-700">
            {error}
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center">
            <h2 className="text-xl font-bold text-gray-700">
              No Users Found
            </h2>
            <p className="mt-2 text-gray-500">
              Try changing your search or role filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-green-50 text-sm text-green-900">
                <tr>
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Name</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">District</th>
                  <th className="px-5 py-4">Joined</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user, index) => (
                  <tr key={user._id} className="hover:bg-green-50/50">
                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {user.name}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {user.email}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                        {user.role}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {user.phone || "Not available"}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {user.district || "Not available"}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
