
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";

const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Operator {
  _id: string;
  name?: string;
  email: string;
  phone?: string;
  district?: string;
  address?: string;
  farmName?: string;
  isVerified?: boolean;
  createdAt?: string;
}

export default function ManageOperatorsPage() {
  const { data: session, isPending } = useSession();

  const [operators, setOperators] = useState<Operator[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState("");

  const fetchOperators = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${apiUrl}/api/admin/operators`, {
        credentials: "include",
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setOperators(result.data);
      } else {
        alert(result.message || "Failed to load operators");
      }
    } catch (error) {
      console.error("Fetch operators error:", error);
      alert("Could not connect to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isPending && session?.user?.role === "admin") {
      fetchOperators();
    } else if (!isPending) {
      setLoading(false);
    }
  }, [isPending, session]);

  const handleVerify = async (id: string) => {
    try {
      setUpdatingId(id);

      const response = await fetch(
        `${apiUrl}/api/admin/operators/${id}/verify`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        alert("Operator verified successfully!");
        await fetchOperators();
      } else {
        alert(result.message || "Verification failed");
      }
    } catch (error) {
      console.error("Verify operator error:", error);
      alert("Could not connect to server");
    } finally {
      setUpdatingId("");
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-semibold text-green-700">
          Loading operators...
        </p>
      </div>
    );
  }

  if (!session || session.user.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold text-red-600">
          Access Denied
        </h2>
        <Link
          href="/dashboard"
          className="rounded-lg bg-green-700 px-5 py-2 text-white"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const filteredOperators = operators.filter((operator) => {
    const matchesSearch =
      operator.name?.toLowerCase().includes(search.toLowerCase()) ||
      operator.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "verified" && operator.isVerified) ||
      (filter === "pending" && !operator.isVerified);

    return matchesSearch && matchesFilter;
  });

  const verifiedCount = operators.filter(
    (operator) => operator.isVerified
  ).length;

  const pendingCount = operators.length - verifiedCount;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-700">
              Farmora Administration
            </p>
            <h1 className="text-3xl font-bold text-gray-900">
              Manage Operators
            </h1>
            <p className="mt-2 text-gray-600">
              Review and verify registered farm operators.
            </p>
          </div>

          <Link
            href="/dashboard/admin"
            className="w-fit rounded-lg border border-gray-300 px-5 py-2.5 font-medium text-gray-700 hover:bg-gray-100"
          >
            Back to Admin Dashboard
          </Link>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Operators</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {operators.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Verified Operators</p>
            <h2 className="mt-2 text-3xl font-bold text-green-700">
              {verifiedCount}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending Verification</p>
            <h2 className="mt-2 text-3xl font-bold text-orange-600">
              {pendingCount}
            </h2>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-col gap-4 md:flex-row">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
            >
              <option value="all">All Operators</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          {loading ? (
            <p className="py-10 text-center text-gray-500">
              Loading...
            </p>
          ) : filteredOperators.length === 0 ? (
            <div className="py-12 text-center">
              <h3 className="text-lg font-semibold text-gray-700">
                No operators found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Registered operators will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-gray-50 text-sm text-gray-600">
                  <tr>
                    <th className="px-4 py-3">#</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Farm Name</th>
                    <th className="px-4 py-3">District</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {filteredOperators.map((operator, index) => (
                    <tr key={operator._id} className="hover:bg-gray-50">
                      <td className="px-4 py-4">{index + 1}</td>
                      <td className="px-4 py-4 font-semibold text-gray-800">
                        {operator.name || "Not available"}
                      </td>
                      <td className="px-4 py-4 text-gray-600">
                        {operator.email}
                      </td>
                      <td className="px-4 py-4 text-gray-600">
                        {operator.farmName || "Not available"}
                      </td>
                      <td className="px-4 py-4 text-gray-600">
                        {operator.district || "Not available"}
                      </td>
                      <td className="px-4 py-4">
                        {operator.isVerified ? (
                          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                            Verified
                          </span>
                        ) : (
                          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        {operator.isVerified ? (
                          <span className="text-sm font-medium text-green-700">
                            Approved
                          </span>
                        ) : (
                          <button
                            onClick={() => handleVerify(operator._id)}
                            disabled={updatingId === operator._id}
                            className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                          >
                            {updatingId === operator._id
                              ? "Verifying..."
                              : "Verify"}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
